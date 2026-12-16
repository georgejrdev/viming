English | [Português](docs/human_guide/pt-BR/README.md)

# Viming

![GitHub repo size](https://img.shields.io/github/repo-size/georgejrdev/viming?style=for-the-badge)
![GitHub language count](https://img.shields.io/github/languages/count/georgejrdev/viming?style=for-the-badge)
![GitHub open issues](https://img.shields.io/github/issues/georgejrdev/viming?style=for-the-badge)
![GitHub open pull requests](https://img.shields.io/github/issues-pr/georgejrdev/viming?style=for-the-badge)
![License](https://img.shields.io/github/license/georgejrdev/viming?style=for-the-badge)

> A small, local-first trainer for the Vim commands you know but never use.
> You get a buffer, a goal and a clock; the app tells you when the buffer
> matches the goal and how many keystrokes it took.

## Installation

`viming` runs on Node.js `^22.22.3 || ^24.15.0 || >=26` with npm:

```bash
npm install
npm start
```

Open `http://localhost:4200/`. The full guide is in
[docs/human_guide/en/README.md](docs/human_guide/en/README.md).

## Stack

- Angular 22 (standalone components and signals, zoneless) with TypeScript.
- Angular CLI and npm for build, serve and the dependency lockfile.
- CodeMirror 6 and `@replit/codemirror-vim` for the buffer and the Vim keymap.
- Vitest with jsdom for unit tests and Playwright for end-to-end tests.
- A static site on Vercel, deployed only from a `v*` tag that passed GitHub Actions.

## Contributing

### Prerequisites

- Node.js `^22.22.3 || ^24.15.0 || >=26` and npm; the pinned version is in `.tool-versions`.
- Linux, macOS or Windows. Playwright needs its browsers: `npx playwright install chromium firefox webkit`.
- Read the [guide](docs/human_guide/en/README.md).

### Project rules

- Tests: happy path, edge cases and failure paths; the coverage floor is 80% for statements, branches, functions and lines.
- Bilingual documentation: English and pt-BR are updated in the same commit, with mirrored files and headings.
- CI/CD: `npm run ci` is the single gate and runs locally and in GitHub Actions; releases publish only from an annotated `v*` tag.
- Local replay: `npm run ci:local` runs [`scripts/ci-local.sh`](scripts/ci-local.sh) to replay the CI workflow with `act` for the `pull_request` event; it checks for Docker and `act` first.
- Full rules: [.ai-instructions/core/README.md](.ai-instructions/core/README.md).

Verify with the single command:

```bash
npm run ci
```

It runs lint, `format:check`, type check, tests with coverage and the build. The
end-to-end suite runs with `npm run e2e`.

## Documentation

- [Guide](docs/human_guide/en/README.md)
- [Specification](docs/spec/SPEC.md) and [decision log](docs/spec/Kickoff.md) — in Portuguese.
- [Design](docs/design/DESIGN.md) and [design tokens](docs/design/TOKENS.md).
- [Dependency inventory](docs/dependencies.md).

## License

This project is licensed under the GNU Affero General Public License v3.0 or later. See [LICENSE](LICENSE).

Bundled fonts: Source Serif 4 (Adobe) and Fragment Mono, both under the SIL Open Font License 1.1 — see [`public/fonts/OFL.txt`](public/fonts/OFL.txt).
