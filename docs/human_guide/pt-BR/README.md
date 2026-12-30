[README](../../../README.md) | Português | [English](../en/README.md)

# Viming

`viming` é um site de prática para quem já usa Vim, mas continua preso a um conjunto pequeno de comandos. Em vez de ler uma lista, você edita um buffer até ele bater com o estado alvo.

## Instalação

`viming` roda em Node.js `^22.22.3 || ^24.15.0 || >=26` com npm. A partir de um clone, o caminho mais curto é:

```bash
npm install
npm start
```

Abra `http://localhost:4200/`. Passos completos: [Instalação](installation.md).

## Stack

- Angular 22 (standalone components e signals, zoneless) com TypeScript.
- Angular CLI e npm para build, serve e o lockfile de dependências.
- CodeMirror 6 e `@replit/codemirror-vim` para o buffer e o keymap do Vim.
- Vitest com jsdom para testes de unidade e Playwright (Chromium, Firefox, WebKit) para testes de ponta a ponta.
- Site estático publicado no Vercel apenas a partir de uma tag `v*` que passou pelo GitHub Actions.

## Contribuindo

### Pré-requisitos

- Node.js `^22.22.3 || ^24.15.0 || >=26` e npm; a versão fixada está em `.tool-versions`.
- Linux, macOS ou Windows. O Playwright precisa dos navegadores: `npx playwright install chromium firefox webkit` uma vez; no Debian/Ubuntu rode também `sudo npx playwright install-deps`.
- Leia este guia e as normas do projeto em `.ai-instructions/core/README.md`.

### Normas do projeto

- Testes: toda mudança precisa de cobertura de caminho feliz, borda e falha; o piso de cobertura é 80% para statements, branches, functions e lines.
- Documentação bilíngue: toda mudança no `README.md` ou neste guia é escrita em inglês e pt-BR no mesmo commit, com os mesmos arquivos e a mesma ordem de títulos.
- CI/CD: `npm run ci` é o comando único de verificação e o gate do GitHub Actions. Releases saem apenas de uma tag anotada `v*` em `main`, depois do gate, e são publicados no Vercel pelo pipeline.
- Normas completas: [`.ai-instructions/core/README.md`](../../../.ai-instructions/core/README.md).

Verifique antes de abrir um pull request:

```bash
npm run ci
```

Ele roda lint, `format:check`, checagem de tipos, testes com cobertura e o build de produção. A suíte de ponta a ponta roda separadamente com `npm run e2e`.

`npm run ci:local` executa [`scripts/ci-local.sh`](../../../scripts/ci-local.sh) para reproduzir `.github/workflows/ci.yml` com `act` no evento `pull_request`; o script verifica Docker e `act` antes.

## Documentação

- [README da raiz](../../../README.md)
- [Instalação](installation.md)
- [Uso](usage.md)
- [Especificação](../../spec/SPEC.md) e [log de decisões](../../spec/Kickoff.md) — em português.
- [Design](../../design/DESIGN.md) e [tokens de design](../../design/TOKENS.md).
- [Inventário de dependências](../../dependencies.md).

## Licença

Este projeto está licenciado sob a Licença Pública Geral Affero GNU, versão 3 ou posterior. Veja [LICENSE](../../../LICENSE).
