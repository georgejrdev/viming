import { TestBed } from '@angular/core/testing';
import { EditorView } from '@codemirror/view';
import { getCM } from '@replit/codemirror-vim';
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import type { InitialState } from '../core/challenge.model';
import type { EditorStateEvent } from './editor.component';
import { EditorComponent } from './editor.component';

const INITIAL: InitialState = { text: 'abcdef', cursor: { line: 0, ch: 0 } };
const NEXT: InitialState = { text: 'abcdeg', cursor: { line: 0, ch: 0 } };

describe('EditorComponent reset gate', () => {
  beforeAll(() => {
    // jsdom does not implement Range#getClientRects, which CodeMirror calls
    // from a requestAnimationFrame text-measurement pass. Returning an empty
    // list makes that measurement bail out instead of throwing.
    Range.prototype.getClientRects = () => [] as unknown as DOMRectList;
  });

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [EditorComponent] }).compileComponents();
  });

  async function render(initial: InitialState = INITIAL) {
    const fixture = TestBed.createComponent(EditorComponent);
    fixture.componentRef.setInput('initial', initial);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    return fixture;
  }

  type Fixture = Awaited<ReturnType<typeof render>>;

  function ready(fixture: Fixture): string | null {
    const host = fixture.nativeElement.querySelector('.editor-host') as HTMLElement | null;
    return host?.getAttribute('data-vim-ready') ?? null;
  }

  function press(fixture: Fixture, key: string): KeyboardEvent {
    const content = fixture.nativeElement.querySelector('.cm-content') as HTMLElement;
    const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true });
    content.dispatchEvent(event);
    return event;
  }

  async function reset(fixture: Fixture, initial: InitialState): Promise<void> {
    fixture.componentRef.setInput('initial', initial);
    fixture.detectChanges();
    await fixture.whenStable();
  }

  it('closes the gate on beginReset and reopens it once the reset ran', async () => {
    const fixture = await render();
    expect(ready(fixture)).toBe('true');

    fixture.componentInstance.beginReset();
    expect(ready(fixture)).toBe('false');

    await reset(fixture, NEXT);
    expect(ready(fixture)).toBe('true');
  });

  it('buffers a key pressed while the gate is closed instead of applying it', async () => {
    const fixture = await render();
    fixture.componentInstance.beginReset();

    const blocked = press(fixture, 'x');
    expect(blocked.defaultPrevented).toBe(true);
    // Nothing reached the previous document while the gate was closed.
    expect(fixture.nativeElement.querySelector('.cm-content').textContent).toBe('abcdef');
  });

  /** The vim adapter of the rendered editor, where the dialog hooks live. */
  function vimAdapter(fixture: Fixture): { state: { currentNotificationClose?: unknown } } {
    const editor = fixture.nativeElement.querySelector('.cm-editor') as HTMLElement | null;
    expect(editor, 'editor DOM is rendered').not.toBeNull();
    const view = EditorView.findFromDOM(editor as HTMLElement);
    expect(view, 'CodeMirror view is attached to the rendered editor').not.toBeNull();
    const cm = getCM(view as EditorView) as unknown as {
      state: { currentNotificationClose?: unknown };
    } | null;
    expect(cm, 'vim adapter is installed on the view').not.toBeNull();
    return cm as { state: { currentNotificationClose?: unknown } };
  }

  it('closes a pending vim notification when the challenge resets', async () => {
    const fixture = await render();
    const cm = vimAdapter(fixture);
    const closed = vi.fn();
    cm.state.currentNotificationClose = closed;

    await reset(fixture, NEXT);

    expect(closed).toHaveBeenCalledTimes(1);
  });

  it('resets when the vim notification hook is absent, null or not callable', async () => {
    const fixture = await render();
    // Each reset installs a new adapter, so the hook is set on the one that is
    // current at the time of the reset. The fresh adapter carries no hook.
    await reset(fixture, NEXT);
    expect(ready(fixture)).toBe('true');

    vimAdapter(fixture).state.currentNotificationClose = null;
    await reset(fixture, INITIAL);
    expect(ready(fixture)).toBe('true');

    vimAdapter(fixture).state.currentNotificationClose = 'legacy';
    await reset(fixture, NEXT);
    expect(ready(fixture)).toBe('true');
  });

  it('closes a pending vim notification when the editor is destroyed', async () => {
    const fixture = await render();
    const cm = vimAdapter(fixture);
    const closed = vi.fn();
    cm.state.currentNotificationClose = closed;

    fixture.destroy();

    expect(closed).toHaveBeenCalledTimes(1);
  });

  it('replays the buffered key after the reset and counts it once', async () => {
    const fixture = await render();
    const events: EditorStateEvent[] = [];
    fixture.componentInstance.stateChange.subscribe((event) => events.push(event));

    fixture.componentInstance.beginReset();
    press(fixture, 'l');

    await reset(fixture, NEXT);

    const last = events.at(-1);
    expect(last?.keystrokes).toBe(1);
    expect(last?.snapshot.lines).toEqual(['abcdeg']);
    // `l` moved the cursor one column, so the replay reached vim.
    expect(last?.snapshot.cursor).toEqual({ line: 0, ch: 1 });
  });
});
