# viming — Especificação

**Status:** aprovado — emenda de design aprovada em 2026-12-11; errata de layout de 2026-12-14 confirmada; emenda de entrega aprovada em 2026-12-15; errata de entrega de 2026-12-16 aprovada (e2e informativo)
**Last updated:** 2026-12-31

> **Emenda de 2026-12-11 — redesign da interface (aprovada).** O layout, a
> paleta, a tipografia e a copy da interface passam a seguir o arquivo Figma
> `Viming` (`6AYBwPs1M3wUeQzNBHCTL8`), com tema claro e escuro. As seções §5,
> §6, §7.2–§7.5, §8, §9, §10, §11, §12 e §14 foram emendadas; o restante da spec
> (problema, usuários, objetivos, non-goals, motor de desafio, i18n runtime,
> persistência e qualidade) permanece. Aprovação registrada em D54; o log
> completo está na Rodada 6 e na seção de aprovação do `docs/spec/Kickoff.md`.
>
> **Errata de layout de 2026-12-14 (confirmada pelo usuário):** botões com
> largura pelo texto e padding lateral de 12px; barra `Desafio:` com quebra de
> linha; editor com altura pelo conteúdo até 300px e rolagem interna; bordas
> colapsadas e apenas internas; cores nos cartões de resultado e divisória da
> coluna de resultados; cores do seletor de idioma; linha `Exercício: {título}`.
> Decisões D55–D62 e AC-36–AC-41; log na Errata 3 do `Kickoff.md`.
>
> **Ajustes finos de 2026-12-14:** texto da barra `Desafio:` alinhado à esquerda
> com o conteúdo do palco; 8px entre os cartões de resultado; segmentos de
> idioma sempre do mesmo tamanho e com borda interna de 1px. Decisões D63–D65 e
> log na Errata 4 do `Kickoff.md`.
>
> **Ajustes de viewport de 2026-12-14:** o app ocupa exatamente a largura e a
> altura do viewport; cada coluna rola internamente e a coluna de grupos não se
> estende além do monitor. Decisão D68 e AC-42; log na Errata 6 do `Kickoff.md`.
>
> **Emenda de entrega de 2026-12-15 (aprovada):** publicação e verificação
> passam a ser automáticas. A Vercel deixa de publicar por conta própria
> (`git.deploymentEnabled: false`); o único caminho para produção é uma tag
> `v*` que passou pelo gate do GitHub Actions. §4, §5, §8, §9, §10, §11, §12,
> §13 e §14 foram emendados; D11 e D29 ficam superadas por D69. Decisões
> D69–D78, AC-43–AC-52, aprovação em D79 e log na Rodada 7 do `Kickoff.md`.

## 1. Problema

Aprender os comandos do Vim por leitura produz reconhecimento, não fluência. Quem já usa o Vim no dia a dia continua preso a um subconjunto pequeno de motions e operadores porque não tem um lugar seguro, curto e repetível para praticar. Tutoriais pedem instalação, configuração e um arquivo real para editar — atrito demais para cinco minutos de treino.

O `viming` oferece prática curta no navegador, sem instalação e sem conta: o usuário recebe uma tarefa, resolve com teclas do Vim e vê o resultado na hora.

## 2. Usuários e casos de uso

- **Persona principal:** desenvolvedor que já usa Vim, mas não é fluente — conhece `hjkl`, talvez `dd`, e quer incorporar o restante ao reflexo.
- **Situação:** uma pausa de 5 a 15 minutos, no desktop, sem instalar nem configurar nada.
- **O que precisa alcançar:** treinar um conceito por vez, receber feedback imediato, repetir até acertar e, depois, treinar em modo aleatório.

## 3. Objetivos

- Exercitar **todos** os comandos do universo definido nesta spec, um conceito por nível.
- Dar feedback imediato e objetivo sobre acerto, erro e eficiência (teclas contra um par, tempo).
- Funcionar como site estático, sem backend, com estado apenas no cliente.
- Ser utilizável em inglês e pt-BR, com o mesmo conteúdo.
- Servir como projeto pessoal de longo prazo, sem prazo de entrega.

## 4. Non-goals

- Não é um editor de texto utilizável no dia a dia; não abre arquivos do usuário.
- Não substitui o Vim nem implementa Vimscript, plugins, LSP ou `~/.vimrc`.
- Não tem contas, login, ranking global ou multiplayer.
- Não tem backend, banco de dados ou API própria.
- Não tem versão mobile ou por toque nesta fase.
- Não é um serviço operado: a publicação é um site estático no Vercel (D69), sem backend, contas, SLA ou suporte.

## 5. Escopo

### Fase atual

- Aplicação web estática em Angular, publicada no Vercel, com trilha de desafios e modo aleatório.
- Desafios definidos em módulos `.js`, carregados pelo próprio site.
- Validação do estado final (buffer + cursor + seleção) para tarefas de edição, incluindo operações de linha.
- Interface e instruções bilíngues (inglês e pt-BR).
- Persistência local de baixa prioridade (idioma, último desafio, melhores resultados).

### Universo de comandos (fechado)

**A. Fundamentos** — `h j k l w W b B e E 0 ^ $ gg G ge gE`, contagens (`3w`, `5j`, `2dd`), `i I a A o O`, `x X r s S C D Y p P J`, `u`, `Ctrl-r`, `.`

**B. Operadores e text objects** — `d c y > < = g~ gu gU`; `iw aw iW aW i" a" i' a' i( a( i[ a[ i{ a{ ip ap it at`; `dd yy cc`; `ddp`, `yyp`; mover linha (`ddkP` / `ddjP`)

**C. Busca e salto** — `/ ? n N * # f F t T ; , % { } ( ) H M L`

**D. Visual e registradores** — `v V Ctrl-v`, `o`, operador sobre seleção; `"a`–`"z`, `"0`, `"_`, `"+`/`"*` (quando o navegador permitir); `p P` com registrador

**E. Macros e marks** — `q @ @@`; `m ' \``  (folds removidos — ver emenda de implementação)

**F. Ex** — `:s :%s :m :t :normal`  (`:g` removido — ver emenda de implementação)

**Fora do universo:** janelas, buffers múltiplos, terminal, plugins, LSP, completion e digraphs.

### Emenda de implementação (2026-11-13)

Registrada durante a construção, sem alterar os objetivos da spec:

- **Folds (`zf zo zc zR`) removidos.** São estado de visualização, não do buffer. A validação é por estado final (R20) e não consegue observar dobras; manter o comando exigiria um segundo mecanismo de validação. Motivou o corte.
- **`:g` removido.** O pipeline de comando global do Vim não está no motor; `:%s` cobre o caso de uso do currículo (substituição em todo o buffer).
- **`:s`, `:%s`, `:m`, `:t` e `:normal` implementados** sobre `Vim.defineEx`, porque o `codemirror-vim` só traz `:version`.
- **`it`/`at` mantidos.** O gancho de tag do `codemirror-vim` depende de uma árvore sintática; como o editor é agnóstico de linguagem, foi substituído por um scanner de tags próprio, sem dependência nova.
- **`u`/`Ctrl-r`** usam `historySeed` no estado inicial: a história do editor é montada para que o desafio continue validando apenas o estado final.
- **`.` é editorial**: a solução natural usa repetição, mas qualquer sequência que atinja o alvo é aceita.
- O catálogo fechado tem **114 comandos** e o conteúdo tem **124 desafios** (A 45, B 37, C 20, D 11, E 6, F 5).

### Emenda de design (2026-12-11)

O visual deixa de ser o layout genérico anterior e passa a ser o arquivo
**Figma `Viming`**, que cobre a tela inteira nas versões claro e escuro. O
design tem a palavra final: o que ele remove, sai; onde ele é silencioso, vale a
decisão registrada na Rodada 6 do `Kickoff.md`.

Entra:

- Grade de três colunas (320 / 640 / 320) sob topbar de 64px, com sidebar de
  grupos, palco do desafio e coluna "Resultados".
- Tema claro (padrão) e escuro, alternáveis no topbar e persistidos.
- Tipografia editorial: Source Serif 4 na interface e Fragment Mono no editor,
  self-hosted.
- Diálogo de estatísticas redesenhado: percentual + contagem, tentativas, média
  de teclas, tempo médio e progresso por grupo.
- Barra "Desafio: {instrução}", linha de status com `aria-live`, caixa do
  objetivo com rótulo `Objetivo (line X, col Y)` e prévia monoespaçada.

Sai (substituído pelo design):

- Marca e tagline do topbar; badges de comando e par; botão de dica; frase de
  ajuda do objetivo.
- Deltas contra o par, melhor resultado, tentativas e selo de concluído no
  painel de resultado.
- Contadores por grupo e marca de concluído na sidebar (o progresso por grupo
  passa a existir só no diálogo); a marca de concluído sobrevive por item.
- Cartão "Concluídos", destaques de "mais rápido" e "menos teclas" e mensagem de
  estado vazio no diálogo.
- Tema escuro fixo e as fontes Inter/JetBrains Mono.

### Emenda de entrega (2026-12-15)

Publicação e verificação deixam de ser locais. A Vercel não publica por conta
própria; o único caminho para produção é uma tag `v*` que passou pelo gate.

- `vercel.json` com `git.deploymentEnabled: false`: nenhum push cria deploy de
  preview ou de produção pela integração Git.
- `ci.yml` em `pull_request` e `push` em `main`, com dois jobs: `quality` (lint,
  `format:check`, tipos, testes com cobertura) e `e2e` (`needs: quality`,
  Chromium, Firefox e WebKit), informativo e **não** check obrigatório.
- `release.yml` em `push` de tags `v*`: o job `quality` valida `vX.Y.Z` contra o
  `package.json` **e** verifica que o commit da tag é ancestral de `main` antes
  de instalar dependências, roda `npm run ci` e só então executa
  `vercel pull --environment=production`, `vercel build --prod` e
  `vercel deploy --prebuilt --prod`; não tem job `e2e`.
- `npm run ci` é o comando único, o mesmo local e no CI.
- Cobertura: `coverageThresholds` de 80 para statements, branches, functions e
  lines no alvo `test` do `angular.json`.
- Segredos `VERCEL_TOKEN`, `VERCEL_ORG_ID` e `VERCEL_PROJECT_ID` apenas no
  GitHub; `.vercel/` fora do versionamento.
- `main` protegida com o job `quality` como required check; a tag anotada é
  criada em `main` depois do merge.
- O site publicado linka o código-fonte (AGPL §13).

### Later

- Suporte mobile, novos idiomas e gamificação além de teclas/tempo.

## 6. Requisitos funcionais

| ID | Requisito | Prioridade |
| --- | --- | --- |
| R1 | O site apresenta um desafio com texto inicial e objetivo explícito. | must |
| R2 | O usuário interage usando teclas do Vim; setas e mouse não movem o cursor na área de jogo. | must |
| R3 | O site valida o estado final e informa acerto ou erro imediatamente. | must |
| R4 | O site contabiliza teclas usadas, tempo e o par do desafio. | must |
| R5 | O usuário pode reiniciar o desafio atual sem recarregar a página. | must |
| R6 | O usuário pode escolher grupo/desafio e avançar ou voltar na trilha. | must |
| R7 | Existe um modo aleatório que sorteia desafios de todos os grupos. | must |
| R8 | A interface e as instruções existem em inglês e pt-BR, com troca em um clique. | must |
| R9 | Os desafios são definidos em módulos `.js`, sem banco de dados nem API. | must |
| R10 | Operações de linha são exercitadas: copiar, colar, mover para cima/baixo, apagar e duplicar. | must |
| R11 | Todos os comandos do universo A–F possuem ao menos um desafio que os exige. | must |
| R12 | Idioma, último desafio e melhores resultados são salvos no cliente; o app funciona com armazenamento bloqueado. | should |
| R13 | O usuário pode limpar os dados salvos localmente pela interface. | should |
| R14 | O currículo é organizado nos grupos A–F, com dificuldade crescente dentro de cada grupo. | must |
| R15 | Cada desafio declara o comando-alvo e o par de teclas usado na pontuação. | must |
| R16 | O resultado mostra teclas usadas, tempo e a comparação com o par. | must |
| R17 | Cada desafio declara `initial` e exatamente um entre `target` e `validate(snapshot)`. | must |
| R18 | Todo texto visível de desafio referencia uma chave de i18n existente nos dois idiomas. | must |
| R19 | A validação roda automaticamente a cada mudança de estado; não existe botão de verificação. | must |
| R20 | O desafio só é concluído em modo normal do Vim. | must |
| R21 | O cronômetro começa na primeira tecla e para na conclusão. | must |
| R22 | Sem preferência salva, o idioma inicial segue o navegador (pt* → pt-BR, senão inglês). | should |
| R23 | A interface implementa o arquivo Figma `Viming` como fonte da verdade de layout, paleta, tipografia e copy. | must |
| R24 | O app tem tema claro (padrão) e escuro, com alternador no topbar, escolha persistida e aplicação antes do primeiro paint. | must |
| R25 | O painel de resultado mostra apenas teclas, tempo e par; deltas, melhor, tentativas e selo não têm superfície. | must |
| R26 | O diálogo de estatísticas mostra percentual, `n de m desafios`, tentativas, média de teclas, tempo médio e progresso por grupo. | must |
| R27 | Acerto, aviso de modo e estado ocioso usam a linha de status acima do editor como região `aria-live`, com reforço verde na caixa do objetivo quando concluída. | must |
| R28 | A lista de desafios identifica o comando-alvo no chip, a dificuldade em cinco quadrados, o concluído por chip invertido e o atual por contorno, sem contadores por grupo. | must |
| R29 | O diálogo de estatísticas fecha por `Esc` e por um botão ✕ na faixa do topo, devolvendo o foco ao gatilho. | must |

**Supersessões desta emenda:** R16 passa a valer como R25 (a "comparação com o
par" deixa de ter superfície visível); a exigência de marca/tagline do layout
anterior não existe mais; R12 continua válido e ganha a chave `theme`.

## 7. Arquitetura e stack

| Camada | Escolha | Papel |
| --- | --- | --- |
| Framework | Angular 22 (standalone components + signals, zoneless) | Shell da aplicação, telas, i18n e persistência |
| Linguagem | TypeScript | Todo o código |
| Build/dev | Angular CLI (`ng serve`, `ng build`) | Servidor local e build estático |
| Editor | CodeMirror 6 + `@replit/codemirror-vim` 6.4.0 (MIT) | Buffer, cursor, seleção e keymap Vim |
| Motor de desafio | TypeScript puro, sem DOM | Registro de desafios, validação, pontuação |
| i18n | Dicionário runtime tipado + `LanguageService` com signal | Inglês e pt-BR sem recarregar |
| Testes | `ng test` (Vitest + jsdom) + Playwright (Chromium, Firefox, WebKit) | Unidade/integração e E2E |
| Lint/format | `@angular-eslint` 22.6 + Prettier | `ng lint` e estilo consistente |
| Persistência | `localStorage` versionado | Idioma, último desafio, tema e melhores resultados |

**Princípios**

- O motor de desafio não importa Angular nem CodeMirror: recebe um snapshot (`lines`, `cursor`, `selection`, `mode`) e devolve `pass | fail`.
- CodeMirror é envolvido por um componente/diretiva; nenhuma regra de negócio vive nele.
- Eventos do CodeMirror atualizam signals explicitamente (zoneless), evitando depender de `zone.js`.
- O build é estático e local: `ng build` gera arquivos que podem ser servidos por qualquer servidor estático.

### 7.1 Esquema do desafio

```js
// src/app/challenges/group-a/a-01.js
export const challenge = {
  id: 'a-01-move-word',          // único, estável
  group: 'A',                     // A–F
  order: 10,                      // ordem dentro do grupo
  difficulty: 1,                  // 1–5
  titleKey: 'challenge.a01.title',
  taskKey: 'challenge.a01.task',
  hintKey: 'challenge.a01.hint',  // opcional
  initial: {
    text: '...',
    cursor: { line: 0, ch: 0 },
    selection: null,              // opcional
  },
  target: {                       // OU validate(snapshot)
    text: '...',
    cursor: { line: 0, ch: 4 },
    selection: null,
  },
  validate: (snapshot) => true,   // opcional, puro e determinístico
  targetCommand: 'w',             // comando do universo
  par: { keystrokes: 2, seconds: 8 },
};
```

- `snapshot` = `{ lines: string[], cursor: { line, ch }, selection: { anchor, head } | null, mode: string }`.
- Exatamente um entre `target` e `validate`; `validate` não pode ter efeitos colaterais.
- `targetCommand` precisa pertencer ao universo A–F; `par.keystrokes` e `par.seconds` são maiores que zero.
- Módulos de desafio são neutros de idioma: nenhum texto visível embutido.
- A validação roda a cada mudança de estado, mas o desafio só é concluído em normal mode. Desafios de seleção terminam com um operador que consome a seleção ou com `Esc`; `selection` no alvo serve para diagnóstico, não para concluir em visual mode.

### 7.2 i18n

- `src/app/i18n/en.ts` e `src/app/i18n/pt-BR.ts` implementam o mesmo tipo `Dictionary`.
- `LanguageService` expõe um signal de idioma e `t(key)`; a escolha é persistida em `settings`.
- Sem preferência salva, o idioma inicial vem de `navigator.language`: locale `pt*` abre em pt-BR, qualquer outro abre em inglês.
- Teste de paridade falha se uma chave existir em um idioma e faltar no outro.
- Nenhum uso de i18n build-time do Angular, porque ele exige um build por locale e recarga.
- A copy do redesign é adotada literalmente em pt-BR: `Grupo {letra}`,
  `Exercício: {título}`, `Desafio: {instrução}`, `Objetivo (line X, col Y)`,
  `Edite a entrada abaixo para completar o desafio`, `Objetivo atingido. Desafio
  concluído.`, `Teclas:`, `Tempo:`, `Par:`, `Resultados`, `n de m desafios`,
  `Tentativas`, `Média de teclas`, `Tempo médio`, `Progresso por grupo`,
  `Buffer`. O inglês espelha cada chave (`Exercise: {title}`, `Challenge:
  {instruction}`, etc.).
- Chaves que perdem superfície saem do dicionário: `app.title`, `app.tagline`,
  `header.statsOpen`, `task.title`, `task.command`, `task.par`, `task.parValue`,
  `task.goalHint`, `task.noGoal`, `task.hint`, `task.showHint`, `task.hideHint`,
  `editor.label`, `editor.help`, `result.idle`, `result.pass`,
  `result.keystrokesDelta`, `result.timeDelta`, `result.best`, `result.bestValue`,
  `result.attempts`, `stats.eyebrow`, `stats.completed`, `stats.fastest`,
  `stats.fewestKeys`, `stats.empty`, `nav.progress`, `common.difficulty` e
  `hint.generic`. O teste de paridade vale para o conjunto final.
- **Errata (2026-12-11):** ganham superfície e **permanecem** `task.reachGoal`
  (instrução da barra), `task.goalDone` (status concluído), `task.goal` (rótulo
  reserva quando o desafio não tem alvo textual), `common.group` (título
  `Grupo {letra}`) e `common.challenge` (`aria-label` da navegação). Novas
  chaves: `task.bar` (`Desafio: {instruction}`), `task.exercise`
  (`Exercício: {title}`; `Exercise: {title}` em inglês), `task.goalLabel`
  (`Objetivo (line {line}, col {col})`, espelhada no inglês),
  `editor.statusIdle`, `editor.buffer` (`Buffer`), `header.theme` e
  `nav.completed` (rótulo do item concluído). O dois-pontos dos cartões de
  resultado é renderizado no template.
- **Errata de layout (2026-12-14):** `task.exercise` é a chave da linha logo
  abaixo de `Grupo {letra}`; o título do desafio continua visível dentro dela.

### 7.3 Persistência

- `viming:v1:settings` → `{ lang: 'en' | 'pt-BR', lastChallengeId: string | null, theme: 'light' | 'dark' }`
- `theme` ausente ou inválido significa `light` (o padrão do design).
- O script inline do `index.html` lê a mesma chave e aplica `data-theme` antes do
  primeiro paint; falha de leitura cai em `light`.
- `viming:v1:results` → `{ [challengeId]: { bestKeystrokes, bestSeconds, attempts } }`
- Reset pela interface remove as duas chaves.
- JSON inválido, versão desconhecida ou `localStorage` bloqueado → operar em memória, sem quebrar a sessão.

### 7.4 Telas

Página única, sem router. Referência de desenho: 1280×832 (topbar 64 + três
colunas de 768). O app ocupa exatamente a largura e a altura do viewport
(`100dvh`, sem scroll horizontal nem vertical no documento): a topbar fica fixa
em 64px e as três colunas preenchem o restante. Cada coluna (grupos, palco e
resultados) rola internamente quando o conteúdo excede a altura disponível — a
coluna de grupos **nunca se estende além da altura do monitor** (D68). Abaixo
de 1024, o layout empilhado rola como um todo dentro do viewport.

**Topbar** — 64px, fundo `--topbar`, sem marca. Cluster alinhado à direita, 8px
entre controles, 16px de padding lateral. **Todos os botões de ação têm altura
fixa do Figma e largura responsiva ao texto, com padding lateral padrão de
12px** (D55):

1. **Estatísticas** (24px de altura, `--control`) — abre o diálogo.
2. **Limpar dados** (24px de altura, `--surface-action`) — reset com toast.
3. **PT-BR | EN** (dois segmentos de 24px de altura e **sempre do mesmo
   tamanho**; selecionado = `--selected-bg` + texto `--text` + borda interna de
   1px `--border`; não selecionado = `--control`, sem borda) — troca de idioma.
   No claro o selecionado é `#AFAFAF` com borda preta; no escuro é `#000` e o
   não selecionado `#333`. A borda é desenhada por dentro (sem alterar a caixa)
   e os dois segmentos usam colunas iguais, então o selecionado não fica maior
   nem menor que o outro (D65).
4. **Tema** (24×24, `--control`) — alterna claro/escuro; ícone sol/lua.

**Sidebar** — 320px, `--bg`, divisória interna à direita de 1px, padding 32
(com o padding direito reservado ao gutter da barra de rolagem para manter os
256px de conteúdo): rola verticalmente dentro da própria coluna (D68).

- Botão **Desafio aleatório** com 48px de altura, largura pelo texto e padding
  lateral de 12px (`--surface-random`), ícone de 16px + rótulo 16px.
- Título **Grupos** (24px), 32px abaixo do botão.
- Seis cartões de grupo 256×86, 16px entre eles: tile de 64px (`--letter`, letra
  de 48px) + painel de 192px (`--surface`) com nome de 12px e descrição de 10px.
  Todas as bordas são colapsadas e internas (D58): o painel não tem contorno
  externo, apenas a divisória interna entre tile e painel. O grupo ativo recebe
  contorno interno de 2px no tile.
- O grupo ativo expande a lista de desafios: itens 256×24 com passo de 28px (4px
  de intervalo), chip de 64px (`--chip`, `targetCommand` em 12px) + painel de
  192px com o título e cinco quadrados de 4×4 (`--dot`) alinhados à direita.
  Painel sem contorno externo; divisória interna só entre chip e painel.
  Concluído = chip invertido; atual = contorno interno de 2px + `aria-current`.
  A lista tem no máximo 220px e rolagem própria; o grupo ativo não encolhe os
  demais.

**Palco** — 640px, padding 48, coluna de conteúdo 544:

1. Título **`Grupo {letra}`** (48px) e linha logo abaixo com
   **`Exercício: {título do desafio}`** (24px Light), mantendo o título do
   desafio (D61); 21px acima da barra.
2. Barra **`Desafio: {instrução}`** — 544px de largura, altura mínima de 37px,
   `--bar`, texto de 16px Light **alinhado à esquerda com o mesmo x do conteúdo
   do palco** (sem padding horizontal); **o texto quebra em linhas** e a barra
   cresce verticalmente, sem `ellipsis`, `nowrap` ou corte (D56/D63).
3. **Caixa do objetivo** — 544×64, `--goal`, rótulo de 10px
   `Objetivo (line X, col Y)` e interior de 512×32 (`--goal-inner`) com a prévia
   monoespaçada de 12px e o caret piscando no cursor-alvo.
4. **Navegação** — três botões com 32px de altura (`--control`), largura pelo
   texto e padding lateral de 12px, distribuídos com `space-between` na largura
   de 544; texto visível = atalho, ação em `aria-label`/`title`,
   `aria-keyshortcuts` preservado.
5. **Linha de status** — 16px, `aria-live="polite"`: ocioso
   ("Edite a entrada abaixo para completar o desafio"), concluído ou aviso de
   modo.
6. **Editor** — largura 544px, `--control`, borda de 2px (moldura do Figma,
   mantida por ser estrutura do editor), rótulo "Buffer" em mono 12px. A altura
   é a do conteúdo: legenda (18px) + bordas (4px) + linhas do exercício +
   padding; cresce conforme o exercício até o máximo de 300px e, acima disso,
   rola internamente (D57). CodeMirror ocupa o restante.

**Coluna de resultados** — 320px, padding 48, separada da coluna central por
uma divisória interna de 1px (`--border`) (D59):

- Título **Resultados** (24px).
- Três cartões de 224×54, **coloridos** em `--result-1`, `--result-2` e
  `--result-3` na ordem **Teclas**, **Tempo**, **Par**, em 16px, rótulo e valor
  na mesma linha (valor com `tabular-nums`). Sem contorno externo, com **8px
  entre cartões** e sem divisórias entre eles (D58/D64); a divisória é a da
  coluna de resultados.

**Diálogo de estatísticas** — 720px de largura, altura pelo conteúdo, centrado,
fundo desfocado (`backdrop-filter`), sem borda externa (D58):

- Faixa de 48px (`--dialog-head`) com **✕** de 24px alinhado à direita.
- Corpo (`--dialog`), padding 16 horizontal: título de 36px; linha com
  percentual (24px) e `n de m desafios` (12px); barra de 688×8.
- Três cartões de 128×48 (`--dialog-card`, gap 32): **Tentativas**,
  **Média de teclas**, **Tempo médio** — rótulo de 12px e valor de 16px Black.
- **Progresso por grupo** (24px) e seis linhas de 688×24 (passo 28): tile de
  24×24 com a letra, nome de 12px, `n/total` de 12px, barra de 192×8 e
  percentual de 12px.

O editor mantém o foco ao trocar de desafio, idioma, tema ou grupo.

### 7.5 Sistema visual (Figma)

Tokens semânticos por tema. Nenhuma cor fora desta tabela entra na interface
(exceto `transparent`) e `color-scheme` acompanha o tema.

| Papel | Token | Claro | Escuro |
| --- | --- | --- | --- |
| Fundo da página e colunas | `--bg` | `#f5f5f5` | `#434343` |
| Topbar | `--topbar` | `#585858` | `#111111` |
| Superfície (cartão de grupo, painel de item) | `--surface` | `#efefef` | `#2f2f2f` |
| Ação secundária ("Limpar dados") | `--surface-action` | `#ebebeb` | `#404040` |
| Botão aleatório | `--surface-random` | `#e8e8e8` | `#4d4d4d` |
| Controle (nav, editor, segmentos, tema) | `--control` | `#d9d9d9` | `#333333` |
| Tile da letra do grupo | `--letter` | `#a6a6a6` | `#242424` |
| Chip do desafio | `--chip` | `#cecece` | `#383838` |
| Caixa do objetivo | `--goal` | `#dadada` | `#323232` |
| Interior do objetivo | `--goal-inner` | `#f8f8f8` | `#5c5c5c` |
| Barra "Desafio:" | `--bar` | `#ffffff` | `transparent` |
| Resultado 1 / sucesso | `--result-1` | `#b1c8b2` | `#416143` |
| Resultado 2 | `--result-2` | `#b1c8c8` | `#537676` |
| Resultado 3 | `--result-3` | `#b6b1c8` | `#463f5e` |
| Corpo do diálogo | `--dialog` | `#f5f5f5` | `#434343` |
| Faixa do diálogo | `--dialog-head` | `#4c4c4c` | `#000000` |
| Cartão do diálogo | `--dialog-card` | `#bebebe` | `#2b2b2b` |
| Borda | `--border` | `#000000` | `#ffffff` |
| Texto | `--text` | `#000000` | `#ffffff` |
| Ponto de dificuldade | `--dot` | `#d9d9d9` | `#838383` |
| Trilha de progresso | `--track` | `#d9d9d9` | `#626262` |
| Progresso preenchido | `--accent` | `#89a3c9` | `#3e67a4` |
| Foco | `--focus` | `#3e67a4` | `#89a3c9` |
| Hover neutro | `--hover` | `#e0e0e0` | `#4a4a4a` |
| Idioma selecionado (fundo) | `--selected-bg` | `#afafaf` | `#000000` |
| Texto sobre a faixa do diálogo | `--on-head` | `#ffffff` | `#ffffff` |

O segmento de idioma selecionado usa `--selected-bg` no fundo, `--text` no
texto e `--border` em uma borda interna de 1px (inset, sem alterar a caixa); o
não selecionado usa `--control` e não tem borda. Os dois segmentos têm sempre o
mesmo tamanho (colunas iguais) (D60/D65). `--selected-fg` deixa de existir. No
tema escuro a barra `Desafio:` é transparente (`--bar: transparent`, D67).

Tipografia — sem fallback de sistema quando o woff2 carrega; fallbacks apenas
para falha de carregamento.

| Uso | Família | Peso | Tamanho | Tracking |
| --- | --- | --- | --- | --- |
| Título do grupo (palco) | Source Serif 4 | 400 | 48px | .08em |
| Título de seção (Grupos, Resultados) | Source Serif 4 | 400 | 24px | .08em |
| Título do diálogo | Source Serif 4 | 400 | 36px | 0 |
| Linha `Exercício: {título}`, barra, status | Source Serif 4 | 300 | 24 / 16px | .08em |
| Cartões e controles de 16px | Source Serif 4 | 300–400 | 16px | .08em |
| Nome de grupo e de item | Source Serif 4 | 400 | 12px | .08em |
| Descrição de grupo | Source Serif 4 | 300 | 10px | .08em |
| Rótulos de 12px (topbar, diálogo, nav) | Source Serif 4 | 400 | 12px | 0–.08em |
| Valores do diálogo | Source Serif 4 | 900 | 16px | 0 |
| Editor, prévia do objetivo, "Buffer" | Fragment Mono | 400 | 12px | 0 |

Métricas fixas: viewport inteiro (`100dvh`, sem scroll no documento); topbar 64;
colunas 320 / 640 / 320 que rolam internamente (D68); padding 32 (sidebar) e 48
(palco e resultados); botões de ação com altura fixa e largura pelo texto +
12px de padding lateral (topbar 24, aleatório 48, navegação 32, tema/✕ 24), com
os dois segmentos de idioma sempre de largura igual; cartão de grupo 256×86
(tile 64); item 256×24 (passo 28, lista até 220); barra 544 × mín. 37 com
quebra de linha e texto alinhado ao x do conteúdo; objetivo 544×64 (interior
512×32); navegação com 32 de altura; editor 544 de largura × altura do conteúdo
até 300 (legenda 18 + borda 2px, rolagem interna acima de 278px de buffer);
cartão de resultado 224×54 com 8px entre cartões; diálogo 720 com faixa de 48,
cartão 128×48 (gap 32), barra 688×8 e linha de grupo 688×24 (passo 28). Raios:
0 em todos os retângulos do desenho. Bordas são colapsadas e apenas internas
(D58); a moldura de 2px do editor é a única borda externa preservada do Figma.

Estados que o arquivo não desenha e que seguem D50 do `Kickoff.md`: foco
(`2px solid var(--focus)`), hover (`var(--hover)`), desabilitado
(`opacity: .45`), grupo ativo (contorno interno de 2px), concluído (chip
invertido + `aria-label`), atual (`aria-current` + contorno interno de 2px),
idioma selecionado (`var(--selected-bg)` + texto `var(--text)` + borda interna
de 1px `var(--border)`; não selecionado `var(--control)` sem borda), toast e
aviso de armazenamento (faixa neutra, sem verde/âmbar).

Ícones: dois SVGs inline de 16px (embaralhar, sol/lua) com `stroke:
currentColor`; nenhum pacote de ícones novo.

## 8. Requisitos não funcionais

- **Plataforma:** navegador desktop atual (Chrome, Firefox, Safari, Edge); teclado físico; desktop-first, referência **1280×832**, mínimo **1024×700**.
- **Layout responsivo:** três colunas a partir de 1280; entre 1024 e 1279, sidebar de 320 + palco fluido com os três cartões de resultado em faixa sob o editor; abaixo de 1024, colunas empilhadas. Nenhuma faixa pode cortar grupo, esconder a navegação ou o editor.
- **Tipografia:** Source Serif 4 (300/400/900) e Fragment Mono (400) self-hosted em woff2 (`latin` + `latin-ext`), `font-display: swap`, sem requisição de terceiros em runtime.
- **Tema:** claro por padrão; `dark` aplicado por `data-theme` em `<html>`, `color-scheme` correspondente e sem flash de tema no carregamento. Não segue `prefers-color-scheme`.
- **Contraste:** todos os pares texto/fundo dos dois temas atendem AA; os textos de 10px existem só como descrição secundária e mantêm contraste de texto normal.
- **Movimento:** a única animação é o caret do objetivo; `prefers-reduced-motion` a desliga e o caret fica estático e visível.
- **Navegadores testados:** Chromium, Firefox e WebKit no Playwright; Edge é coberto pelo motor do Chromium.
- **Rede:** após o carregamento inicial, o uso não depende de rede.
- **Privacidade:** nenhum dado sai do navegador; sem backend, sem analytics, sem cookies de terceiros.
- **Desempenho:** troca de desafio e validação percebidas como instantâneas (< 100 ms).
- **Acessibilidade:** foco visível, contraste AA, feedback por `aria-live`, respeito a `prefers-reduced-motion` e navegação por teclado sem armadilhas.
- **Qualidade:** TypeScript `strict`, `ng lint` sem erros, cobertura tripla (feliz, borda, falha) e mínimo de 80% de statements, branches, functions e lines no código alterado, conforme `.ai-instructions/core/written-tests.md`.
- **Verificação:** `npm run ci` é o comando único que roda lint, `format:check`, tipos, testes com cobertura e build; ele roda localmente e no CI. E2E em Chromium, Firefox e WebKit. Nada entra em `main` sem o gate verde.

## 9. Critérios de aceitação

- [ ] AC-1: `ng build` produz um site estático que roda sem backend; com a rede desligada após o carregamento, a sessão de treino continua funcionando.
- [ ] AC-2: nenhuma requisição de rede envia dados do usuário em nenhum fluxo; o armazenamento é exclusivamente local.
- [ ] AC-3: o app funciona quando `localStorage` está bloqueado ou indisponível, sem quebrar a sessão.
- [ ] AC-4: limpar os dados locais pela interface remove idioma, último desafio e melhores resultados, e a UI volta ao estado inicial.
- [ ] AC-5: toda a interface e todas as instruções de desafio aparecem em inglês e em pt-BR, e o alternador troca o idioma sem perder o desafio atual.
- [ ] AC-6: os desafios são carregados de módulos `.js` do projeto; não existe `fetch` de JSON de desafios nem endpoint de conteúdo.
- [ ] AC-7: setas, Page Up/Down e clique do mouse não movem o cursor na área de jogo.
- [ ] AC-8: cada desafio tem teste de caminho feliz, de borda e de falha, com o validador coberto por testes determinísticos.
- [ ] AC-9: existe ao menos um desafio para cada comando do universo A–F, verificado por um teste que compara a lista de comandos com o conjunto de desafios.
- [ ] AC-10: o modo aleatório sorteia apenas desafios válidos e nunca repete o mesmo desafio em sequência imediata.
- [ ] AC-11: ao concluir um desafio, a tela mostra teclas usadas e tempo; o par aparece como valor de referência, sem delta (ver AC-28).
- [ ] AC-12: a interface continua funcional com o foco no editor após trocar de desafio, idioma ou grupo.
- [ ] AC-13: um teste de integridade rejeita desafio sem `initial`, com `target` e `validate` simultâneos, com `targetCommand` fora do universo ou com `par` inválido.
- [ ] AC-14: um teste de paridade falha se qualquer chave usada por desafio ou interface existir em apenas um dos idiomas.
- [ ] AC-15: com `localStorage` contendo JSON inválido ou versão desconhecida, o app inicia limpo e não lança erro.
- [ ] AC-16: `ng lint` e `npx tsc --noEmit` passam sem erros no código entregue.
- [ ] AC-17: o fluxo crítico (carregar → escolher desafio → acertar com teclas → ver resultado) passa no Playwright em Chromium, Firefox e WebKit.
- [ ] AC-18: ao carregar e ao trocar de desafio, o foco está no editor; o resultado é anunciado por `aria-live` e o foco é sempre visível.
- [ ] AC-19: nenhuma tela depende de movimento; com `prefers-reduced-motion`, não há animação não essencial.
- [ ] AC-20: ao atingir o alvo, o resultado aparece sem clique, botão ou tecla de confirmação.
- [ ] AC-21: um alvo atingido durante insert, replace ou visual mode não conclui o desafio; a conclusão só ocorre em normal mode.
- [ ] AC-22: o cronômetro não avança antes da primeira tecla e para no instante da conclusão.
- [ ] AC-23: sem preferência salva, um navegador com locale `pt-BR` abre em pt-BR e qualquer outro abre em inglês; uma preferência salva vence o padrão.
- [ ] AC-24: em 1280×832, o topbar mede 64px e as colunas medem 320/640/320; o palco usa 544px úteis, o editor tem 544px de largura com borda de 2px e altura pelo conteúdo até 300px, os cartões de resultado 224×54 e o diálogo 720px de largura com faixa de 48px.
- [ ] AC-25: cada papel de cor do §7.5 resolve para o token claro e para o token escuro correspondentes, e nenhuma cor fora da tabela aparece na interface (exceto `transparent`); `--selected-fg` não existe mais.
- [ ] AC-26: a primeira visita abre em tema claro; o alternador troca sem recarregar, grava `theme` em `viming:v1:settings`, sobrevive ao reload e não consulta `prefers-color-scheme`.
- [ ] AC-27: o topbar não mostra marca nem tagline e contém apenas Estatísticas, Limpar dados, PT-BR|EN e o alternador de tema, nessa ordem.
- [ ] AC-28: o painel de resultado mostra exatamente três cartões — Teclas, Tempo e Par — nas cores `--result-1`, `--result-2` e `--result-3`, com 8px entre eles e sem delta, melhor resultado, tentativas ou selo de concluído.
- [ ] AC-29: a sidebar não mostra contadores por grupo; o grupo ativo expande itens de 256×24 com chip do comando, cinco quadrados de dificuldade, concluído por chip invertido e atual com `aria-current`; painéis de grupo e item têm apenas a divisória interna entre tile/chip e painel, sem contorno externo.
- [ ] AC-30: o diálogo de estatísticas mostra percentual, `n de m desafios`, Tentativas, Média de teclas, Tempo médio e Progresso por grupo; não mostra cartão de concluídos, destaques nem mensagem de estado vazio.
- [ ] AC-31: o diálogo fecha por `Esc` e pelo ✕ da faixa, com foco inicial no ✕, devolução ao gatilho, clique no fundo inerte e atalhos Alt inertes enquanto aberto.
- [ ] AC-32: a linha de status é `aria-live` e alterna entre ocioso, concluído e aviso de modo; a caixa do objetivo usa o verde de sucesso quando concluída e o aviso de modo não depende de cor.
- [ ] AC-33: nenhuma requisição de rede é feita para fontes; Source Serif 4 e Fragment Mono são servidas de `public/fonts`.
- [ ] AC-34: em 1024×700 os três cartões de resultado aparecem em faixa sob o editor, sem corte de grupos (alcançáveis pela rolagem interna da coluna) e com a navegação visível; abaixo de 1024 as colunas empilham.
- [ ] AC-35: as chaves i18n removidas nesta emenda não existem em nenhum dos dois dicionários e o teste de paridade continua passando.
- [ ] AC-36: todos os botões de ação (topbar, aleatório, navegação) têm a altura do Figma, largura responsiva ao texto com padding lateral de 12px e nenhum texto vaza do botão em pt-BR ou inglês.
- [ ] AC-37: a barra `Desafio:` tem o texto alinhado à esquerda com o mesmo x do conteúdo do palco, quebra o texto em linhas e cresce verticalmente em vez de cortar ou usar `ellipsis`; nenhum conteúdo da barra fica oculto em qualquer largura suportada.
- [ ] AC-38: o editor cresce com as linhas do exercício (legenda + padding + conteúdo), fica abaixo de 300px em exercícios curtos, tem teto de 300px e rola internamente acima disso.
- [ ] AC-39: as bordas são colapsadas e apenas internas (D58): colunas e resultados usam divisórias internas, os cartões de resultado não têm contorno externo nem divisórias entre si e respeitam 8px de intervalo (D64), e a coluna de resultados tem divisória que a separa da coluna central; o diálogo não tem borda externa; a moldura de 2px do editor é preservada.
- [ ] AC-40: no seletor de idioma, no claro o selecionado tem fundo `#AFAFAF`, texto `--text` e borda preta interna de 1px, e o não selecionado tem fundo `#D9D9D9` sem borda; no escuro o selecionado tem fundo `#000`, o não selecionado `#333` e a borda/texto seguem `--border`/`--text`; os dois segmentos têm sempre a mesma largura e altura, sem que a borda altere a caixa (D65).
- [ ] AC-41: a linha logo abaixo de `Grupo {letra}` mostra `Exercício: {título do desafio}` em pt-BR e `Exercise: {title}` em inglês, com a chave `task.exercise` presente nos dois dicionários.
- [ ] AC-42: em 1280×832 e 1024×700 o documento não excede a largura nem a altura do viewport, a coluna de grupos termina dentro da altura da tela e rola internamente até o último grupo ficar visível; abaixo de 1024 o layout empilhado rola dentro do viewport, sem scroll no documento.
- [ ] AC-43: `vercel.json` declara `git.deploymentEnabled: false`; um push em qualquer branch, inclusive `main`, não cria deploy na Vercel.
- [ ] AC-44: o check obrigatório em `main` é o job `quality`; um PR com lint, formatação, tipo, teste ou build quebrado não pode ser mergeado.
- [ ] AC-45: o job `e2e` roda no CI em `pull_request` e `push` em `main` com Chromium, Firefox e WebKit, tem `needs: quality` e não é um check obrigatório; a caminhada completa dos desafios, incluindo os de prompt do vim (`:`, `/`, `?`), roda como teste normal no `e2e`, não anotado como falha esperada (sem `test.fail`, D83).
- [ ] AC-46: o `release.yml` dispara apenas em tag `v*`; push em branch não publica.
- [ ] AC-47: com a tag diferente da versão do `package.json`, o release falha antes de qualquer chamada à Vercel.
- [ ] AC-48: a produção é publicada por `vercel deploy --prebuilt --prod` dentro do job do release, depois de `npm run ci`; a Vercel não constrói a partir do Git.
- [ ] AC-49: o gate falha quando statements, branches, functions ou lines ficam abaixo de 80.
- [ ] AC-50: nenhum segredo da Vercel existe em arquivo versionado; `.vercel/` está no `.gitignore`.
- [ ] AC-51: o site publicado tem link visível para `https://github.com/georgejrdev/viming`.
- [ ] AC-52: `npm run ci` roda o mesmo conjunto do CI e é o comando citado em `docs/human_guide/en/README.md` e no par `pt-BR`.
- [ ] AC-53: `release.yml` não tem job `e2e` e o `deploy` depende apenas de `quality`, de modo que uma falha instável de desafio de prompt não bloqueia um release.
- [ ] AC-54: o `release.yml` falha antes de qualquer chamada à Vercel quando o commit da tag não é ancestral de `main`; o checkout do job `quality` usa `fetch-depth: 0` e o gate roda `git merge-base --is-ancestor`.

## 10. Restrições

- Site estático, sem backend, sem banco e sem autenticação.
- Dados dos desafios em módulos `.js` comuns, lidos em tempo real.
- Publicação: site estático no Vercel, acionado apenas por tag `v*` a partir do GitHub Actions; a integração Git da Vercel fica desligada (D69).
- CI: GitHub Actions é o único gate; a Vercel não constrói a partir do Git. `main` protegida pelo job de CI (D69/D80), com o check obrigatório `quality`.
- Angular 22 exige Node `^22.22.3 || ^24.15.0 || >=26`.
- Gerenciador de pacotes: npm.
- Licença: AGPL-3.0. O site publicado oferece o código-fonte aos usuários da rede (D77, AC-51).
- Duas línguas: inglês e pt-BR.
- Tipografia em fontes OFL self-hosted (Source Serif 4 e Fragment Mono); nenhuma requisição a CDN de fontes em runtime.
- O tema padrão é o claro; o escuro é escolha do usuário, não do sistema operacional.
- O arquivo Figma é a referência de desenho; divergências de pixel declaradas na Rodada 6 do `Kickoff.md` são intencionais.
- Sem prazo definido; o escopo é fatiado por grupo de comandos.
- O repositório exige commits convencionais, branches por tipo e testes com cobertura tripla.

## 11. Decisões

| # | Decisão | Rationale |
| --- | --- | --- |
| D1 | Treinador de comandos Vim entregue como site estático | Menor produto que entrega valor sozinho; escolha do usuário |
| D2 | Sem backend; conteúdo em módulos `.js` | Elimina infraestrutura, banco e autenticação |
| D4 | Site bilíngue (inglês e pt-BR) | Alcança os dois públicos e segue a política do repo |
| D7 | Público: quem já usa Vim e quer fluência | Permite medir eficiência em vez de ensinar o básico |
| D8 | Mecânica: tarefa de edição validada pelo estado final | Aceita qualquer solução correta; validador puro e testável |
| D9 | Projeto pessoal, sem enquadramento de MVP; todos os comandos do universo são exercitados | Escolha explícita do usuário |
| D10 | Trilha + modo aleatório | Trilha ensina a ordem; aleatório treina reconhecimento |
| D11 | Execução apenas local, sem deploy — **superseded by D69** | Escolha explícita; reduz infraestrutura |
| D12 | Persistência no cliente permitida (idioma, último desafio, melhores resultados) | Custo baixo, retoma a sessão; supersede a decisão anterior de não persistir |
| D14 | Universo A–F fechado, com exclusões declaradas | "Tudo" delimitado ao que faz sentido em um buffer no navegador |
| D15 | Currículo pelos grupos A–F | Ensina a gramática do Vim e permite teste de completude |
| D16 | CodeMirror 6 + `@replit/codemirror-vim` 6.4.0 como motor de edição | Semântica real de Vim sem escrever um editor; nosso código fica testável |
| D17 | Validação por estado final + teclas/tempo contra o par | Aceita soluções alternativas e mede eficiência |
| D18 | Angular 22 (standalone + signals) + Vitest/jsdom + Playwright | Escolha do usuário; runner padrão do Angular 22 |
| D19 | Desktop-first, mínimo 1024×700, teclado físico | A mecânica é inteiramente por teclado |
| D20 | Validação só por resultado; `targetCommand` é metadado | Evita um segundo motor de parsing e aceita soluções alternativas |
| D21 | i18n runtime com dicionário tipado, sem build por locale | AC-5 exige troca sem recarregar |
| D22 | Desafio declarativo com `validate(snapshot)` puro opcional | Legível no caso comum, flexível para seleção e linha |
| D23 | Página única, sem router; editor sempre montado | Preserva foco e estado; não há link compartilhável |
| D24 | Persistência versionada com reset e descarte seguro | Dado antigo não pode quebrar a UI |
| D25 | Textos de desafio em chaves de i18n | Evita texto órfão e mantém o dado neutro |
| D26 | Cobertura: ≥1 por comando, ≥2 para `d c y` e motions centrais, ≥1 por operação de linha | Torna "tudo exercitado" verificável |
| D27 | Vitest/jsdom para motor e componentes; Playwright (Chromium, Firefox, WebKit) para o fluxo real | O que é puro testa rápido; o que depende do navegador é provado nele |
| D28 | `@angular-eslint` 22.6 + Prettier; TypeScript `strict` | `ng lint` funcional e estilo consistente |
| D29 | Sem CI nesta fase; verificação local substitui o gate — **superseded by D69** | Escolha explícita; conflito com a convenção de CI do repo registrado |
| D30 | Acessibilidade mínima obrigatória | O app é 100% teclado; falha de foco inviabiliza o uso |
| D31 | Licença AGPL-3.0; link de fonte se houver publicação | Escolha explícita; dever de rede só surge com publicação |
| D32 | Fluxo de branches e commits do repo | Convenção já escrita em `.ai-instructions/` |
| D33 | Documentação pública bilíngue no mesmo commit | Política obrigatória do repo |
| D34 | Validação automática a cada mudança de estado, sem botão de verificação | Feedback instantâneo é a mecânica do treinador |
| D35 | Sucesso só em normal mode | Evita concluir no meio da digitação; reforça `Esc` |
| D36 | Cronômetro começa na primeira tecla | Mede execução, não leitura |
| D37 | Idioma inicial do navegador, fallback inglês; preferência salva vence | Respeita o usuário sem configuração |
| D38 | Spec aprovado pelo usuário em 2026-11-12 | Confirmação explícita |
| D5 | `SPEC.md` e `Kickoff.md` em pt-BR | Instrução explícita do usuário; o espelho bilíngue vale para a documentação pública |
| D6 | Profundidade de 3–5 rodadas, sem prazo | Fecha os one-way doors sem inventar urgência |
| D39 | O arquivo Figma é a fonte da verdade da interface; o design vence o layout anterior, inclusive nas remoções | Instrução explícita do usuário: "o design é quem manda e tem a palavra final" |
| D40 | Título grande = `Grupo {letra}` literal, subtítulo = título do desafio, barra = instrução (`taskKey`) | Único mapeamento que não duplica copy e preserva a hierarquia do frame |
| D41 | Dica, badges de comando/par e ajuda do objetivo saem da UI; dados continuam no modelo | O frame não os tem; `par` segue no cartão e `targetCommand` nos testes |
| D42 | Resultados com três cartões e sem deltas, melhor ou tentativas | O frame mostra exatamente Teclas, Tempo e Par |
| D43 | Acerto/erro pela linha de status `aria-live` + verde na caixa do objetivo; aviso de modo só por texto | Feedback no caminho do olhar sem inventar cor e sem depender de cor |
| D44 | Chip da lista = `targetCommand`; concluído invertido; atual com contorno e `aria-current`; sem contadores por grupo | O frame reserva 64×24 para um glifo e cinco quadrados; a trilha precisa de leitura de progresso |
| D45 | 3 colunas ≥1280, 2 entre 1024 e 1279 (resultados em faixa sob o editor), 1 abaixo de 1024 | Preserva o desenho em 1280 sem abandonar a promessa de 1024×700 |
| D46 | Fontes OFL self-hosted em woff2 | Fidelidade tipográfica com rede zero (AC-1/AC-33) |
| D47 | Claro por padrão, persistido em `settings.theme`, aplicado antes do paint; não segue o SO | O frame declara o claro como padrão; evita flash e mudança inesperada de tema |
| D48 | Diálogo fecha por ✕ na faixa de 48px e por `Esc`, com foco gerenciado e fundo desfocado | A faixa reservada é o lugar natural do fechar; clique em fundo não focável viola as regras já adotadas |
| D49 | Navegação mostra só o atalho (`ALT + ←/R/→`); ação em `aria-label`/`title` | Fidelidade ao frame sem perder acessibilidade |
| D50 | Estados não desenhados derivam da paleta: foco, hover, desabilitado, atual, selecionado, toast | Nenhuma cor nova; nada silenciosamente assumido |
| D51 | Estatísticas sem estado vazio: zeros e `—` | O frame não tem estado vazio; zeros honestos são melhores que copy inventada |
| D52 | `Stats` continua calculando `fastest` e `fewestKeys`, sem superfície | Remover cálculo e testes não traria ganho |
| D53 | Onde o frame é ambíguo, medidas são normalizadas (topbar 16px, conteúdo do diálogo 16px, botões do escuro unificados) | O arquivo é wireframe; normalização declarada na Rodada 6 |
| D54 | Emenda de design aprovada pelo usuário em 2026-12-11, sem ressalvas | Confirmação explícita ("aprovar como está") após a leitura do SPEC |
| D55 | Botões de ação com altura do Figma (24/48/32) e largura responsiva ao texto, padding lateral 12px | Pedido do usuário: larguras fixas faziam textos vazarem no topbar |
| D56 | Barra `Desafio:` com quebra de linha e crescimento vertical; sem `ellipsis`/corte | Pedido do usuário: o texto do desafio sumia em vez de quebrar |
| D57 | Editor com altura pelo conteúdo (legenda 18 + bordas 4 + linhas + padding), teto de 300px e rolagem interna acima disso | Pedido do usuário: a altura fixa de 300px era desnecessária em exercícios curtos |
| D58 | Bordas colapsadas e apenas internas em todo o shell: painéis de grupo/item só com divisória interna tile/chip↔painel, sem contorno externo; diálogo sem borda externa; moldura de 2px do editor mantida (estrutura do Figma) | Resposta do usuário "onde tiver borda" e confirmação explícita das decisões |
| D59 | Cartões de resultado coloridos com `--result-1/2/3`, sem gap, com divisórias internas compartilhadas; coluna de resultados com divisória interna que a separa do palco | Pedido do usuário: faltavam cores dos resultados e a divisória da coluna |
| D60 | Idioma selecionado no claro `#AFAFAF` + texto `--text` + borda `--border`; no escuro `#000`; não selecionado `--control` (`#D9D9D9`/`#333`) sem borda; `--selected-fg` removido | Pedido do usuário e resposta "selecionado #000, não selecionado #333" para o tema escuro |
| D61 | Linha abaixo de `Grupo {letra}` mostra `Exercício: {título do desafio}` (`task.exercise`), mantendo o título | Esclarecimento do usuário: o título continua; usar `Exercício:` em vez de `Tecla:` |
| D62 | Errata de layout de 2026-12-14 confirmada pelo usuário ("Sim, confirmo, registre no spec as decisões") | Confirmação explícita após o plano de execução; D55–D61 passam a valer |
| D63 | Texto da barra `Desafio:` alinhado ao x do conteúdo do palco, sem padding horizontal | Ajuste pedido pelo usuário: a barra estava deslocada em relação aos demais elementos |
| D64 | Cartões de resultado mantêm cores e divisória da coluna, mas voltam a ter 8px entre eles e nenhuma divisória entre cartões | Ajuste pedido pelo usuário: os blocos ficaram colados, o Figma tem espaçamento de 8px |
| D65 | Segmentos de idioma em colunas iguais (mesmo tamanho) e borda interna de 1px via `inset`, sem alterar a caixa | Ajuste pedido pelo usuário: o selecionado ficava com tamanho diferente do não selecionado |
| D67 | Barra `Desafio:` transparente no tema escuro (`--bar: transparent`) | Ajuste pedido pelo usuário: no escuro o fundo escuro não deveria aparecer |
| D68 | App preso ao viewport (`100dvh`, sem scroll no documento); topbar fixa e colunas com rolagem interna; empilhado abaixo de 1024 rola dentro do viewport | Pedido do usuário: a coluna de grupos não pode passar da altura do monitor e todo o programa deve caber na largura e altura da tela |
| D69 | Deploy de produção apenas por tag `v*`, publicado pelo GitHub Actions com `vercel deploy --prebuilt --prod`; `git.deploymentEnabled: false` desliga a integração Git | Único caminho que garante validação antes da publicação; supersede D11 e D29 |
| D70 | Sem preview deployments | Nenhum deploy antes da tag; revisão de UI é local e pelo build do CI |
| D71 | Publicação direta com `--prod`, sem `--skip-domain`/`promote` | Site estático com rollback imediato; um passo a menos no release |
| D72 | O release roda `npm run ci` de novo em vez de consultar check runs | Autocontido, sem permissão extra de API e sem depender de a CI ter rodado no commit da tag |
| D73 | Versão no `package.json` (`chore(release): vX.Y.Z`), tag anotada em `main` e release que falha quando divergem | Fluxo de release do pack; a tag nunca publica um commit não validado |
| D74 | Cobertura fixada em 80 para statements, branches, functions e lines no `angular.json` | Fecha AII-TEST-04; o limite não desce para o build passar |
| D75 | E2E em Chromium, Firefox e WebKit no PR e na tag, em job separado com `needs` — **superseded by D80** | Mantém a cobertura de engines atual sem atrasar o gate rápido |
| D76 | A entrega cobre as 14 violações do audit e o pipeline, em commits por tipo | Fecha a dívida de doc, licença, env e CI de uma vez, com histórico convencional |
| D77 | O site publicado linka o repositório (AGPL §13) | Publicar ativa a obrigação de oferecer o código-fonte |
| D78 | `npm run ci` é o comando único de verificação, local e no CI | Um comando documentado; o CI chama o script do projeto, não reimplementa |
| D79 | Emenda de entrega aprovada pelo usuário em 2026-12-15, sem ressalvas | Confirmação explícita ("aprovo") após a leitura do SPEC; D69–D78 passam a valer |
| D80 | O job `e2e` continua no `ci.yml` em `pull_request` e `push` em `main`, com Chromium, Firefox e WebKit, mas não é check obrigatório e não bloqueia o release; `release.yml` não tem `e2e` e o `deploy` depende só de `quality` (`npm run ci`) | Defeito pré-existente do app, não introduzido nesta entrega: os desafios de prompt do vim (`:`, `/`, `?`) abrem um `<input>` dentro do editor e o painel é removido no meio da sequência; o foco cai em `document.body` e as teclas seguintes se perdem. A falha apareceu em 2 de 4 execuções completas consecutivas (C2 `?beta<Enter>`, C3 `/aa<Enter>nn`, C4 `/aa<Enter>nnN`, F1 `:s/foo/baz/<Enter>`); o teste original com `waitForTimeout(120)` fixo falhou do mesmo modo. O gate confiável de release é `npm run ci`. O defeito foi corrigido depois em D83, mas o `e2e` permanece informativo e fora do gate de release |
| D81 | `beginReset()` fecha sincronamente o gate de teclado em `selectChallenge`; teclas digitadas durante a troca são capturadas em buffer e reexecutadas depois do reset, e `data-vim-ready` expõe o gate | Teclas digitadas durante uma troca de desafio eram aplicadas ao documento e ao estado vim anteriores (`/aa<Enter>nn` virava `nna bb aa bb aa`, modo `insert`) |
| D82 | O `e2e` roda duas caminhadas: uma verde com todos os desafios que não abrem prompt do vim, e um `test.fail` com a caminhada completa, que reproduz a corrida e fica anotada como falha esperada — **superseded by D83** | Os desafios de prompt passam isolados e falham só depois de uma sessão longa; pular um deles transfere a falha para o próximo, então o conjunto de exclusão por id não existe e a reprodução tem de ser a caminhada inteira. `test.fail` mantém o job verde com o defeito real e acusa no dia em que a corrida parar de reproduzir, que é o sinal para remover a anotação |
| D83 | `applyInitial` chama `clearVimNotification(view)` antes de `view.setState`, fechando a notificação pendente do `@replit/codemirror-vim` enquanto o adaptador antigo ainda é o corrente; `ngOnDestroy` também chama o método antes de `view.destroy()`. O `test.fail` da caminhada completa em `e2e/challenges.spec.ts` é removido: o walk passa a rodar como teste normal, não anotado como falha esperada (AC-45), supersedendo D82 | Causa raiz confirmada por stack: o timer de 5 s de `openNotification` (`setTimeout(close, 5000)`) de um desafio anterior disparava depois do reset e, pelo adaptador antigo do codemirror-vim, despachava `showVimPanel.of(false)`, removendo `div.cm-panels` e o `<input>` focado do prompt do desafio seguinte; as teclas seguintes caíam em `.cm-content` (ex.: `:s/foo/baz/<Enter>` virava insert com `/foo/baz/`). `currentNotificationClose` é API interna do `@replit/codemirror-vim`, protegida por guarda `typeof` contra renomeações futuras; a limpeza no `ngOnDestroy` impede `view.dispatch` numa view destruída. Validação: 3× Chromium + 2× Firefox locais e `npm run ci` verde |

## 12. Riscos

| Risco | Impacto | Mitigação |
| --- | --- | --- |
| `codemirror-vim` não cobrir todo o universo A–F (folds, `Ctrl-v`, `:g`, `:normal`) | Comandos do currículo não funcionam | Spike inicial mapeando comando a comando; implementar lacunas ou cortar com decisão registrada |
| "Todos os comandos" virar alvo móvel | O projeto nunca é considerado completo | Universo congelado nesta spec; completude verificada por AC-9 |
| Comandos indistinguíveis pelo estado final (macros, marks, registradores) | "Exercitado" fica editorial | Desafio declara `targetCommand` e par; completude garantida por AC-9; sem enforcement em runtime |
| Angular 22 zoneless + eventos do CodeMirror | UI não atualiza após uma tecla | Atualizar signals explicitamente no callback do editor |
| Conflito de atalhos do navegador (Ctrl/Cmd) | Macros, undo e registradores falham | `preventDefault` seletivo e testes nas três engines |
| Duas línguas divergirem | Texto inconsistente entre en e pt-BR | Dicionário único tipado e teste de paridade (AC-14) |
| Persistência quebrar após mudança de esquema | UI travada com dados antigos | Chaves versionadas e descarte seguro (AC-15) |
| Gate de CI ignorado ou Vercel voltando a publicar sozinha | Código não validado em produção | `git.deploymentEnabled: false` versionado, `main` protegida e AC-43 conferido no primeiro push |
| Publicar sem cumprir a AGPL | Obrigação de oferecer o código-fonte descumprida | Link para o repositório visível no site publicado (AC-51) antes da primeira tag |
| ~60–70 desafios com qualidade desigual | Currículo inflado e pouco útil | Revisão por grupo; cada desafio precisa de teste e de justificativa do par |
| Escopo grande desmotivar | Projeto abandonado | Fatiar por grupo de comandos, cada grupo entregando algo jogável |
| Textos de 10px do design pouco legíveis em telas densas | Fadiga visual na descrição dos grupos | Só descrição usa 10px; contraste AA verificado; o nome do grupo (12px) carrega a informação principal (AC-25) |
| Perda dos deltas, do melhor resultado e dos contadores por grupo | Usuário deixa de ver eficiência e progresso na tela principal | Progresso por grupo no diálogo e chip invertido no item; par visível no cartão; decisão explícita do usuário (D42/D44) |
| Três colunas fixas em 1280 com centro de 544px | Telas menores ficam apertadas ou cortam o editor | Faixas de 1024–1279 (resultados em faixa) e <1024 (empilhado), verificadas por AC-34 |
| Fontes binárias e novo tema ampliarem o CSS do shell | Orçamento de estilo de `angular.json` estoura o build | Revisar o budget na implementação, como já feito em 2026-11-13 |
| Script inline de tema divergir do `StorageService` | Flash de tema ou escolha ignorada | Mesma chave versionada; teste de reload cobre o caminho (AC-26) |
| Design remover affordances de acessibilidade (sem botão de fechar, sem texto nos botões de nav) | Barreira para leitor de tela ou uso por mouse | ✕ na faixa, `aria-label`/`title`/`aria-keyshortcuts` e foco gerenciado (AC-29/AC-31) |
| Cobertura atual abaixo de 80% | Gate vermelho já no primeiro PR | Medir antes de ligar; subir testes, nunca baixar o limite (D74) |
| Segredo da Vercel vazado | Publicação por terceiros | Token só em secrets, escopo do projeto e `.vercel/` no `.gitignore` (AC-50) |
| Tag criada fora de `main` ou divergente do manifesto | Release publica commit não validado | Release valida a tag contra `package.json` e exige que o commit da tag seja ancestral de `main` (`merge-base --is-ancestor`, AC-54) antes de qualquer chamada à Vercel |
| `vercel build` divergir do build local | Artefato publicado diferente do validado | `--prebuilt`: o que sobe é o `.vercel/output` construído no runner (AC-48) |
| Corrida do prompt do vim ao trocar de desafio (`:`, `/`, `?`) — **resolvida em 2026-12-31 (D83)** | Comando perdido quando o painel `<input>` perde o foco numa sessão longa (não é perda de dados); no Chromium as teclas vazadas entram como texto literal (`/foo/baz/`, modo `insert`), no Firefox o buffer fica inalterado | `clearVimNotification(view)` em `applyInitial` antes de `setState` cancela o timer de notificação pendente; `test.fail` removido, caminhada completa é teste normal (AC-45, D83) |
| Cobertura de `branches` em 81,95% (quatro métricas medidas em 2026-12-16 com 260 testes: 91,53 / 81,95 / 90,16 / 95,75) | Margem de 1,95 ponto para o piso de 80 (AC-49); qualquer ramo novo sem teste derruba o gate | `branches` é a métrica mais apertada; cobrir ramos antes de cada mudança e nunca baixar o limite (D74) |

## 13. Questões abertas

- [ ] Cobertura do `codemirror-vim` contra o universo A–F — decisão conjunta — spike antes do primeiro desafio
- [x] O arquivo `INSTRUCTIONS_FOR_CI_CD.md` citado pelo repo será criado? — resolvido em 2026-12-15: o pack atual entrega `core/ci-cd.md`; o arquivo antigo não existe mais
- [x] CI será adicionado se o projeto for publicado? — resolvido em 2026-12-15: sim (D69)
- [x] Corrigir a corrida do prompt do vim — resolvido em 2026-12-31 (D83): `clearVimNotification(view)` cancela o timer de notificação pendente antes de `setState`; `test.fail` removido e caminhada completa passa a ser teste normal (AC-45)
- [ ] Número da primeira tag — usuário — sugestão `v0.1.0`, já que o `package.json` está em `0.0.0`
- [ ] `VERCEL_ORG_ID` e `VERCEL_PROJECT_ID` e os três secrets — usuário — `vercel link` local e GitHub Secrets
- [ ] Download único dos woff2 (Source Serif 4 e Fragment Mono) durante a implementação — precisa de rede no build; se indisponível, implementar com fallback e registrar o binário pendente
- [ ] Nenhuma decisão de produto do redesign está em aberto; as nove perguntas da Rodada 6 foram respondidas e registradas

## 14. Change log

| Data | Mudança | Motivo |
| --- | --- | --- |
| 2026-11-12 | Criação do spec em rascunho após a Rodada 0 | Enquadramento inicial: site estático, sem backend, bilíngue |
| 2026-11-12 | Rodada 1: público, mecânica de tarefa, escopo completo, trilha + aleatório, execução local, persistência no cliente | Respostas do usuário; supersede as decisões iniciais de não persistir e de escopo MVP |
| 2026-11-12 | Rodada 2: universo A–F, currículo por grupos, CodeMirror + codemirror-vim, validação por estado + par, Angular 22, desktop-first | Respostas do usuário; stack e motor fechados |
| 2026-11-12 | Rodada 3: validação por resultado, i18n runtime, esquema de desafio, página única, chaves de persistência, cobertura mínima | Respostas do usuário; contrato de dados e i18n fechados |
| 2026-11-12 | Rodada 4: Vitest + Playwright, três engines, ESLint + Prettier, sem CI, acessibilidade, AGPL-3.0, fluxo do repo | Respostas do usuário; qualidade e licença fechadas |
| 2026-11-12 | Rodada 5: validação automática, sucesso em normal mode, cronômetro na primeira tecla, idioma do navegador; **spec aprovado** | Confirmação explícita do usuário |
| 2026-12-11 | Emenda de design: Figma como fonte da verdade, grade 320/640/320, tema claro/escuro, Source Serif 4 + Fragment Mono, remoções (dica, badges, deltas, contadores, cartão de concluídos, destaques), novo diálogo e estados da lista; D39–D53, R23–R29, AC-24–AC-35 | Pedido explícito do usuário ("implemente o novo design… o design é quem manda"), Rodada 6 do `Kickoff.md` |
| 2026-12-11 | Emenda de design **aprovada** (D54), após alinhar AC-11 a R25 e incluir o tema na persistência | Confirmação explícita do usuário |
| 2026-12-11 | Errata da emenda: `task.reachGoal` (barra), `task.goalDone` (status), `task.goal` (rótulo reserva), `common.group` e `common.challenge` permanecem; novas chaves de barra, rótulo do objetivo, status, buffer, tema e item concluído | Revisão de implementação: a lista de remoção conflitava com a barra, a copy adotada e o template |
| 2026-12-11 | Errata da emenda: `--hover`, `--selected-bg`, `--selected-fg` e `--on-head` entram na tabela do §7.5; nenhuma cor fica fora dela | Revisão: havia literais `#000`/`#fff`/`#e0e0e0` no CSS de estados |
| 2026-12-14 | Errata de layout: botões com largura pelo texto e padding 12px; barra `Desafio:` com quebra; editor por conteúdo até 300px com rolagem; bordas colapsadas/internas; resultados coloridos e divisória da coluna; idioma `#AFAFAF`/`#000` (claro/escuro) e `#D9D9D9`/`#333` no não selecionado; linha `Exercício: {título}` (`task.exercise`); D55–D62 e AC-36–AC-41 | Pedido do usuário nesta rodada e confirmação explícita das decisões |
| 2026-12-14 | Errata 4: barra `Desafio:` alinhada à esquerda com o conteúdo; 8px entre cartões de resultado (sem divisórias entre eles); segmentos de idioma do mesmo tamanho com borda interna; D63–D65, AC-28/AC-37/AC-39/AC-40 | Ajustes pedidos pelo usuário após a primeira implementação da errata |
| 2026-12-14 | Errata 5: `--bar` transparente no tema escuro; D67 | Ajuste pedido pelo usuário: a barra `Desafio:` aparecia com fundo escuro no dark mode |
| 2026-12-14 | Errata 6: app preso ao viewport com colunas de rolagem interna, sem estender a coluna de grupos além do monitor; D68 e AC-42 | Pedido do usuário: a coluna dos grupos não deve passar da altura do monitor e todo o programa deve caber na tela |
| 2026-12-15 | Emenda de entrega: deploy só por tag `v*` a partir do GitHub Actions, `git.deploymentEnabled: false`, gate `npm run ci` com cobertura de 80, E2E nos três browsers, `package.json` como fonte da versão, link de código-fonte (AGPL §13); D69–D78, AC-43–AC-52, D11/D29 superadas | Auditoria `@aii-audit` (14 violações) e pergunta explícita do usuário sobre validação antes do deploy e publicação só em tag |
| 2026-12-15 | Emenda de entrega **aprovada** (D79) | Confirmação explícita do usuário ("aprovo") |
| 2026-12-16 | Errata de entrega: `e2e` permanece no `ci.yml` (PR e `main`, Chromium/Firefox/WebKit) como informativo, sem ser check obrigatório nem gate de release; `release.yml` sem `e2e` e `deploy` só após `quality`; D75 superada por D80; D81 (gate de teclado em `beginReset()`, buffer/reexecução e `data-vim-ready`); AC-44/AC-45 reescritos e AC-53; corrida do prompt do vim documentada em riscos e questões abertas; `branches` então em 80,15% | Evidência de 2026-12-15/16 (falha em 2 de 4 execuções completas; teclas perdidas em `document.body` após `removed DIV (cm-panels)`); defeito pré-existente do app, não introduzido nesta entrega; aprovação do usuário em 2026-12-16 |
| 2026-12-16 | `e2e` dividido em caminhada verde dos desafios sem prompt e `test.fail` da caminhada completa (D82); diagnose da corrida corrigida (é cumulativa, não por desafio); cobertura remedida em 91,53 / 81,95 / 90,16 / 95,75 com 260 testes; `release.yml` com o check de segredos movido para o job `deploy` (o único que declara `environment: production`) e o binário local do `vercel` em vez de `npx` | Quatro execuções consecutivas do Playwright em Chromium e Firefox terminaram com exit 0; o check de segredos no job `quality` falharia sempre com segredos de environment |
| 2026-12-16 | `release.yml` ganha o guard de ancestralidade: `fetch-depth: 0` no checkout do `quality` e `git merge-base --is-ancestor "$GITHUB_SHA" origin/main` antes de instalar dependências; AC-54 | Achado de auditoria de segurança: o release não verificava que o commit da tag está em `main`, então um colaborador com escrita podia passar no gate no próprio commit e rodar o build dele com `VERCEL_TOKEN` no ambiente; D73 e §12 afirmavam uma mitigação que não existia |
| 2026-12-31 | Correção da corrida do prompt do vim (D83): `clearVimNotification(view)` em `applyInitial` antes de `view.setState` e no `ngOnDestroy`; `test.fail` removido da caminhada completa em `e2e/challenges.spec.ts`, AC-45 reescrita, D82 superada, risco de §12 e pendência de §13 fechados; favicon ICO e `apple-touch-icon.png` adicionados em `public/` e linkados em `src/index.html` | Causa raiz confirmada por stack: timer de 5 s de `openNotification` de um desafio anterior disparava após o reset e, via adaptador antigo do codemirror-vim, despachava `showVimPanel.of(false)`, removendo `div.cm-panels` e o `<input>` focado do prompt seguinte; validado 3× Chromium + 2× Firefox locais e `npm run ci` verde |
