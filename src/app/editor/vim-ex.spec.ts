import { beforeAll, describe, expect, it, vi } from 'vitest';

const h = vi.hoisted(() => ({
  defineEx: vi.fn(),
  handleKey: vi.fn(),
}));

vi.mock('@replit/codemirror-vim', () => ({
  Vim: {
    defineEx: h.defineEx,
    handleKey: h.handleKey,
  },
}));

interface Pos {
  line: number;
  ch: number;
}

interface FakeCm {
  getCursor(): Pos;
  setCursor(line: number, ch: number): void;
  getLine(line: number): string;
  lineCount(): number;
  lastLine(): number;
  firstLine(): number;
  getValue(): string;
  setValue(text: string): void;
  replaceRange(text: string, from: Pos, to?: Pos): void;
  operation<T>(fn: () => T): T;
  curOp: null;
  readonly position: Pos;
}

/** A tiny in-memory stand-in for the CodeMirror adapter `ExEditor` expects. */
function fakeCm(text: string, cursor: Pos = { line: 0, ch: 0 }): FakeCm {
  let lines = text.split('\n');
  let position: Pos = { ...cursor };

  return {
    getCursor: () => ({ ...position }),
    setCursor: (line, ch) => {
      position = { line, ch };
    },
    getLine: (line) => lines[line] ?? '',
    lineCount: () => lines.length,
    lastLine: () => lines.length - 1,
    firstLine: () => 0,
    getValue: () => lines.join('\n'),
    setValue: (next) => {
      lines = next.split('\n');
    },
    replaceRange: (insert, from, to) => {
      const line = lines[from.line] ?? '';
      const end = to ? to.ch : line.length;
      lines[from.line] = line.slice(0, from.ch) + insert + line.slice(end);
    },
    operation: <T>(fn: () => T): T => fn(),
    curOp: null,
    get position() {
      return { ...position };
    },
  };
}

type Handler = (cm: FakeCm, params: Record<string, unknown>) => void;

let registerExCommands: () => void;
let handlers: Record<string, Handler>;
let registeredIds: unknown[];

beforeAll(async () => {
  vi.resetModules();
  h.defineEx.mockClear();
  const module = await import('./vim-ex');
  registerExCommands = module.registerExCommands;
  registerExCommands();
  registeredIds = h.defineEx.mock.calls.map((call) => call[0]);
  handlers = {};
  for (const call of h.defineEx.mock.calls) {
    handlers[String(call[0])] = call[2] as Handler;
  }
});

describe('registerExCommands', () => {
  it('registers s, m, t and normal once', () => {
    expect(registeredIds).toEqual(['s', 'm', 't', 'normal']);
  });

  it('is idempotent across repeated calls', () => {
    registerExCommands();
    expect(h.defineEx).not.toHaveBeenCalled();
  });
});

describe(':s substitute', () => {
  it('replaces the first match on the current line', () => {
    const cm = fakeCm('aaa');
    handlers['s'](cm, { argString: '/a/b/' });
    expect(cm.getValue()).toBe('baa');
  });

  it('replaces every match with the global flag', () => {
    const cm = fakeCm('aaa');
    handlers['s'](cm, { argString: '/a/b/g' });
    expect(cm.getValue()).toBe('bbb');
  });

  it('is case-insensitive with the i flag', () => {
    const cm = fakeCm('AbA');
    handlers['s'](cm, { argString: '/a/x/gi' });
    expect(cm.getValue()).toBe('xbx');
  });

  it('applies across a multi-line selection', () => {
    const cm = fakeCm('a\na\nb');
    handlers['s'](cm, { argString: '/a/x/g', selectionLine: 0, selectionLineEnd: 1 });
    expect(cm.getValue()).toBe('x\nx\nb');
  });

  it('orders a reversed selection by min and max', () => {
    const cm = fakeCm('a\nb\nc');
    handlers['s'](cm, { argString: '/a/x/', selectionLine: 1, selectionLineEnd: 0 });
    expect(cm.getValue()).toBe('x\nb\nc');
  });

  it('defaults the range to the cursor line', () => {
    const cm = fakeCm('a\nb', { line: 1, ch: 0 });
    handlers['s'](cm, { argString: '/b/z/' });
    expect(cm.getValue()).toBe('a\nz');
  });

  it('returns without changes when the argument is missing', () => {
    const cm = fakeCm('aaa');
    handlers['s'](cm, {});
    expect(cm.getValue()).toBe('aaa');
  });

  it('returns without changes when the pattern is empty', () => {
    const cm = fakeCm('aaa');
    handlers['s'](cm, { argString: '//x/' });
    expect(cm.getValue()).toBe('aaa');
  });

  it('returns instead of throwing on an invalid pattern', () => {
    const cm = fakeCm('aaa');
    expect(() => handlers['s'](cm, { argString: '/(/x/' })).not.toThrow();
    expect(cm.getValue()).toBe('aaa');
  });

  it('keeps an escaped delimiter inside the pattern', () => {
    const cm = fakeCm('a/b');
    handlers['s'](cm, { argString: '/a\\/b/c/' });
    expect(cm.getValue()).toBe('c');
  });
});

describe(':m move', () => {
  it('moves the current line after a numeric address', () => {
    const cm = fakeCm('a\nb\nc');
    handlers['m'](cm, { argString: '2' });
    expect(cm.getValue()).toBe('b\na\nc');
    expect(cm.position).toEqual({ line: 1, ch: 0 });
  });

  it('moves a line to the top with address 0', () => {
    const cm = fakeCm('a\nb\nc', { line: 2, ch: 0 });
    handlers['m'](cm, { argString: '0' });
    expect(cm.getValue()).toBe('c\na\nb');
  });

  it('moves a line to the end with $', () => {
    const cm = fakeCm('a\nb\nc');
    handlers['m'](cm, { argString: '$' });
    expect(cm.getValue()).toBe('b\nc\na');
  });

  it('moves a line with a + offset', () => {
    const cm = fakeCm('a\nb\nc');
    handlers['m'](cm, { argString: '+1' });
    expect(cm.getValue()).toBe('b\na\nc');
  });

  it('moves a line with a bare + offset', () => {
    const cm = fakeCm('a\nb\nc');
    handlers['m'](cm, { argString: '+' });
    expect(cm.getValue()).toBe('b\na\nc');
  });

  it('moves a line several steps up with a - offset', () => {
    const cm = fakeCm('a\nb\nc\nd', { line: 2, ch: 0 });
    handlers['m'](cm, { argString: '-2' });
    expect(cm.getValue()).toBe('a\nc\nb\nd');
  });

  it('keeps the buffer when the target is the current line', () => {
    const cm = fakeCm('a\nb\nc', { line: 1, ch: 0 });
    handlers['m'](cm, { argString: '.' });
    expect(cm.getValue()).toBe('a\nb\nc');
  });

  it('keeps the buffer when the argument is missing', () => {
    const cm = fakeCm('a\nb');
    handlers['m'](cm, {});
    expect(cm.getValue()).toBe('a\nb');
  });

  it('keeps the buffer for an invalid address', () => {
    const cm = fakeCm('a\nb');
    handlers['m'](cm, { argString: 'x' });
    expect(cm.getValue()).toBe('a\nb');
  });

  it('moves a selected range of lines', () => {
    const cm = fakeCm('a\nb\nc\nd');
    handlers['m'](cm, { argString: '4', selectionLine: 0, selectionLineEnd: 1 });
    expect(cm.getValue()).toBe('c\nd\na\nb');
  });
});

describe(':t copy', () => {
  it('copies the current line after a numeric address', () => {
    const cm = fakeCm('a\nb\nc');
    handlers['t'](cm, { argString: '2' });
    expect(cm.getValue()).toBe('a\nb\na\nc');
    expect(cm.position).toEqual({ line: 2, ch: 0 });
  });

  it('copies a line to the top with address 0', () => {
    const cm = fakeCm('a\nb', { line: 1, ch: 0 });
    handlers['t'](cm, { argString: '0' });
    expect(cm.getValue()).toBe('b\na\nb');
  });

  it('clamps a negative target to the top', () => {
    const cm = fakeCm('a\nb');
    handlers['t'](cm, { argString: '-1' });
    expect(cm.getValue()).toBe('a\na\nb');
  });

  it('copies a selected range of lines', () => {
    const cm = fakeCm('a\nb\nc\nd');
    handlers['t'](cm, { argString: '4', selectionLine: 0, selectionLineEnd: 1 });
    expect(cm.getValue()).toBe('a\nb\nc\nd\na\nb');
  });
});

describe(':normal', () => {
  it('replays decoded normal-mode keys through Vim.handleKey', () => {
    h.handleKey.mockClear();
    const cm = fakeCm('abc');
    handlers['normal'](cm, { argString: 'dw' });
    expect(h.handleKey.mock.calls.map((call) => call[1])).toEqual(['d', 'w']);
    expect(h.handleKey.mock.calls[0][0]).toBe(cm);
    expect(h.handleKey.mock.calls[0][2]).toBe('user');
  });

  it('decodes <Key> tokens', () => {
    h.handleKey.mockClear();
    handlers['normal'](fakeCm(''), { argString: 'i<Esc>' });
    expect(h.handleKey.mock.calls.map((call) => call[1])).toEqual(['i', '<Esc>']);
  });

  it('decodes tokens with modifiers', () => {
    h.handleKey.mockClear();
    handlers['normal'](fakeCm(''), { argString: 'a<C-w>' });
    expect(h.handleKey.mock.calls.map((call) => call[1])).toEqual(['a', '<C-w>']);
  });

  it('decodes spaces as <Space>', () => {
    h.handleKey.mockClear();
    handlers['normal'](fakeCm(''), { argString: 'a b' });
    expect(h.handleKey.mock.calls.map((call) => call[1])).toEqual(['a', '<Space>', 'b']);
  });

  it('keeps an unmatched < literal', () => {
    h.handleKey.mockClear();
    handlers['normal'](fakeCm(''), { argString: 'a<b' });
    expect(h.handleKey.mock.calls.map((call) => call[1])).toEqual(['a', '<', 'b']);
  });

  it('does nothing for an empty argument', () => {
    h.handleKey.mockClear();
    handlers['normal'](fakeCm(''), {});
    expect(h.handleKey).not.toHaveBeenCalled();
  });
});
