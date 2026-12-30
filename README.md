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

<img src="docs/human_guide/assets/preview.jpg" alt="Viming preview">

## Installation

`viming` runs on Node.js `^22.22.3 || ^24.15.0 || >=26` with npm:

```bash
npm install
npm start
```

Open `http://localhost:4200/`. Full steps: [Installation](docs/human_guide/en/installation.md).

## Stack

- TypeScript and Angular 22 on Node.js.
- Angular CLI and npm for build, serve and the dependency lockfile.
- Vercel for static hosting, with no backend or data store.

## Contributing

### Prerequisites

- Node.js `^22.22.3 || ^24.15.0 || >=26` and npm; the pinned version is in `.tool-versions`.
- Linux, macOS or Windows. Playwright needs its browsers: `npx playwright install chromium firefox webkit`.
- Read the [guide](docs/human_guide/en/README.md).

### Project rules

- Tests: happy path, edge cases and failure paths; the coverage floor is 80% for statements, branches, functions and lines.
- Bilingual documentation: English and pt-BR are updated in the same commit, with mirrored files and headings.
- CI/CD: `npm run ci` is the single gate and runs locally and in GitHub Actions; releases publish only from an annotated `v*` tag.
- Full rules: [.ai-instructions/core/README.md](.ai-instructions/core/README.md).

## Documentation

- [Full guide](docs/human_guide/en/README.md)
- [Installation](docs/human_guide/en/installation.md)
- [Usage](docs/human_guide/en/usage.md)

## License

This project is licensed under the GNU Affero General Public License v3.0 or later. See [LICENSE](LICENSE).
