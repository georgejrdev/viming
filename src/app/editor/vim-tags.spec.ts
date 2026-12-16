import { beforeAll, describe, expect, it, vi } from 'vitest';

interface Pos {
  line: number;
  ch: number;
}

interface Range {
  from: Pos;
  to: Pos;
}

interface Found {
  open: Range;
  close: Range;
}

interface Adapter {
  getValue(): string;
  indexFromPos(position: Pos): number;
  posFromIndex(offset: number): Pos;
}

type Hook = (cm: Adapter, position: Pos) => Found | null;

const mirror = vi.hoisted(() => ({ CodeMirror: {} as { findEnclosingTag?: Hook } }));

vi.mock('@replit/codemirror-vim', () => ({ CodeMirror: mirror.CodeMirror }));

/** A tiny line-indexed adapter exposing the three methods the hook needs. */
function adapter(text: string): Adapter {
  const lines = text.split('\n');
  const starts: number[] = [];
  let offset = 0;
  for (const line of lines) {
    starts.push(offset);
    offset += line.length + 1;
  }

  return {
    getValue: () => text,
    indexFromPos: (position) => starts[position.line] + position.ch,
    posFromIndex: (index) => {
      let line = 0;
      while (line + 1 < starts.length && starts[line + 1] <= index) line += 1;
      return { line, ch: index - starts[line] };
    },
  };
}

let hook: Hook;

beforeAll(async () => {
  vi.resetModules();
  const module = await import('./vim-tags');
  module.installTagTextObjects();
  const installed = mirror.CodeMirror.findEnclosingTag;
  if (!installed) throw new Error('findEnclosingTag was not installed');
  hook = installed;
});

describe('findEnclosingTag', () => {
  it('returns null when no tag encloses the position', () => {
    expect(hook(adapter('plain text'), { line: 0, ch: 0 })).toBeNull();
  });

  it('returns null when the position is outside the only tag', () => {
    expect(hook(adapter('<b>hi</b> x'), { line: 0, ch: 10 })).toBeNull();
  });

  it('returns the open and close ranges of the enclosing tag', () => {
    const found = hook(adapter('<b>hi</b>'), { line: 0, ch: 3 });
    expect(found).toEqual({
      open: { from: { line: 0, ch: 0 }, to: { line: 0, ch: 3 } },
      close: { from: { line: 0, ch: 5 }, to: { line: 0, ch: 9 } },
    });
  });

  it('includes the exact start and end boundaries', () => {
    expect(hook(adapter('<b>x</b>'), { line: 0, ch: 0 })).not.toBeNull();
    expect(hook(adapter('<b>x</b>'), { line: 0, ch: 8 })).not.toBeNull();
  });

  it('picks the enclosing tag among siblings', () => {
    const found = hook(adapter('<b>x</b><i>y</i>'), { line: 0, ch: 9 });
    expect(found).toEqual({
      open: { from: { line: 0, ch: 8 }, to: { line: 0, ch: 11 } },
      close: { from: { line: 0, ch: 12 }, to: { line: 0, ch: 16 } },
    });
  });

  it('handles an opening tag with attributes', () => {
    const found = hook(adapter('<a class="x">t</a>'), { line: 0, ch: 13 });
    expect(found).toEqual({
      open: { from: { line: 0, ch: 0 }, to: { line: 0, ch: 13 } },
      close: { from: { line: 0, ch: 14 }, to: { line: 0, ch: 18 } },
    });
  });

  it('handles a tag spanning multiple lines', () => {
    const found = hook(adapter('<div>\nhi\n</div>'), { line: 1, ch: 1 });
    expect(found).toEqual({
      open: { from: { line: 0, ch: 0 }, to: { line: 0, ch: 5 } },
      close: { from: { line: 2, ch: 0 }, to: { line: 2, ch: 6 } },
    });
  });

  it('ignores void and self-closing tags', () => {
    expect(hook(adapter('<br/>'), { line: 0, ch: 1 })).toBeNull();
    expect(hook(adapter('<img src="a"/>'), { line: 0, ch: 3 })).toBeNull();
  });
});

describe('installTagTextObjects', () => {
  it('installs the hook once and does not replace it on a second call', async () => {
    const before = mirror.CodeMirror.findEnclosingTag;
    const module = await import('./vim-tags');
    module.installTagTextObjects();
    expect(mirror.CodeMirror.findEnclosingTag).toBe(before);
  });
});
