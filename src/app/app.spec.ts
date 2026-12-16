import { TestBed } from '@angular/core/testing';
import { beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { App } from './app';
import { RESULTS_KEY, SETTINGS_KEY } from './core/storage.service';
import { en } from './i18n/en';
import { ptBR } from './i18n/pt-BR';

describe('App shell', () => {
  beforeAll(() => {
    // jsdom does not implement Range#getClientRects, which CodeMirror calls
    // from a requestAnimationFrame text-measurement pass. Returning an empty
    // list makes that measurement bail out instead of throwing.
    Range.prototype.getClientRects = () => [] as unknown as DOMRectList;
  });

  beforeEach(async () => {
    window.localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
    document.documentElement.style.colorScheme = '';
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
  });

  async function render() {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    return fixture;
  }

  const flush = () => new Promise((resolve) => setTimeout(resolve, 0));

  interface AppInternals {
    onStateChange(event: {
      snapshot: {
        lines: string[];
        cursor: { line: number; ch: number };
        selection: null;
        mode: string;
      };
      keystrokes: number;
      elapsedMs: number;
    }): void;
    modeWarning(): boolean;
    completed(): boolean;
    current(): { id: string } | null;
    resetToken(): number;
  }

  function internals(app: App): AppInternals {
    return app as unknown as AppInternals;
  }

  function state(mode: string, ch: number, keystrokes = 1) {
    return {
      snapshot: {
        lines: ['abcdef'],
        cursor: { line: 0, ch },
        selection: null as null,
        mode,
      },
      keystrokes,
      elapsedMs: 1200,
    };
  }

  function useEnglish(): void {
    window.localStorage.setItem(
      SETTINGS_KEY,
      JSON.stringify({ lang: 'en', lastChallengeId: null, theme: 'light' }),
    );
  }

  it('renders the topbar in the designed order without a brand (AC-27)', async () => {
    useEnglish();
    const fixture = await render();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('.brand')).toBeNull();
    expect(element.querySelector('.brand-mark')).toBeNull();

    const buttons = Array.from(element.querySelectorAll<HTMLButtonElement>('.topbar button'));
    expect(buttons).toHaveLength(5);
    expect(buttons[0].textContent?.trim()).toBe('Statistics');
    expect(buttons[1].textContent?.trim()).toBe('Reset data');
    expect(buttons[2].textContent?.trim()).toBe('PT-BR');
    expect(buttons[3].textContent?.trim()).toBe('EN');
    expect(buttons[4].querySelector('svg')).not.toBeNull();

    expect(buttons[0].getAttribute('aria-haspopup')).toBe('dialog');
    expect(buttons[2].getAttribute('aria-pressed')).toBe('false');
    expect(buttons[3].getAttribute('aria-pressed')).toBe('true');
    expect(buttons[4].getAttribute('aria-pressed')).toBe('false');
  });

  it('shows exactly three result cards and no delta, best, attempts or badge (AC-28)', async () => {
    const fixture = await render();
    const element = fixture.nativeElement as HTMLElement;

    const cards = Array.from(element.querySelectorAll('.result-card'));
    expect(cards).toHaveLength(3);
    expect(cards.map((card) => card.querySelector('span')?.textContent?.trim())).toEqual([
      'Keystrokes:',
      'Time:',
      'Par:',
    ]);

    expect(element.querySelector('.pass-badge')).toBeNull();
    expect(element.querySelector('.badge')).toBeNull();
    expect(element.querySelector('.hint')).toBeNull();
    expect(element.querySelector('.task-copy')).toBeNull();
    expect(element.querySelector('.editor-help')).toBeNull();
    expect(element.querySelector('.goal-help')).toBeNull();
    expect(element.textContent).not.toMatch(/vs par|attempts/i);
  });

  it('lists six groups without counters and marks the current item (AC-29)', async () => {
    window.localStorage.setItem(
      RESULTS_KEY,
      JSON.stringify({ 'a-01-h': { bestKeystrokes: 1, bestSeconds: 1, attempts: 1 } }),
    );
    const fixture = await render();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelectorAll('.group')).toHaveLength(6);
    expect(
      Array.from(element.querySelectorAll('.group-tile')).map((node) => node.textContent?.trim()),
    ).toEqual(['A', 'B', 'C', 'D', 'E', 'F']);
    expect(element.querySelector('.group-progress')).toBeNull();
    expect(element.querySelector('.sidebar')?.textContent).not.toMatch(/\d+\/\d+/);

    const first = element.querySelector('.challenge-item');
    expect(first?.classList.contains('current')).toBe(true);
    expect(first?.getAttribute('aria-current')).toBe('true');
    expect(first?.classList.contains('done')).toBe(true);
    expect(first?.querySelector('.chip')?.textContent?.trim()).toBe('h');
    expect(first?.querySelectorAll('.dot')).toHaveLength(5);
    expect(first?.getAttribute('aria-label')).toMatch(/complete|concluído/i);
  });

  it('interpolates the bar instruction and the goal label (D40/D41)', async () => {
    useEnglish();
    const fixture = await render();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('.subtitle')?.textContent?.trim()).toBe('Exercise: h');
    expect(element.querySelector('.bar')?.textContent?.trim()).toBe(
      'Challenge: Edit the buffer with Vim keys until it matches the goal.',
    );
    expect(element.querySelector('.goal-label')?.textContent?.trim()).toBe('Goal (line 1, col 3)');

    const spans = Array.from(element.querySelectorAll('.goal-inner span')).map(
      (node) => node.textContent ?? '',
    );
    // a-01-h ends at column 3 of `abcdef`, i.e. between `ab` and `cdef`.
    expect(spans).toEqual(['ab', '', 'cdef']);
  });

  it('updates the three result cards on completion (AC-11/AC-28)', async () => {
    const fixture = await render();
    const element = fixture.nativeElement as HTMLElement;
    const app = internals(fixture.componentInstance);

    app.onStateChange(state('normal', 2));
    fixture.detectChanges();

    const values = Array.from(element.querySelectorAll('.result-card strong')).map((node) =>
      node.textContent?.trim(),
    );
    expect(values).toEqual(['1', '1.2s', '1 / 5s']);
  });

  it('announces idle, done and mode warning through the live status line (AC-32)', async () => {
    useEnglish();
    const fixture = await render();
    const element = fixture.nativeElement as HTMLElement;
    const app = internals(fixture.componentInstance);

    const status = element.querySelector('.status');
    expect(status?.getAttribute('aria-live')).toBe('polite');
    expect(status?.textContent?.trim()).toBe('Edit the input below to complete the challenge');

    app.onStateChange(state('insert', 2));
    fixture.detectChanges();
    expect(status?.textContent).toMatch(/Esc/);
    expect(element.querySelector('.goal')?.classList.contains('success')).toBe(false);

    app.onStateChange(state('normal', 2));
    fixture.detectChanges();
    expect(status?.textContent).toMatch(/complete/i);
    expect(element.querySelector('.goal')?.classList.contains('success')).toBe(true);
  });

  it('never completes before the first keystroke (AC-22)', async () => {
    const fixture = await render();
    const app = internals(fixture.componentInstance);

    app.onStateChange(state('normal', 2, 0));
    expect(app.completed()).toBe(false);
  });

  it('opens the redesigned statistics and hides removed sections (AC-30)', async () => {
    useEnglish();
    window.localStorage.setItem(
      RESULTS_KEY,
      JSON.stringify({ 'a-01-h': { bestKeystrokes: 1, bestSeconds: 1, attempts: 1 } }),
    );
    const fixture = await render();
    const element = fixture.nativeElement as HTMLElement;

    element.querySelector<HTMLButtonElement>('.stats-button')?.click();
    fixture.detectChanges();

    const dialog = element.querySelector('.stats-dialog');
    expect(dialog?.getAttribute('role')).toBe('dialog');
    expect(dialog?.getAttribute('aria-modal')).toBe('true');
    expect(dialog?.getAttribute('aria-labelledby')).toBe('stats-title');
    expect(dialog?.querySelectorAll('.stats-card')).toHaveLength(3);
    expect(dialog?.querySelector('.stats-percent')?.textContent?.trim()).toBe('1%');
    expect(dialog?.querySelector('.stats-count')?.textContent).toMatch(/1 of 124 challenges/);
    expect(dialog?.querySelectorAll('.group-stat')).toHaveLength(6);
    expect(dialog?.querySelector('.group-stat-count')?.textContent?.trim()).toBe('1/45');
    expect(dialog?.querySelector('.stats-empty')).toBeNull();
    expect(dialog?.querySelector('.stats-highlight')).toBeNull();
    expect(dialog?.textContent).not.toContain('Completed');
  });

  it('links the published source from the statistics footer (AC-51)', async () => {
    useEnglish();
    const fixture = await render();
    const element = fixture.nativeElement as HTMLElement;

    element.querySelector<HTMLButtonElement>('.stats-button')?.click();
    fixture.detectChanges();

    const link = element.querySelector<HTMLAnchorElement>('.dialog-footer .source-link');
    expect(link).not.toBeNull();
    expect(link?.getAttribute('href')).toBe('https://github.com/georgejrdev/viming');
    expect(link?.textContent?.trim()).toBe('Source code');
  });

  it('focuses the close button and returns focus to the trigger (AC-31)', async () => {
    const fixture = await render();
    const element = fixture.nativeElement as HTMLElement;
    const trigger = element.querySelector<HTMLButtonElement>('.stats-button');
    expect(trigger).not.toBeNull();

    trigger?.focus();
    trigger?.click();
    fixture.detectChanges();
    await flush();

    const close = element.querySelector<HTMLButtonElement>('.dialog-close');
    expect(document.activeElement).toBe(close);

    close?.click();
    fixture.detectChanges();
    await flush();

    expect(element.querySelector('.stats-dialog')).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });

  it('closes the statistics with Escape and keeps Alt shortcuts inert (AC-31)', async () => {
    const fixture = await render();
    const element = fixture.nativeElement as HTMLElement;
    const trigger = element.querySelector<HTMLButtonElement>('.stats-button');
    const app = internals(fixture.componentInstance);
    const first = app.current()?.id;

    trigger?.focus();
    trigger?.click();
    fixture.detectChanges();
    await flush();

    document.dispatchEvent(
      new KeyboardEvent('keydown', {
        code: 'ArrowRight',
        altKey: true,
        bubbles: true,
        cancelable: true,
      }),
    );
    expect(app.current()?.id).toBe(first);

    document.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }),
    );
    fixture.detectChanges();
    await flush();

    expect(element.querySelector('.stats-dialog')).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });

  it('traps Tab inside the statistics dialog (AC-31)', async () => {
    const fixture = await render();
    const element = fixture.nativeElement as HTMLElement;

    element.querySelector<HTMLButtonElement>('.stats-button')?.click();
    fixture.detectChanges();
    await flush();

    const dialog = element.querySelector<HTMLElement>('.stats-dialog');
    const close = dialog?.querySelector<HTMLButtonElement>('.dialog-close');
    expect(dialog).not.toBeNull();
    expect(close).not.toBeNull();

    // A second focusable makes the cycle observable: close is first, extra last.
    const extra = document.createElement('button');
    extra.type = 'button';
    extra.textContent = 'extra';
    dialog?.append(extra);

    extra.focus();
    const forward = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    document.dispatchEvent(forward);
    expect(forward.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(close);

    close?.focus();
    const backward = new KeyboardEvent('keydown', {
      key: 'Tab',
      shiftKey: true,
      bubbles: true,
      cancelable: true,
    });
    document.dispatchEvent(backward);
    expect(backward.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(extra);

    extra.remove();
  });

  it('starts light, toggles and persists the theme (AC-26)', async () => {
    useEnglish();
    const fixture = await render();
    const element = fixture.nativeElement as HTMLElement;
    const toggle = element.querySelector<HTMLButtonElement>('.theme-toggle');

    expect(document.documentElement.dataset['theme']).toBe('light');
    expect(toggle?.getAttribute('aria-pressed')).toBe('false');

    toggle?.click();
    fixture.detectChanges();
    expect(document.documentElement.dataset['theme']).toBe('dark');
    expect(toggle?.getAttribute('aria-pressed')).toBe('true');
    expect(JSON.parse(window.localStorage.getItem(SETTINGS_KEY) ?? '{}')).toMatchObject({
      theme: 'dark',
    });

    toggle?.click();
    fixture.detectChanges();
    expect(document.documentElement.dataset['theme']).toBe('light');
    expect(JSON.parse(window.localStorage.getItem(SETTINGS_KEY) ?? '{}').theme).toBe('light');
  });

  it('restores a saved dark theme on load (AC-26)', async () => {
    window.localStorage.setItem(
      SETTINGS_KEY,
      JSON.stringify({ lang: 'en', lastChallengeId: null, theme: 'dark' }),
    );
    await render();
    expect(document.documentElement.dataset['theme']).toBe('dark');
  });

  it('returns to the light theme when data is reset (AC-26)', async () => {
    window.localStorage.setItem(
      SETTINGS_KEY,
      JSON.stringify({ lang: 'en', lastChallengeId: null, theme: 'dark' }),
    );
    const fixture = await render();
    const element = fixture.nativeElement as HTMLElement;

    expect(document.documentElement.dataset['theme']).toBe('dark');
    element.querySelector<HTMLButtonElement>('.reset-button')?.click();
    fixture.detectChanges();

    expect(document.documentElement.dataset['theme']).toBe('light');
    expect(window.localStorage.getItem(SETTINGS_KEY)).toBeNull();
  });

  it('switches language without losing the challenge (AC-5)', async () => {
    useEnglish();
    const fixture = await render();
    const element = fixture.nativeElement as HTMLElement;

    element.querySelectorAll<HTMLButtonElement>('.lang-option')[0].click();
    fixture.detectChanges();

    expect(document.documentElement.lang).toBe('pt-BR');
    expect(element.querySelector('.subtitle')?.textContent).toContain('Exercício: h');
    expect(element.querySelector('.bar')?.textContent).toContain('Desafio:');
    expect(element.querySelector('.goal-label')?.textContent).toContain('Objetivo (line 1, col 3)');
    expect(element.querySelector('.status')?.textContent).toContain(
      'Edite a entrada abaixo para completar o desafio',
    );
    expect(element.querySelector('.sidebar')?.textContent).toContain('Fundamentos');
  });

  it('navigates and restarts with the Alt shortcuts', async () => {
    const fixture = await render();
    const app = internals(fixture.componentInstance);
    const first = app.current()?.id;
    expect(first).toBeTruthy();

    const press = (code: string, init: KeyboardEventInit = { altKey: true }) =>
      document.dispatchEvent(
        new KeyboardEvent('keydown', { code, bubbles: true, cancelable: true, ...init }),
      );

    press('ArrowRight');
    expect(app.current()?.id).not.toBe(first);

    press('ArrowLeft');
    expect(app.current()?.id).toBe(first);

    const token = app.resetToken();
    press('KeyR');
    expect(app.resetToken()).toBe(token + 1);

    // Unmodified keys belong to the editor and must not navigate.
    press('KeyR', {});
    press('ArrowRight', {});
    expect(app.resetToken()).toBe(token + 1);
    expect(app.current()?.id).toBe(first);
  });
});

describe('shell dictionary prune (slice C)', () => {
  const retired = [
    'app.title',
    'app.tagline',
    'header.statsOpen',
    'task.title',
    'task.command',
    'task.par',
    'task.parValue',
    'task.goalHint',
    'task.noGoal',
    'task.hint',
    'task.showHint',
    'task.hideHint',
    'editor.label',
    'editor.help',
    'result.idle',
    'result.pass',
    'result.keystrokesDelta',
    'result.timeDelta',
    'result.best',
    'result.bestValue',
    'result.attempts',
    'stats.eyebrow',
    'stats.completed',
    'stats.fastest',
    'stats.fewestKeys',
    'stats.empty',
    'nav.progress',
    'common.difficulty',
    'hint.generic',
  ] as const;

  it('drops the retired keys from both dictionaries', () => {
    for (const key of retired) {
      expect(en, `en.${key}`).not.toHaveProperty(key);
      expect(ptBR, `ptBR.${key}`).not.toHaveProperty(key);
    }
  });

  it('keeps nav.completed in both dictionaries', () => {
    expect(en).toHaveProperty('nav.completed', 'Completed');
    expect(ptBR).toHaveProperty('nav.completed', 'Concluído');
  });

  it('labels the line under the group as Exercise/Exercício', () => {
    expect(en).toHaveProperty('task.exercise', 'Exercise: {title}');
    expect(ptBR).toHaveProperty('task.exercise', 'Exercício: {title}');
  });
});
