[README](../../../README.md) | English | [Português](../pt-BR/README.md)

# Viming

`viming` is a practice site for developers who already use Vim but stay inside a small set of commands. Instead of reading a list, you edit a buffer until it matches a target state.

## Installation

`viming` runs on Node.js `^22.22.3 || ^24.15.0 || >=26` with npm. From a clone, the shortest path is:

```bash
npm install
npm start
```

Open `http://localhost:4200/`. Full steps: [Installation](installation.md).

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
- Full rules: [`.ai-instructions/core/README.md`](../../../.ai-instructions/core/README.md).

Verify before opening a pull request:

```bash
npm run ci
```

It runs lint, `format:check`, type check, tests with coverage and the production build. Run the end-to-end suite separately with `npm run e2e`.

`npm run ci:local` runs [`scripts/ci-local.sh`](../../../scripts/ci-local.sh) to replay `.github/workflows/ci.yml` with `act` for the `pull_request` event; it checks for Docker and `act` first.

## Documentation

- [Root README](../../../README.md)
- [Installation](installation.md)
- [Usage](usage.md)
- [Specification](../../spec/SPEC.md) and [decision log](../../spec/Kickoff.md) — in Portuguese.
- [Design](../../design/DESIGN.md) and [design tokens](../../design/TOKENS.md).
- [Dependency inventory](../../dependencies.md).

## License

This project is licensed under the GNU Affero General Public License v3.0 or later. See [LICENSE](../../../LICENSE).
