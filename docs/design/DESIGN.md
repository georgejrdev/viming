# Design da interface — viming

Documento vivo do design de interface do `viming`. Registra o sistema visual, as
medidas, os estados e as decisões de interação que sustentam a tela.

- **Requisitos e critérios de aceite**: `docs/spec/SPEC.md` (§7.4, §7.5 e
  AC-24..AC-42).
- **Log de decisões de engenharia**: `docs/spec/Kickoff.md` (Rodada 6, D39–D68 e
  erratas).
- **Notas para quem usa**: `docs/human_guide/`.

O desenho de referência é o arquivo Figma `Viming`
(`6AYBwPs1M3wUeQzNBHCTL8`). Onde o Figma e este documento divergirem, vale o
Figma; onde o Figma é silencioso, vale a decisão registrada no `Kickoff.md`.

## Figma

| Name   | Link                                                       | Scope                                       | Status |
| ------ | ---------------------------------------------------------- | ------------------------------------------- | ------ |
| Viming | https://www.figma.com/design/6AYBwPs1M3wUeQzNBHCTL8/Viming | Whole application UI, light and dark themes | active |

The file is a high-fidelity wireframe in rectangles and text: no component library, no published variables or styles, and no bitmap assets. The two icons (shuffle and theme) are empty rectangles and are drawn as inline SVGs. Frames were read in Round 6 of `docs/spec/Kickoff.md`; the page is `0:1`.

| Frame                                     | Node ID | Scope    | Fidelity status | Anchors (expected → measured)                                              |
| ----------------------------------------- | ------- | -------- | --------------- | -------------------------------------------------------------------------- |
| / Light mode (light mode is default mode) | 4:8     | in scope | pending         | topbar 64 → 64; columns 320/640/320 → 320/640/320; stage content 544 → 544 |
| / Light mode - group expanded             | 18:2    | in scope | pending         | item 256×24 → 256×24; pitch 28 → 28; list cap 220 → 220                    |
| / Light mode - estatísticas               | 18:505  | in scope | pending         | dialog 720 → 720; head 48 → 48; progress bar 688×8 → 688×8                 |
| / Dark mode                               | 15:279  | in scope | pending         | same geometry as Light mode; dark tokens per `docs/design/TOKENS.md`       |
| / Dark mode - group expanded              | 18:274  | in scope | pending         | same geometry as Light mode - group expanded; dark tokens                  |
| / Dark mode - estatísticas                | 18:848  | in scope | pending         | same geometry as Light mode - estatísticas; dark tokens                    |

Fidelity stays `pending` until the user confirms a frame as `verified`; the layout errata of 2026-12-14 (D55–D68 in `docs/spec/Kickoff.md`) are approved deviations from the pixel, not pending work.

## Decisions

### 1. Princípios

1. **O estado final é a resposta.** O app valida buffer, cursor e seleção; a
   interface mostra exatamente esse estado-alvo, não uma descrição dele.
2. **Feedback onde o olho está.** A linha de status fica imediatamente acima do
   editor e é `aria-live`; a caixa do objetivo reforça o acerto com verde.
3. **Teclado primeiro, sem sequestrar o Vim.** O editor tem foco; atalhos do app
   usam `Alt` e são capturados no `document` antes do Vim.
4. **Uma página, um foco.** Sem router, sem telas empilhadas; o diálogo de
   estatísticas é a única sobreposição.
5. **Silêncio quando não há nada a dizer.** Sem banners, onboarding, dica ou
   telemetria. O aviso de armazenamento só aparece quando o `localStorage`
   falha.
6. **Acessível por padrão.** Regiões vivas, `aria-current`,
   `aria-keyshortcuts`, foco visível, armadilha de foco no diálogo e respeito a
   `prefers-reduced-motion`.

---

### 2. Visão geral da tela

Referência de desenho: **1280×832**. Topbar de **64px** e três colunas de
**320 / 640 / 320**, centralizadas com largura máxima de 1280px. O app ocupa
exatamente a largura e a altura do viewport (`100dvh`, sem scroll no
documento): a topbar fica fixa e cada coluna rola internamente quando o conteúdo
excede a altura disponível; a coluna de grupos nunca passa da altura do monitor.

```text
┌──────────────────────────────────────────────────────────────────┐
│                    [Estatísticas] [Limpar dados] [PT-BR|EN] [☾]  │ 64
├───────────────┬────────────────────────────────┬─────────────────┤
│ [⤨ Aleatório] │ Grupo A                        │ Resultados      │
│ Grupos        │ Exercício: h                   │ ┌─────────────┐ │
│ ┌───────────┐ │ ┌ Desafio: … ────────────────┐ │ │ Teclas:  0  │ │
│ │A  ...     │ │ │ Objetivo (line 1, col 5)   │ │ └─────────────┘ │
│ │ h  ...    │ │ │ abc▌def                    │ │ ┌─────────────┐ │
│ │ j  ...    │ │ └────────────────────────────┘ │ │ Tempo:   0s │ │
│ └───────────┘ │ [ALT + ←] [ALT + R] [ALT + →]  │ └─────────────┘ │
│ ┌───────────┐ │ Edite a entrada abaixo…        │ ┌─────────────┐ │
│ │B  ...     │ │ ┌ Buffer ────────────────────┐ │ │ Par: 2/8s   │ │
│ └───────────┘ │ │ 1  abcdef                  │ │ └─────────────┘ │
└───────────────┴────────────────────────────────┴─────────────────┘
```

#### 2.1 Topbar

Sem marca e sem tagline. Cluster alinhado à direita, 8px entre controles e 16px
de padding lateral:

| Controle         | Tamanho                          | Fundo              | Ação                                   |
| ---------------- | -------------------------------- | ------------------ | -------------------------------------- |
| **Estatísticas** | altura 24, largura do texto      | `--control`        | abre o diálogo                         |
| **Limpar dados** | altura 24, largura do texto      | `--surface-action` | apaga settings + resultados, com toast |
| **PT-BR \| EN**  | altura 24, dois segmentos iguais | `--control`        | troca o idioma                         |
| **Tema**         | 24×24                            | `--control`        | alterna claro/escuro (SVG sol/lua)     |

Todos os botões de ação têm altura fixa do Figma, largura responsiva ao texto e
padding lateral de 12px. O botão de tema expõe `aria-pressed`; os segmentos de
idioma expõem `aria-pressed` e um `aria-label` de grupo. Os dois segmentos de
idioma usam colunas iguais e têm sempre o mesmo tamanho; o selecionado usa
`--selected-bg` + texto `--text` + borda interna de 1px `--border` (inset, sem
alterar a caixa) e o não selecionado usa `--control` sem borda
(`#AFAFAF`/`#D9D9D9` no claro; `#000`/`#333` no escuro).

#### 2.2 Barra lateral

320px, fundo da página, divisória interna à direita de 1px e padding 32 (o
padding direito fica reservado ao gutter da barra de rolagem, preservando os
256px de conteúdo). A coluna rola verticalmente dentro de si:

- Botão **Desafio aleatório** com 48px de altura, largura pelo texto e padding
  lateral de 12px, ícone de embaralhar de 16px.
- Título **Grupos** de 24px.
- Seis cartões 256×86 (16px entre eles): tile de 64px com a letra de 48px e
  painel de 192px com nome de 12px e descrição de 10px. **Sem contadores** e sem
  contorno externo: só a divisória interna entre tile e painel.
- O grupo ativo recebe contorno interno de 2px no tile e expande a lista.
- Itens 256×24 com passo de 28px: chip de 64px com o comando-alvo, painel de
  192px com o título e cinco quadrados de 4×4, também só com divisória interna
  entre chip e painel. A lista rola dentro de si (`max-height: 220px`) e não
  encolhe os demais grupos.

Estados do item:

| Estado    | Aparência                                                                          |
| --------- | ---------------------------------------------------------------------------------- |
| Normal    | chip `--chip`, texto `--text`                                                      |
| Atual     | contorno interno de 2px + `aria-current="true"`                                    |
| Concluído | chip invertido (`--text` no fundo, `--bg` no texto) + `aria-label` com "Concluído" |

#### 2.3 Palco

640px, padding 48, coluna de conteúdo de 544px. Ordem fixa:

1. **Título** `Grupo {letra}` em Source Serif 4 48px.
2. **Subtítulo** `Exercício: {título do desafio}` (`Exercise: {title}` em
   inglês), 24px Light; o título do desafio continua visível.
3. **Barra** `Desafio: {instrução}` — 544 de largura, altura mínima 37, fundo
   `--bar`, texto 16px Light **alinhado à esquerda com o mesmo x do conteúdo do
   palco** (sem padding horizontal); quebra em linhas e cresce verticalmente,
   sem `ellipsis` nem corte.
4. **Caixa do objetivo** — 544×64, fundo `--goal`, com rótulo de 10px
   `Objetivo (line X, col Y)` e interior de 512×32 (`--goal-inner`) contendo a
   prévia monoespaçada de 12px e o caret piscando no cursor-alvo.
5. **Navegação** — três botões de 32px de altura, largura pelo texto e padding
   lateral de 12px, distribuídos por toda a largura; o texto visível é só o
   atalho (`ALT + ←`, `ALT + R`, `ALT + →`) e a ação fica em
   `aria-label`/`title`.
6. **Linha de status** — 16px, `aria-live="polite"`: ocioso, concluído ou aviso
   de modo.
7. **Editor** — moldura de 544 de largura, borda 2px, legenda "Buffer" em mono
   12px e CodeMirror com altura pelo conteúdo: legenda (18) + bordas (4) +
   linhas + padding, até o máximo de 300px; acima disso rola internamente
   (`max-height: 278px` no scroller).

O editor mantém o foco ao trocar de desafio, idioma, tema ou grupo.

#### 2.4 Coluna de resultados

320px, padding 48, divisória interna à esquerda de 1px separando do palco,
título **Resultados** de 24px e três cartões 224×54 coloridos (`--result-1`,
`--result-2`, `--result-3`), sem contorno externo, com **8px entre cartões** e
sem divisórias entre eles: **Teclas:**, **Tempo:** e **Par:**, com valor em
`tabular-nums` e rótulo e valor na mesma linha.

Não existem delta contra o par, melhor resultado, tentativas nem selo de
concluído. O par aparece apenas como valor de referência.

#### 2.5 Diálogo de estatísticas

Sobreposição modal de 720px de largura, altura pelo conteúdo, centrada, sem
borda externa e com fundo desfocado (`backdrop-filter: blur(3px)`):

- Faixa de 48px (`--dialog-head`) com o ✕ de 24px alinhado à direita.
- Corpo (`--dialog`) com padding horizontal de 16px: título de 36px; linha com
  percentual de 24px e `n de m desafios` de 12px; barra de 688×8.
- Três cartões 128×48 (`--dialog-card`, gap 32): **Tentativas**, **Média de
  teclas** e **Tempo médio**, com rótulo de 12px e valor de 16px Black.
- **Progresso por grupo** (24px) e seis linhas de 688×24 (passo 28): tile de
  24×24 com a letra, nome de 12px, `n/total`, barra de 192×8 e percentual.

Sem cartão "Concluídos", sem destaques e sem estado vazio: com zero resultados,
o diálogo mostra `0%`, `0 de 124 desafios`, `0` tentativas, médias `—` e linhas
`0/N` com barra vazia.

---

### 3. Sistema visual

#### 3.1 Tema

Claro é o padrão. O escuro é escolha do usuário, aplicada por
`data-theme="dark"` em `<html>` e persistida em `viming:v1:settings` sob
`theme`. Um script inline no `<head>` lê a mesma chave e aplica o tema (e o
`color-scheme`) antes do primeiro paint; ausência de chave, JSON inválido ou
storage bloqueado caem em `light`. O app **não** segue `prefers-color-scheme`.

#### 3.2 Cores

Tokens semânticos em `src/styles.css`. Nenhuma cor fora desta tabela aparece na
interface (exceto `transparent`); o CSS de componente usa só `var(--token)`.

| Papel                                        | Token              | Claro     | Escuro        |
| -------------------------------------------- | ------------------ | --------- | ------------- |
| Fundo da página e colunas                    | `--bg`             | `#f5f5f5` | `#434343`     |
| Topbar                                       | `--topbar`         | `#585858` | `#111111`     |
| Superfície (cartão de grupo, painel de item) | `--surface`        | `#efefef` | `#2f2f2f`     |
| Ação secundária ("Limpar dados")             | `--surface-action` | `#ebebeb` | `#404040`     |
| Botão aleatório                              | `--surface-random` | `#e8e8e8` | `#4d4d4d`     |
| Controle (nav, editor, segmentos, tema)      | `--control`        | `#d9d9d9` | `#333333`     |
| Tile da letra do grupo                       | `--letter`         | `#a6a6a6` | `#242424`     |
| Chip do desafio                              | `--chip`           | `#cecece` | `#383838`     |
| Caixa do objetivo                            | `--goal`           | `#dadada` | `#323232`     |
| Interior do objetivo                         | `--goal-inner`     | `#f8f8f8` | `#5c5c5c`     |
| Barra "Desafio:"                             | `--bar`            | `#ffffff` | `transparent` |
| Resultado 1 / sucesso                        | `--result-1`       | `#b1c8b2` | `#416143`     |
| Resultado 2                                  | `--result-2`       | `#b1c8c8` | `#537676`     |
| Resultado 3                                  | `--result-3`       | `#b6b1c8` | `#463f5e`     |
| Corpo do diálogo                             | `--dialog`         | `#f5f5f5` | `#434343`     |
| Faixa do diálogo                             | `--dialog-head`    | `#4c4c4c` | `#000000`     |
| Cartão do diálogo                            | `--dialog-card`    | `#bebebe` | `#2b2b2b`     |
| Borda                                        | `--border`         | `#000000` | `#ffffff`     |
| Texto                                        | `--text`           | `#000000` | `#ffffff`     |
| Ponto de dificuldade                         | `--dot`            | `#d9d9d9` | `#838383`     |
| Trilha de progresso                          | `--track`          | `#d9d9d9` | `#626262`     |
| Progresso preenchido                         | `--accent`         | `#89a3c9` | `#3e67a4`     |
| Foco                                         | `--focus`          | `#3e67a4` | `#89a3c9`     |
| Hover neutro                                 | `--hover`          | `#e0e0e0` | `#4a4a4a`     |
| Idioma selecionado (fundo)                   | `--selected-bg`    | `#afafaf` | `#000000`     |
| Texto sobre a faixa do diálogo               | `--on-head`        | `#ffffff` | `#ffffff`     |

O segmento de idioma selecionado usa `--text` no texto e `--border` em uma borda
interna de 1px; o não selecionado usa `--control` sem borda. Os dois segmentos
têm sempre o mesmo tamanho. `--selected-fg` não existe mais. O verde de sucesso
(`--result-1`) só aparece com conclusão real; o aviso de modo é textual e nunca
depende de cor.

#### 3.3 Tipografia

Duas famílias OFL, self-hosted em woff2 (`latin` + `latin-ext`, subsets) e
servidas de `/fonts`; nenhuma requisição a CDN em runtime. Fallbacks só para
falha de carregamento: `Georgia, serif` e `ui-monospace, monospace`.

| Uso                                    | Família        | Peso    | Tamanho   | Tracking |
| -------------------------------------- | -------------- | ------- | --------- | -------- |
| Título do grupo (palco)                | Source Serif 4 | 400     | 48px      | .08em    |
| Título de seção (Grupos, Resultados)   | Source Serif 4 | 400     | 24px      | .08em    |
| Título do diálogo                      | Source Serif 4 | 400     | 36px      | 0        |
| Linha `Exercício:`, barra, status      | Source Serif 4 | 300     | 24 / 16px | .08em    |
| Cartões e controles de 16px            | Source Serif 4 | 300–400 | 16px      | .08em    |
| Nome de grupo e de item                | Source Serif 4 | 400     | 12px      | .08em    |
| Descrição de grupo                     | Source Serif 4 | 300     | 10px      | .08em    |
| Rótulos de 12px (topbar, diálogo, nav) | Source Serif 4 | 400     | 12px      | 0–.08em  |
| Valores do diálogo                     | Source Serif 4 | 900     | 16px      | 0        |
| Editor, prévia do objetivo, "Buffer"   | Fragment Mono  | 400     | 12px      | 0        |

#### 3.4 Forma e espaçamento

Raios: **0** em todos os retângulos do desenho. Métricas fixas:

| Elemento            | Medida                                   |
| ------------------- | ---------------------------------------- |
| Topbar              | 64px                                     |
| Colunas             | 320 / 640 / 320                          |
| Padding             | 32 (sidebar), 48 (palco e resultados)    |
| Cartão de grupo     | 256×86 (tile 64)                         |
| Item de desafio     | 256×24, passo 28, lista até 220          |
| Barra "Desafio:"    | 544 × mín. 37, texto alinhado à esquerda |
| Caixa do objetivo   | 544×64 (interior 512×32)                 |
| Navegação           | altura 32, largura pelo texto            |
| Editor              | 544 × conteúdo até 300, borda 2px        |
| Cartão de resultado | 224×54, gap 8                            |
| Diálogo             | 720 de largura, faixa 48                 |
| Cartão do diálogo   | 128×48, gap 32                           |
| Barra de progresso  | 688×8                                    |
| Linha de grupo      | 688×24, passo 28                         |

Botões de ação: altura fixa do Figma, largura pelo texto e padding lateral de
12px. Bordas são colapsadas e apenas internas (D58): colunas e resultados usam
divisórias internas, painéis de grupo/item só têm a divisória interna e o
diálogo não tem borda externa. A moldura de 2px do editor é a única borda
externa preservada do Figma.

---

### 4. Componentes e estados

#### 4.1 Caixa do objetivo

É o componente central. Mostra `Objetivo (line X, col Y)` e o buffer-alvo com o
caret na posição final.

| Estado        | Aparência                                          | Mensagem                                  |
| ------------- | -------------------------------------------------- | ----------------------------------------- |
| Em curso      | `--goal` + interior `--goal-inner`; caret piscando | linha de status ociosa                    |
| Concluído     | fundo `--result-1`                                 | `Objetivo atingido. Desafio concluído.`   |
| Aviso de modo | sem cor especial                                   | `Objetivo atingido, mas termine com Esc…` |

Regras:

- Verde só com conclusão real (buffer + cursor + seleção em normal mode).
- O aviso de modo não colore nada: é texto na linha de status.
- O caret divide o texto no offset do cursor-alvo e pisca em `steps(1, end)`;
  com `prefers-reduced-motion`, fica estático e visível.

#### 4.2 Navegação do desafio

- Três botões com 32px de altura, largura pelo texto e padding lateral de 12px,
  com o atalho como texto visível (`ALT + ←`, `ALT + R`,
  `ALT + →`).
- A ação fica em `aria-label` e `title`; `aria-keyshortcuts` é preservado.
- Anterior e próximo desabilitam nas pontas da trilha; reiniciar nunca.

#### 4.3 Linha de status

- Sempre presente, 16px, `aria-live="polite"`.
- Três mensagens: ociosa ("Edite a entrada abaixo para completar o desafio"),
  concluída (`task.goalDone`) e aviso de modo (`result.notNormal`).
- É o único canal de anúncio; o painel de resultado não tem `aria-live`.

#### 4.4 Diálogo de estatísticas

- Abre pelo botão **Estatísticas**, com foco inicial no ✕.
- Fecha por `Esc` e pelo ✕; clique no fundo é inerte (elemento não focável).
- `Tab`/`Shift+Tab` ciclam apenas entre os focáveis do diálogo; ao fechar, o foco
  volta ao gatilho.
- Enquanto aberto, `Alt+←`/`Alt+R`/`Alt+→` ficam inertes.
- Números vêm só de desafios que ainda existem; ids obsoletos são ignorados.
- Percentual arredondado, médias em uma casa decimal, `—` quando não há dado.

#### 4.5 Barra lateral de grupos

- Grupo ativo: contorno interno de 2px no tile; o painel continua legível.
- Item atual: contorno interno + `aria-current="true"`.
- Item concluído: chip invertido, com a palavra "Concluído" no `aria-label`.
- `flex: 0 0 auto` impede que o grupo expandido comprima os colapsados; a lista
  expandida rola dentro de si.

---

### 5. Interação e acessibilidade

#### 5.1 Teclado

- O editor recebe foco ao carregar, ao trocar de desafio, idioma, tema ou grupo.
- Setas, Page Up/Down, arrastar e clique não movem o cursor; clicar devolve o
  foco.
- `Alt+←` anterior, `Alt+R` reiniciar, `Alt+→` próximo; captura no `document`
  em fase de captura, mapeada por `event.code`.
- `Esc` fecha o diálogo quando aberto; fora dele pertence ao Vim.
- Composição de IME não conta tecla nem inicia o cronômetro.

#### 5.2 Foco

- `:focus-visible` recebe contorno de 2px em `--focus`.
- Diálogo: foco inicial, armadilha de `Tab`, devolução ao gatilho.
- Botões desabilitados não recebem foco.

#### 5.3 Movimento

- A única animação contínua é o caret do objetivo.
- `prefers-reduced-motion: reduce` desliga animações e transições.

#### 5.4 Idioma

- Inglês e pt-BR com o mesmo conjunto de chaves (teste de paridade).
- Padrão pelo navegador (`pt*` → pt-BR, resto → inglês); escolha salva vence.
- Trocar idioma não recarrega e mantém o desafio atual.

---

### 6. Responsividade

| Faixa     | Layout                                                                                          |
| --------- | ----------------------------------------------------------------------------------------------- |
| ≥1280     | três colunas 320 / 640 / 320, centralizadas em 1280; cada coluna rola internamente              |
| 1024–1279 | sidebar 320 + palco fluido; os três cartões de resultado em faixa horizontal sob o editor       |
| <1024     | colunas empilhadas: sidebar → palco → resultados; o layout rola como um todo dentro do viewport |

Em todas as faixas o documento não tem scroll horizontal nem vertical: o app
cabe na largura e na altura do viewport. Em 1024–1279, sidebar, palco e
resultados rolam nas próprias colunas (a sidebar nunca passa da altura da
tela). Em nenhuma faixa um grupo pode ser cortado (fica alcançável pela rolagem
da coluna), a navegação pode sumir ou o editor pode encolher. O mínimo suportado
é **1024×700**; abaixo disso o layout ainda funciona, mas não é alvo de
otimização.

---

### 7. O que saiu do desenho anterior

Removido por decisão do redesign (o design é a fonte da verdade):

- Marca, tagline e o `V` do topbar.
- Badges de comando e par no palco; a dica e a frase de ajuda do objetivo.
- Deltas de teclas/tempo contra o par, melhor resultado, tentativas e selo de
  concluído no painel de resultado.
- Contadores `concluídos/total` na sidebar e a marca `✓`/`·` no item.
- Cartão "Concluídos", destaques de "mais rápido"/"menos teclas" e mensagem de
  estado vazio no diálogo.
- Tema escuro fixo, raios, sombras e as fontes Inter/JetBrains Mono.

O progresso por grupo passou a existir apenas no diálogo; o acerto passou a ser
anunciado pela linha de status e reforçado pelo verde da caixa do objetivo.

---

### 8. Verificação de design

O desenho é verificado por testes, não por inspeção:

- `e2e/basic.spec.ts`: topbar sem marca e com os quatro controles; três cartões
  de resultado coloridos com 8px de intervalo; sidebar sem contadores com
  `aria-current`; diálogo com percentual, três cartões e seis linhas; fechamento
  por ✕/`Esc` com foco devolvido; tema claro → escuro → reload; nenhuma
  requisição a `fonts.gstatic.com`; topbar 64 e colunas 320/640/320 em 1280×832;
  faixa de resultados em 1024×700; empilhamento abaixo de 1024; botões com
  largura pelo texto e padding de 12px; barra com quebra e alinhada à esquerda;
  editor por conteúdo até 300px; cores e tamanho igual dos segmentos de idioma.
- `e2e/challenges.spec.ts`: todos os 124 alvos continuam solucionáveis.
- `app.spec.ts`: ordem do topbar, ausência de elementos removidos, chip e
  `aria-current`, conteúdo do diálogo, armadilha de `Tab`, linha de status
  (`aria-live`), tema persistido, interpolação da barra e do rótulo do objetivo.
- `stats.spec.ts`: agregação exibida no diálogo (inclusive `fastest` e
  `fewestKeys`, calculados sem superfície).

---

### 9. Diretrizes para evoluir

- **Não introduza um segundo canal de estado.** Estenda a linha de status ou a
  caixa do objetivo; não crie banner.
- **Toda cor de estado precisa de texto.** Verde é reforço, não mensagem.
- **Nenhuma cor nova.** Se um estado não existe no desenho, derive do token mais
  próximo e registre a decisão; a tabela do §3.2 é fechada.
- **Novos atalhos**: modificador que o Vim não use, exibição no botão,
  `aria-label`/`title` e `aria-keyshortcuts`.
- **Novos diálogos**: `role="dialog"`, `aria-modal`, foco inicial, armadilha de
  `Tab`, devolução de foco, `Esc` e nenhum handler em elemento não focável.
- **Novos textos**: chave nos dois dicionários; paridade é testada.
- **Novos tamanhos**: verifique 1280×832, 1024×700 e uma largura abaixo de 1024;
  nada pode cortar grupo, esconder navegação ou editor.
