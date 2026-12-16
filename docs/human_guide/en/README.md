[README](../../../README.md) | English | [Português](../pt-BR/README.md)

# Viming

`viming` is a practice site for developers who already use Vim but stay inside a small set of commands. Instead of reading a list, you edit a buffer until it matches a target state.

## How a session works

1. The app opens on the last challenge you visited, or on the first one.
2. The editor is focused automatically. The clock starts on your first keystroke.
3. Every state change is validated. When the buffer, cursor and selection match the goal **in normal mode**, the challenge completes and the result appears.
4. Use the sidebar to pick a group, the arrows to move between challenges, or the random button to train recognition.

`Alt+←` goes to the previous challenge, `Alt+R` restarts the current one and `Alt+→` advances — the shortcuts are printed on the buttons and work even while the editor is focused.

## What counts as a solution

Only the final state matters. If your sequence reaches the goal, it passes — even if it is not the sequence the author had in mind. That is why the goal preview shows the exact buffer and cursor.

The timer stops at the moment of completion. The results panel shows keystrokes, seconds and the challenge par; the best result per challenge is still stored locally.

## Language and data

The interface is available in English and pt-BR. The first visit follows the browser language (`pt*` opens in pt-BR, everything else in English); a saved choice wins. "Reset data" clears the language preference, the last challenge and all results.

Everything runs locally. There is no backend, no account and no telemetry. Progress lives in `localStorage`; if the browser blocks it, the session still works from memory.

## Command coverage

The closed universe has 114 commands across six groups, with at least one challenge per command and at least two for `d`, `c`, `y` and the core motions. The 124 challenges are split as A 45, B 37, C 20, D 11, E 6 and F 5. See [`docs/spec/SPEC.md`](../../spec/SPEC.md) for the full list and the implementation amendments (folds and `:g` were removed during construction).

## Installation

`viming` runs on Node.js `^22.22.3 || ^24.15.0 || >=26` with npm. From a clone, the shortest path is:

```bash
npm install
npm start
```

Open `http://localhost:4200/`. The app is a static Angular build: `npm run build` writes `dist/`, which any static server can host. The dependency inventory is in [`docs/dependencies.md`](../../dependencies.md).

## Stack

- Angular 22 (standalone components and signals, zoneless) with TypeScript.
- Angular CLI and npm for build, serve and the dependency lockfile.
- CodeMirror 6 and `@replit/codemirror-vim` for the buffer and the Vim keymap.
- Vitest with jsdom for unit tests and Playwright (Chromium, Firefox, WebKit) for end-to-end tests.
- A static site published on Vercel only from a `v*` tag that passed GitHub Actions.

## Contributing

### Prerequisites

- Node.js `^22.22.3 || ^24.15.0 || >=26` and npm; the pinned version is in `.tool-versions`.
- Linux, macOS or Windows. Playwright needs `npx playwright install chromium firefox webkit` once; on Debian/Ubuntu also run `sudo npx playwright install-deps`.
- Read this guide and the project rules in `.ai-instructions/core/README.md`.

### Project rules

- Tests: every change needs happy-path, edge-case and failure coverage; the coverage floor is 80% for statements, branches, functions and lines.
- Bilingual documentation: every change to `README.md` or this guide is written in English and pt-BR in the same commit, with the same files and heading order.
- CI/CD: `npm run ci` is the single verification command and the GitHub Actions gate. Releases run only from an annotated `v*` tag on `main`, after the gate, and are deployed to Vercel from the pipeline.
- Local replay: `npm run ci:local` runs [`scripts/ci-local.sh`](../../../scripts/ci-local.sh) to replay `.github/workflows/ci.yml` with `act` for the `pull_request` event; it checks for Docker and `act` first.
- Full rules: [`.ai-instructions/core/README.md`](../../../.ai-instructions/core/README.md).

Verify before opening a pull request:

```bash
npm run ci
```

It runs lint, `format:check`, type check, tests with coverage and the production build. Run the end-to-end suite separately with `npm run e2e`.

## Documentation

- [Root README](../../../README.md)
- [Specification](../../spec/SPEC.md) and [decision log](../../spec/Kickoff.md) — in Portuguese.
- [Design](../../design/DESIGN.md) and [design tokens](../../design/TOKENS.md).
- [Dependency inventory](../../dependencies.md).

## License

This project is licensed under the GNU Affero General Public License v3.0 or later. See [LICENSE](../../../LICENSE).

Bundled fonts: Source Serif 4 (Adobe) and Fragment Mono, both under the SIL Open Font License 1.1 — see [`public/fonts/OFL.txt`](../../../public/fonts/OFL.txt).
