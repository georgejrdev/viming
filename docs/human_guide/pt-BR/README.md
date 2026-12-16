[README](../../../README.md) | Português | [English](../en/README.md)

# Viming

`viming` é um site de prática para quem já usa Vim, mas continua preso a um conjunto pequeno de comandos. Em vez de ler uma lista, você edita um buffer até ele bater com o estado alvo.

## Como uma sessão funciona

1. O app abre no último desafio visitado ou no primeiro da trilha.
2. O editor recebe foco automaticamente. O cronômetro começa na primeira tecla.
3. Toda mudança de estado é validada. Quando buffer, cursor e seleção batem com o objetivo **em normal mode**, o desafio conclui e o resultado aparece.
4. Use a barra lateral para escolher um grupo, as setas para navegar entre desafios ou o botão aleatório para treinar reconhecimento.

`Alt+←` vai para o desafio anterior, `Alt+R` reinicia o atual e `Alt+→` avança — os atalhos aparecem nos botões e funcionam mesmo com o editor em foco.

## O que conta como solução

Só o estado final importa. Se a sua sequência chega ao objetivo, ela passa — mesmo que não seja a sequência que o autor tinha em mente. Por isso a prévia do objetivo mostra o buffer e o cursor exatos.

O cronômetro para no instante da conclusão. O painel de resultados mostra teclas, segundos e o par do desafio; o melhor resultado de cada desafio continua salvo localmente.

## Idioma e dados

A interface está disponível em inglês e pt-BR. A primeira visita segue o idioma do navegador (`pt*` abre em pt-BR, o restante em inglês); uma escolha salva vence. "Limpar dados" apaga a preferência de idioma, o último desafio e todos os resultados.

Tudo roda localmente. Não há backend, conta nem telemetria. O progresso vive no `localStorage`; se o navegador bloquear, a sessão continua em memória.

## Cobertura de comandos

O universo fechado tem 114 comandos em seis grupos, com pelo menos um desafio por comando e pelo menos dois para `d`, `c`, `y` e as motions centrais. Os 124 desafios estão divididos em A 45, B 37, C 20, D 11, E 6 e F 5. Veja [`docs/spec/SPEC.md`](../../spec/SPEC.md) para a lista completa e as emendas de implementação (folds e `:g` foram removidos durante a construção).

## Instalação

`viming` roda em Node.js `^22.22.3 || ^24.15.0 || >=26` com npm. A partir de um clone, o caminho mais curto é:

```bash
npm install
npm start
```

Abra `http://localhost:4200/`. O app é um build estático do Angular: `npm run build` gera `dist/`, que qualquer servidor estático pode servir. O inventário de dependências está em [`docs/dependencies.md`](../../dependencies.md).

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
- Replay local: `npm run ci:local` executa [`scripts/ci-local.sh`](../../../scripts/ci-local.sh) para reproduzir `.github/workflows/ci.yml` com `act` no evento `pull_request`; o script verifica Docker e `act` antes.
- Normas completas: [`.ai-instructions/core/README.md`](../../../.ai-instructions/core/README.md).

Verifique antes de abrir um pull request:

```bash
npm run ci
```

Ele roda lint, `format:check`, checagem de tipos, testes com cobertura e o build de produção. A suíte de ponta a ponta roda separadamente com `npm run e2e`.

## Documentação

- [README da raiz](../../../README.md)
- [Especificação](../../spec/SPEC.md) e [log de decisões](../../spec/Kickoff.md) — em português.
- [Design](../../design/DESIGN.md) e [tokens de design](../../design/TOKENS.md).
- [Inventário de dependências](../../dependencies.md).

## Licença

Este projeto está licenciado sob a Licença Pública Geral Affero GNU, versão 3 ou posterior. Veja [LICENSE](../../../LICENSE).

Fontes empacotadas: Source Serif 4 (Adobe) e Fragment Mono, ambas sob a SIL Open Font License 1.1 — veja [`public/fonts/OFL.txt`](../../../public/fonts/OFL.txt).
