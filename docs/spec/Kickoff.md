# Kickoff — viming

**Started:** 2026-11-12
**Status:** complete

> Log append-only. Cada rodada registra perguntas, respostas, decisões e o que ficou adiado.
> Nada aqui é reescrito: uma decisão superada recebe uma nova entrada datada.

## Contexto do repositório (levantado antes da primeira pergunta)

- Repositório `github.com:georgejrdev/viming` vazio de código: apenas `.git/` e `.ai-instructions/` (4 arquivos).
- Não existia `docs/spec/`; este kickoff começa do zero.
- Convenções já vigentes no repo:
  - commits convencionais em inglês (`feat:`, `fix:`, `docs:`…), branches por tipo (`feature/`, `docs/`…), merge commit `--no-ff`;
  - testes com cobertura tripla (feliz, borda, falha), mínimo de 80% de linhas/ramos no código alterado, execução local obrigatória;
  - documentação pública em inglês com espelho `pt-BR` em `docs/for_peoples`, paridade obrigatória no mesmo commit.
- `INSTRUCTIONS_FOR_CI_CD.md` é citado por `.ai-instructions/README.md`, mas o arquivo não existe no repositório. Registrado como pendência do repo; não bloqueia o kickoff.

## Round 0 — Enquadramento

**Date:** 2026-11-12

**Perguntas e respostas**

1. Q: O que é o `viming`? (opções: treinador de comandos Vim, editor modal próprio, distribuição de config, plugin, outro)
   A: **(a) treinador/jogo de comandos Vim.** A hipótese apresentada foi confirmada.
2. Q: Tipo de projeto e profundidade do spec?
   A: **MVP**, um **site simples**, **sem backend**, com os dados salvos em **módulos `.js` normais**, lidos em tempo real, **sem salvar dados** — tudo acontece na hora.
3. Q: Prazo para a primeira versão usável?
   A: **Sem prazo definido.**
4. Q: Idioma de `SPEC.md` e `Kickoff.md`?
   A: O site é **bilíngue**; o **SPEC fica em pt-BR** porque registra com precisão o diálogo.

**Decisões**

- D1: O produto é um treinador de comandos Vim entregue como site estático. — rationale: escolha explícita do usuário; é o menor produto que entrega valor sozinho.
- D2: Sem backend. Conteúdo dos desafios em módulos `.js`, carregados pelo próprio site. — rationale: escolha explícita; elimina infraestrutura, autenticação e banco.
- D3: Sem persistência de dados do usuário. — rationale: escolha explícita; simplifica privacidade e mantém o escopo pequeno.
- D4: Site bilíngue (inglês + pt-BR). — rationale: escolha explícita; alinhado à política de documentação do repo.
- D5: `docs/spec/SPEC.md` e `docs/spec/Kickoff.md` em pt-BR. — rationale: instrução explícita do usuário para esta tarefa; prevalece sobre a convenção de documentação em inglês (precedência definida em `.ai-instructions/README.md`). O espelho bilíngue continua obrigatório para `README.md` e `docs/for_peoples`.
- D6: Profundidade do spec = MVP, sem prazo. — rationale: escolha explícita; o escopo deve ser fatiado pelo valor, não pelo calendário.

**Adiado**

- Framework, linguagem e build do site — depende da mecânica e do escopo de comandos (Round 2).
- Formato exato dos módulos de desafio — depende da mecânica (Round 3).
- Hospedagem — a confirmar no Round 1 (restrição de plataforma).
- Conteúdo de `INSTRUCTIONS_FOR_CI_CD.md` — pendência do repo, fora do escopo deste kickoff.

**Aberto**

- Público exato (iniciante x usuário de Vim buscando fluência).
- Mecânica central e forma de pontuação.
- Quais comandos entram no MVP.
- Estrutura de níveis.

## Round 1 — Escopo e mecânica

**Date:** 2026-11-12

**Perguntas e respostas**

1. Q: Público exato (iniciante, usuário de Vim buscando fluência, speedrunner)?
   A: **(b) quem já usa Vim mas não é fluente.**
2. Q: Mecânica central (alvo, tarefa de edição, lição guiada)?
   A: **(b) tarefa de edição**, validando o estado final. Deve incluir operações de linha: copiar linha, colar linha, subir linha, etc.
3. Q: Quais comandos entram no MVP?
   A: **"Todos, tudo deve ser exercitado."** Desconsiderar o enquadramento de MVP: é um **projeto pessoal**. (O universo exato de "todos" precisa ser fechado no Round 2.)
4. Q: Estrutura dos desafios (trilha, trilha + aleatório, só aleatório)?
   A: **(b) trilha + modo aleatório.**
5. Q: Plataforma (desktop apenas, navegadores, mobile fora)?
   A: **"Site."** — a plataforma é web; a confirmação de desktop-only fica para o Round 2.
6. Q: Onde publicar (GitHub Pages, Vercel/Netlify, local)?
   A: **Apenas local.** Sem publicação nesta fase.
7. Q: "Sem salvar dados" inclui `localStorage`, cookies, analytics?
   A: **Pode salvar estado no próprio cliente**, sem grande preocupação, porque **não haverá backend**.

**Decisões**

- D7: Público = quem já usa Vim e quer fluência. — rationale: escolha explícita; permite medir eficiência (teclas/par) em vez de ensinar o básico.
- D8: Mecânica = tarefa de edição com validação do estado final do buffer/cursor, cobrindo também operações de linha (copiar, colar, mover linha). — rationale: escolha explícita; valida por resultado, aceitando qualquer solução correta.
- D9: O projeto **não é um MVP**; é um projeto pessoal cujo objetivo é exercitar todos os comandos do universo que será definido. — rationale: escolha explícita; remove a pressão de fatiar por valor e desloca a decisão para a taxonomia de comandos.
- D10: Trilha de desafios + modo aleatório. — rationale: escolha explícita; a trilha ensina a ordem, o aleatório treina reconhecimento.
- D11: Execução e uso apenas local; sem deploy nesta fase. — rationale: escolha explícita; elimina a necessidade de base path, domínio e pipeline de publicação.
- D12: Persistência no cliente é permitida e de baixa prioridade (`localStorage` para idioma, último desafio e melhores resultados). Sem backend, sem cookies de terceiros, sem analytics. **Supersede D3.** — rationale: escolha explícita; o custo é baixo e o benefício é retomar a sessão.
- D13: O escopo de comandos deixa de ser "MVP" e passa a ser uma taxonomia completa, a ser fechada no Round 2. — rationale: consequência direta de D9.

**Adiado**

- Definição do universo de "todos os comandos" — Round 2.
- Stack, build e estratégia de testes — Round 2.
- Esquema do arquivo de desafio — Round 3.
- Persistência: quais chaves e qual política de reset — Round 3.
- Mobile/toque: fora por ora; confirmar no Round 2.
- CI: o repo exige gate de CI, mas o uso é local; decidir se entra no escopo — Round 2/3.

**Aberto**

- O que "todos" inclui: só normal/visual/insert? inclui ex, folds, macros, marks?
- Framework e build.
- Desktop-only ou responsivo.

## Round 2 — Universo de comandos e arquitetura

**Date:** 2026-11-12

**Fatos verificados antes da rodada**

- `@replit/codemirror-vim` **6.4.0**, MIT, mantido; keymap Vim para CodeMirror 6.
- `vim-wasm` **0.0.13**, publicado em 2020, ~9 MB — opção legada.
- Angular **22.2.x** (novembro de 2026), Node `^22.22.3 || ^24.15.0 || >=26`; o CLI usa **Vitest + jsdom** por padrão em `ng test`.

**Perguntas e respostas**

1. Q: O que "todos" inclui? (A–D, A–E ou A–F)
   A: **Recomendação aceita: A–F**, com as exclusões declaradas (janelas, buffers múltiplos, terminal, plugins, LSP, completion, digraphs).
2. Q: Como o currículo se organiza?
   A: **(a) pelos grupos A–F**, com dificuldade crescente dentro de cada grupo.
3. Q: Motor Vim?
   A: **(b) CodeMirror 6 + `@replit/codemirror-vim` 6.4.0**, com motor de desafio/validação próprio.
4. Q: Como validar?
   A: **(b) estado final + contagem de teclas e tempo contra um par** definido no desafio.
5. Q: Stack?
   A: **Angular** (não era a recomendação; escolha explícita do usuário).
6. Q: Desktop-only ou responsivo?
   A: **Desktop-first.**

**Decisões**

- D14: Universo completo A–F: fundamentos, operadores/text objects, busca/salto, visual/registradores, macros/marks/folds, ex. — rationale: escolha explícita; o projeto não tem prazo e "tudo" foi pedido.
- D15: Currículo organizado pelos grupos A–F, com dificuldade crescente. — rationale: ensina a gramática do Vim e permite verificar completude por grupo.
- D16: Motor de edição = CodeMirror 6 + `@replit/codemirror-vim` 6.4.0; validação e currículo são código nosso, em TypeScript puro. — rationale: semântica real de Vim sem escrever um editor; o que é nosso fica testável sem DOM.
- D17: Validação = estado final (texto, cursor, seleção) + teclas/tempo contra o par. Não se exige sequência de comandos. — rationale: aceita soluções alternativas corretas e mantém a promessa de feedback objetivo.
- D18: Stack = Angular 22 (standalone + signals) com TypeScript; `ng test` (Vitest + jsdom) para unidade e Playwright para E2E. — rationale: escolha explícita do usuário; runner padrão do Angular 22 evita configuração paralela.
- D19: Desktop-first, mínimo 1024×700, teclado físico; sem layout de toque nesta fase. — rationale: escolha explícita; a mecânica é inteiramente por teclado.

**Adiado**

- Como provar que comandos indistinguíveis pelo resultado (macros, marks, registradores nomeados) foram exercitados — Round 3.
- Estratégia de i18n em Angular (build-time x runtime) — Round 3.
- Esquema do desafio e das chaves de texto — Round 3.
- Chaves e versão da persistência — Round 3.
- CI, acessibilidade detalhada e matriz de navegadores — Round 4.

**Aberto**

- Cobertura real do `codemirror-vim` contra a lista A–F (folds, `Ctrl-v`, `:g`, `:normal`) precisa de um spike.
- Angular 22 em modo zoneless + eventos do CodeMirror: atualização de UI depende de signals explícitos.

## Round 3 — Dados, validação e i18n

**Date:** 2026-11-12

**Perguntas e respostas**

1. Q: Como provar que um comando foi exercitado, se o estado final não o distingue?
   A: **(a) validação por resultado**; o desafio declara o comando-alvo e o par; completude garantida pelo currículo (AC-9), não em runtime.
2. Q: i18n build-time ou runtime?
   A: **(a) runtime**, com dicionário tipado e signal.
3. Q: Esquema do desafio?
   A: **(b) declarativo + `validate(snapshot)` puro opcional**, com `targetCommand` e `par` obrigatórios.
4. Q: Estrutura de telas?
   A: **(a) página única**, com barra lateral de grupos e editor sempre montado.
5. Q: Chaves de persistência?
   A: **Recomendação aceita**: `viming:v1:settings` e `viming:v1:results`, reset pela UI, descarte em versão desconhecida.
6. Q: Onde ficam os textos dos desafios?
   A: **Recomendação aceita**: chaves de i18n no dicionário; módulo do desafio neutro de idioma.
7. Q: O que conta como cobertura suficiente?
   A: **Recomendação aceita**: ≥1 desafio por comando; ≥2 para `d c y` e motions centrais; ≥1 por operação de linha.

**Decisões**

- D20: A validação é exclusivamente por resultado; `targetCommand` é metadado pedagógico e de pontuação, não uma exigência em runtime. — rationale: evita um segundo motor de parsing do Vim; aceita soluções alternativas.
- D21: i18n em runtime (`en.ts`/`pt-BR.ts` tipados + `LanguageService` com signal), sem build por locale. — rationale: AC-5 exige troca sem recarregar; o i18n nativo do Angular não permite.
- D22: Esquema de desafio = objeto declarativo (`initial`, `target`) **ou** predicado puro (`validate`), mais `targetCommand` e `par`. — rationale: legibilidade para o caso comum e flexibilidade para seleção/linha.
- D23: Página única, sem router; CodeMirror permanece montado. — rationale: preserva foco e estado do editor; não há link compartilhável em app local.
- D24: Persistência em `localStorage` com chaves versionadas, reset pela UI e descarte em caso de versão/JSON inválido. — rationale: dado antigo não pode quebrar a UI.
- D25: Textos de desafio em chaves de i18n; teste de paridade de chaves nos dois idiomas. — rationale: evita texto órfão e mantém o módulo de dados neutro.
- D26: Cobertura mínima do currículo: ≥1 por comando, ≥2 para `d c y` e `w b e 0 $ gg G`, ≥1 por operação de linha. — rationale: torna "tudo exercitado" verificável.

**Adiado**

- Ferramentas de lint/formatação, CI, matriz de navegadores, acessibilidade detalhada, documentação pública e licença — Round 4.
- Fluxo de branches/PR e definição de pronto — Round 4.

**Aberto**

- Nenhuma decisão de produto pendente; restam qualidade/operações e a aprovação final.

## Round 4 — Qualidade e operações

**Date:** 2026-11-12

**Fatos verificados**

- `ng lint` no Angular 22 exige um builder; o pacote atual é `@angular-eslint` **22.6.0** (ESLint 10).
- Prettier não vem embutido no Angular CLI.
- A versão vigente da AGPL é a **3.0** (2007); não existe AGPL v4.

**Perguntas e respostas**

1. Q: Estratégia de testes?
   A: **(a) Vitest + jsdom** para motor/componentes e **Playwright** para o fluxo real de teclado.
2. Q: Navegadores no E2E?
   A: **(a) Chromium + Firefox + WebKit.**
3. Q: Lint e formatação?
   A: **(a) `@angular-eslint` 22.6 + Prettier**, TypeScript `strict`.
4. Q: CI mesmo com uso local?
   A: **(b) sem CI**, só verificação local.
5. Q: Acessibilidade mínima?
   A: **Recomendação aceita**: foco no editor, `aria-live`, contraste AA, foco visível, `prefers-reduced-motion`, sem armadilha de teclado.
6. Q: Documentação pública e licença?
   A: **Sim**, documentação bilíngue; licença **AGPL-3.0** ("AGPL atualizada").
7. Q: Fluxo de branches e commits?
   A: **Recomendação aceita**: seguir `.ai-instructions/`.

**Decisões**

- D27: Testes em duas camadas — Vitest/jsdom para o motor puro e componentes, Playwright (Chromium, Firefox, WebKit) para o fluxo real de teclado. — rationale: o que é puro testa rápido; o que depende do navegador é provado no navegador.
- D28: Lint `@angular-eslint` 22.6 + Prettier; TypeScript `strict`. — rationale: `ng lint` funcional e estilo sem discussão.
- D29: **Sem CI nesta fase**, por escolha explícita. A verificação local (lint + testes + build + E2E) substitui o gate. **Conflito registrado:** `.ai-instructions/README.md` exige CI e cita `INSTRUCTIONS_FOR_CI_CD.md`, que não existe; a regra "merge only when CI is green" fica inaplicável. Se o projeto for publicado ou passar a ter CI, esta decisão é superada.
- D30: Acessibilidade mínima obrigatória: foco no editor, resultado por `aria-live`, contraste AA, foco visível, `prefers-reduced-motion`, sem armadilha de teclado. — rationale: o app é 100% teclado; falha de foco inviabiliza o uso.
- D31: Licença **AGPL-3.0**; `LICENSE` na raiz quando o código começar. Se o app for publicado, oferecer link visível para o código-fonte (seção 13 da AGPL). — rationale: escolha explícita; a obrigação de rede só passa a valer com publicação.
- D32: Fluxo do repo: branch por grupo, commits convencionais, `main` como integração, merge `--no-ff`. — rationale: convenção já escrita em `.ai-instructions/`.
- D33: Documentação pública bilíngue (README raiz em inglês + `docs/for_peoples/en|pt-BR`) no mesmo commit. — rationale: política obrigatória do repo.

**Adiado**

- Criação do `LICENSE` e do README público — junto com o primeiro código, fora do kickoff.
- CI — somente se o projeto for publicado.

**Aberto**

- Cobertura do `codemirror-vim` para A–F: spike antes do primeiro desafio.

## Round 5 — Confirmação e aprovação

**Date:** 2026-11-12

**Perguntas e respostas**

1. Q: Quando a validação dispara?
   A: **(a) a cada mudança de estado**, com sucesso assim que o alvo é atingido.
2. Q: O sucesso só vale em modo normal?
   A: **(a) sim**, exige normal mode.
3. Q: Quando o cronômetro começa?
   A: **(a) na primeira tecla.**
4. Q: Idioma inicial?
   A: **(a) idioma do navegador**, com fallback para inglês.
5. Q: Aprovação do spec?
   A: **Aprovado.** "Sigo a recomendação em todas as questões e aprovo o spec."

**Decisões**

- D34: Validação automática a cada mudança de estado; não existe botão de verificação. — rationale: feedback instantâneo é a mecânica do treinador e o Vim não tem "submit".
- D35: O sucesso só é avaliado em normal mode. — rationale: evita concluir no meio da digitação e reforça o reflexo de terminar com `Esc`.
- D36: O cronômetro começa na primeira tecla e para na conclusão. — rationale: mede execução, não leitura da instrução.
- D37: Sem preferência salva, o idioma inicial vem de `navigator.language` (pt* → pt-BR, senão inglês); a escolha persistida vence. — rationale: respeita o usuário sem exigir configuração.
- D38: **`SPEC.md` aprovado pelo usuário em 2026-11-12.** — rationale: confirmação explícita.

**Consequência registrada**

- Como o sucesso exige normal mode, desafios que usam seleção (grupo D) terminam com um operador que consome a seleção ou com `Esc`; alvos de seleção servem para diagnóstico do estado, não para concluir em visual mode.

**Adiado**

- Spike de cobertura do `codemirror-vim` — primeira tarefa do `lead`/`build`.
- Criação de `LICENSE`, README público e `docs/for_peoples` — junto com o primeiro código.
- CI e `INSTRUCTIONS_FOR_CI_CD.md` — apenas se/quando houver publicação.

---

## Open questions
| Question | Why it matters | Owner | Needed by |
| --- | --- | --- | --- |
| Cobertura do `codemirror-vim` para A–F | Lacunas exigem código nosso ou corte de escopo | decisão conjunta | antes do primeiro desafio |
| Conteúdo de `INSTRUCTIONS_FOR_CI_CD.md` | O repo cita um arquivo inexistente; sem CI, a regra de gate fica órfã | usuário | se/quando houver CI |
| CI ao publicar o projeto | A AGPL exige oferta de fonte na interação por rede | usuário | antes de publicar |

## Assumptions
- O site é de uso individual, sem contas, sem ranking e sem dados de terceiros.
- "Apenas local" significa `ng serve` / build estático servido localmente, sem hospedagem.
- O usuário tem Node 22.22.3+ ou 24.15+ disponível, exigência do Angular 22.
- O gerenciador de pacotes é o npm (padrão do Angular CLI); trocar por pnpm é reversível.
- Interface sóbria, sem biblioteca de componentes, com CSS próprio e tokens — reversível.
- O app abre em modo normal do Vim e o editor recebe foco automaticamente.
- Desafios de seleção terminam em normal mode, consumindo a seleção — consequência de D35.

## Encerramento

O kickoff termina com o spec aprovado. Nenhuma decisão de produto permanece em aberto; as três questões restantes são operacionais e não bloqueiam o início da implementação.

Próximo passo: `lead` ou `build` executa `docs/spec/SPEC.md`, começando pelo spike de cobertura do `codemirror-vim` e pelo scaffold Angular 22.

---

## Emendas de implementação (append-only)

Registro cronológico das decisões tomadas durante a construção que ajustaram o plano sem alterar objetivos.

### 2026-11-13 — Cobertura real do motor

- **Folds (`zf zo zc zR`) removidos do universo.** São estado de visualização, não do buffer; a validação por estado final não os observa. Mantê-los exigiria um segundo validador. — rationale: preserva R20 e a simplicidade do contrato de desafio.
- **`:g` removido do universo.** O motor não implementa o pipeline de comando global; `:%s` cobre o uso do currículo. — rationale: evitar reimplementar um parser de range/global dentro do app.
- **`:s`, `:%s`, `:m`, `:t`, `:normal` implementados com `Vim.defineEx`.** O `codemirror-vim` só fornece `:version`. — rationale: fecha o grupo F sem trocar de motor.
- **`it`/`at` mantidos com adaptador próprio.** `findMatchingTag` do motor retorna sempre `null` e `findEnclosingTag` exige árvore sintática; um scanner de tags sem dependência substitui o gancho. — rationale: preserva o currículo de text objects sem adicionar um parser HTML ao bundle.
- **`u`/`Ctrl-r` via `historySeed`.** A história do editor é montada no `applyInitial`, então o desafio continua validando só o estado final. — rationale: mantém D8 e D20.
- **`.` é editorial.** A solução natural usa `repeat`, mas qualquer caminho que alcance o alvo passa. — rationale: não existe verificação de "tecla usada", só de estado.
- **Reset de estado do Vim entre desafios.** `view.setState` não limpa os marcadores do adapter (`cm.marks`) nem o estado pendente; offsets antigos causavam `RangeError` em `recordJumpPosition` e a tecla seguinte era inserida como texto. A correção desanexa marcadores e envia `<Esc>` antes de posicionar o cursor. — rationale: o estado do Vim vive no adapter e sobrevive à troca de desafio.

### 2026-11-13 — Números finais

- Catálogo fechado: **114 comandos**; conteúdo: **124 desafios** (A 45, B 37, C 20, D 11, E 6, F 5).
- Verificação: `tsc --noEmit`, `ng build`, `ng lint` e `ng test` (182 testes) passam; Playwright cobre os 124 alvos em Chromium.

### 2026-11-13 — Endurecimentos da revisão

- **Seleção no alvo é opcional.** `selection` ausente significa "não importa"; `null` explícito exige ausência de seleção. — rationale: a maioria dos desafios valida buffer e cursor; exigir `null` sempre transformaria um detalhe de diagnóstico em falha.
- **Cursor do `historySeed` validado.** O editor posiciona o cursor no texto do seed antes de aplicar a mudança; um cursor que só cabe no buffer final faria `EditorState.create` lançar. `challengeProblems` agora reporta `initial.cursor is outside historySeed.text`. — rationale: falha na autoria, não no runtime.
- **`challengeProblems` nunca lança.** Um módulo de desafio malformado é reportado como inválido em vez de derrubar o registry no import. — rationale: conteúdo é autoral e o app precisa continuar carregando.
- **Aviso de modo só quando o alvo já foi alcançado.** Entrar em insert/visual não é erro; o aviso "termine com `Esc`" aparece só quando o estado, ignorando o modo, já satisfaz o alvo. — rationale: evita ruído durante a edição normal.
- **`parseResults` ignora `__proto__`/`constructor`/`prototype`.** — rationale: `localStorage` é dado não confiável mesmo sendo local.
- **Fallback de storage preserva memória.** Falha de leitura devolve o último estado em memória em vez de zerar. — rationale: com storage bloqueado, o progresso da sessão não pode desaparecer.

### 2026-11-13 — Evidência final

- `npx tsc --noEmit -p tsconfig.app.json` → OK.
- `npx ng lint` → all files pass.
- `npm run format:check` → all matched files use Prettier code style.
- `npx ng test --watch=false` → **191 testes / 7 arquivos** passando.
- `npx ng build` → 601.91 kB inicial (166.30 kB transferidos), sem erro de budget.
- `npx playwright test --project=chromium` → **3/3** (2 básicos + 124/124 alvos solucionáveis).
- `npx playwright test --project=firefox` → **3/3** (idem).
- `npx playwright test --project=webkit` → **3/3** (idem), executado com um desvio de ambiente descrito abaixo.
- **AC-17 fechado nas três engines.**

### 2026-11-13 — WebKit no host Arch (workaround reproduzível)

O bundle WebKit do Playwright é compilado em Ubuntu 24.04 e exige `libicudata/i18n/uc.so.74`, `libxml2.so.2`, `libjxl.so.0.8` e `libbacktrace.so.0`, que o Arch não fornece (icu 78, libxml2.so.16). Sem `sudo`, a solução foi extrair os `.deb` do Ubuntu 24.04 (`libicu74`, `libxml2`, `libbacktrace0`) e o `.rpm` do Fedora 39 (`libjxl 0.8.2`) em `/tmp/opencode/wk1` e injetá-los com `LD_PRELOAD`, que sobrevive ao `LD_LIBRARY_PATH` reescrito pelo wrapper do bundle:

```bash
L=/tmp/opencode/wk1
PRE="$L/icu/usr/lib/x86_64-linux-gnu/libicudata.so.74:\
$L/icu/usr/lib/x86_64-linux-gnu/libicui18n.so.74:\
$L/icu/usr/lib/x86_64-linux-gnu/libicuuc.so.74:\
$L/xml/usr/lib/x86_64-linux-gnu/libxml2.so.2:\
$L/bt/usr/lib/x86_64-linux-gnu/libbacktrace.so.0:\
$L/jxl/usr/lib64/libjxl.so.0.8"
PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1 LD_PRELOAD="$PRE" npx playwright test --project=webkit
```

Nada disso toca o sistema: os artefatos ficam em `/tmp` e o cache do navegador não é modificado. Em Ubuntu/Debian o comando canônico continua sendo `sudo npx playwright install-deps`.



### 2026-11-13 — Feedback de uso: objetivo, grupos, navegação e estatísticas

- **Cursor do objetivo visível.** `goalPreview` divide o texto-alvo no offset do cursor e o `<pre>` desenha um caret piscando (`.goal-caret`). — rationale: o rótulo `line, col` no canto não é lido; sem o caret o usuário não sabe onde o cursor deve terminar.
- **Grupos não encolhem mais.** `overflow: hidden` em `.group` anula o tamanho mínimo automático de um flex item; `flex: 0 0 auto` impede o clipping dos grupos colapsados. A lista do grupo ativo ganhou `max-height: 42vh` com scroll próprio, e o breakpoint de colapso passou de `max-width: 1024px` para `1023px`, preservando duas colunas em 1024×700. — rationale: o grupo ativo alto empurrava os demais para alturas menores que o próprio ícone.
- **Navegação acima do editor.** `.stage-nav` fica entre o painel da tarefa e o editor, com atalhos `Alt+←`/`Alt+R`/`Alt+→` capturados no `document` em fase de captura (mapeados por `event.code`), exibidos em `<kbd>` e anunciados por `aria-keyshortcuts`. — rationale: os botões ficavam abaixo do editor e saíam da tela; a captura impede o vim de ver a tecla e o navegador de navegar no histórico.
- **Conclusão visível onde o usuário está olhando.** Em telas empilhadas o painel de resultado fica abaixo da dobra, então o box do objetivo fica verde com "Objetivo atingido. Desafio concluído." (`task.goalDone`) e âmbar quando o alvo é atingido fora do modo normal. — rationale: feedback imediato de acerto/erro sem rolar a página.
- **Aba de estatísticas.** `buildStats` puro agrega os resultados já salvos (concluídos, tentativas, médias, melhor tempo, menos teclas e progresso por grupo) contando apenas desafios existentes, então ids obsoletos não inflam os números. O diálogo abre ao lado de "Limpar dados", fecha com botão ou `Esc`, devolve o foco ao gatilho e mantém os atalhos Alt inertes enquanto aberto. — rationale: reusa o `localStorage` versionado sem schema novo.
- **Orçamento de estilo do componente revisto** de 8/12 kB para 12/16 kB em `angular.json`. — rationale: o shell concentra o CSS; o aviso não deve disparar por uma feature legítima.

### 2026-11-13 — Evidência da rodada

- `npx tsc --noEmit -p tsconfig.app.json` → OK.
- `npx ng lint` → all files pass.
- `npx prettier --check .` → all matched files use Prettier code style.
- `npx ng test --watch=false` → **206 testes / 8 arquivos**.
- `npx ng build` → 616.77 kB inicial (168.91 kB transferidos), sem aviso de budget.
- `npx playwright test --project=chromium` → **6/6** (5 básicos + 124/124 alvos solucionáveis).
- `npx playwright test --project=firefox` → **6/6**.
- `npx playwright test --project=webkit` → **6/6** (com o shim descrito acima).

---

## Rodada 6 — Redesign da interface a partir do Figma (2026-12-11)

### Contexto levantado antes das perguntas

- **Fonte da verdade:** arquivo Figma `Viming` (`6AYBwPs1M3wUeQzNBHCTL8`), página `0:1`. Frames lidos: `/ Light mode (light mode is default mode)` (`4:8`), `/ Light mode - group expanded` (`18:2`), `/ Light mode - estatísticas` (`18:505`), `/ Dark mode` (`15:279`), `/ Dark mode - group expanded` (`18:274`), `/ Dark mode - estatísticas` (`18:848`), além da grade `columns` (`1:2`).
- **Natureza do arquivo:** wireframe de alta fidelidade em retângulos e texto. Não há biblioteca de componentes, variáveis, estilos publicados nem Code Connect; nenhuma imagem bitmap. Os dois ícones (embaralhar no botão aleatório e tema no topbar) são retângulos vazios e precisam ser desenhados como SVG inline.
- **Base de referência:** todos os frames têm **1280×832**, grade **320 / 640 / 320** e topbar de **64**. O app atual era desktop-first de 1024×700, duas colunas e tema escuro fixo.
- **Estado atual do shell:** `src/app/app.html|ts|css`; tokens em `src/styles.css` (Inter + JetBrains Mono, `color-scheme: dark`); i18n runtime com paridade testada; `StorageService` versionado (`viming:v1:settings`, `viming:v1:results`); `app.spec.ts` e `e2e/basic.spec.ts` amarrados ao layout antigo (`.task-panel`, `.editor-shell`, marca, `1 de 124`).
- **O que o design remove:** marca/tagline, badges de comando e par, dica, ajuda do objetivo, deltas contra o par, melhor resultado, tentativas e selo de concluído no painel de resultado; contadores por grupo e marca de concluído na sidebar; cartão "Concluídos", destaques (mais rápido/menos teclas) e mensagem de estado vazio no diálogo; botão visível de fechar o diálogo.
- **O que o design acrescenta:** alternador de tema, barra "Desafio: …", linha de status "Edite a entrada abaixo…", editor de 544×300 com rótulo "Buffer", coluna "Resultados" com três cartões, diálogo de 720×517 com faixa de 48px, percentual + contagem, três cartões e progresso por grupo.

### Perguntas e respostas

| #   | Pergunta                                                                 | Resposta do usuário                                       |
| --- | ------------------------------------------------------------------------ | --------------------------------------------------------- |
| 1   | Como mapear título grande, subtítulo e barra "Desafio:"?                 | "Grupo A" literal + título do desafio + instrução (`taskKey`) |
| 2   | Remover dica, badges e ajuda do objetivo?                                | Remover tudo; dados ficam no modelo                       |
| 3   | Como sinalizar acerto e "falte Esc" sem selo nem deltas?                  | Linha de status vira o anúncio (`aria-live`) + verde na caixa |
| 4   | Conteúdo do chip da lista e estados de concluído/atual?                   | Chip = comando-alvo; concluído invertido; atual com borda |
| 5   | Como adaptar a grade fixa de 1280 ao mínimo de 1024?                      | 3 → 2 → 1 colunas                                          |
| 6   | Como entregar Source Serif 4 e Fragment Mono?                             | Self-host de woff2 subset em `public/fonts`                |
| 7   | Como implementar o tema, já que "light mode is default"?                  | Claro por padrão, escolha persistida, sem seguir o SO      |
| 8   | Como fechar o diálogo sem botão no frame?                                 | ✕ na faixa de 48px + `Esc`                                 |
| 9   | Os botões de navegação mostram só o atalho?                               | Só o atalho visível, ação em `aria-label`/`title`          |

Todas as respostas coincidiram com a recomendação apresentada.

### Decisões da rodada

- **D39 — O Figma é a fonte da verdade da interface.** Onde o design mostra algo diferente do app atual, o design vence; onde o design é silencioso, a decisão é registrada aqui e entra na spec. — rationale: instrução explícita do usuário ("o design é quem manda e tem a palavra final"), inclusive nas remoções.
- **D40 — Título grande literal `Grupo {letra}`, subtítulo = título do desafio, barra = instrução.** O texto de 40 caracteres da barra é a instrução (`taskKey`), não o título; repetir o título ali seria ruído. — rationale: é a leitura que não duplica copy e preserva a hierarquia do frame.
- **D41 — Dica, badges de comando/par e ajuda do objetivo saem da UI.** `targetCommand`, `par` e `hintKey` continuam obrigatórios no modelo e nos testes de completude. — rationale: o frame não os tem; o par continua visível no cartão "Par" e nos testes.
- **D42 — Resultados com três cartões e nenhum delta.** Saem `keystrokesDelta`, `secondsDelta`, `best`, `attempts` e o selo `pass`; fica `Teclas`, `Tempo`, `Par`. — rationale: o frame mostra exatamente três cartões; a comparação com o par deixa de ter superfície.
- **D43 — Acerto e "falte Esc" pela linha de status.** `editor.statusIdle` / `statusDone` / `statusMode` ocupam a linha acima do editor, que é `aria-live="polite"`; a caixa do objetivo recebe o verde pastel (`--result-1`) quando concluída e o aviso de modo é só texto. — rationale: mantém o feedback onde o olho está, sem inventar cor fora da paleta e sem depender de cor como único canal.
- **D44 — Lista de desafios: chip = `targetCommand`; concluído = chip invertido; atual = `inset 0 0 0 2px` + `aria-current`.** Contadores por grupo saem (progresso fica no diálogo). Dificuldade continua como cinco quadrados de 4×4. — rationale: o frame reserva 64×24 para um glifo de 12px e cinco quadrados; o comando é o conteúdo útil e evita uma trilha sem leitura de progresso.
- **D45 — Responsivo em três faixas.** ≥1280: 320/640/320. 1024–1279: sidebar 320 + centro fluido, com os três cartões de resultado em faixa horizontal sob o editor e o título "Resultados" mantido. <1024: tudo empilhado (sidebar → centro → resultados). — rationale: preserva o desenho em 1280 sem abandonar a promessa de 1024×700.
- **D46 — Fontes self-hosted.** `public/fonts` com Source Serif 4 (Light 300, Regular 400, Black 900) e Fragment Mono (400), woff2 `latin` + `latin-ext`, `@font-face` com `font-display: swap` e fallbacks `Georgia, serif` / `ui-monospace, monospace`. — rationale: fidelidade tipográfica sem requisição de terceiros em runtime (AC-1/AC-2).
- **D47 — Tema claro por padrão, persistido, sem flash.** `settings.theme: 'light' | 'dark'` (ausente = claro); script inline no `<head>` lê `viming:v1:settings` e aplica `data-theme` antes do primeiro paint; `color-scheme` acompanha o tema. Não segue `prefers-color-scheme`. — rationale: o frame declara o claro como padrão; o flash de tema seria pior que não ter alternador.
- **D48 — Diálogo: ✕ na faixa + `Esc`, fundo desfocado, altura pelo conteúdo.** Mantém foco inicial no ✕, devolução ao gatilho, atalhos Alt inertes e clique no fundo inerte. — rationale: o frame reserva 48px de faixa sem conteúdo; é o lugar natural do fechar, e clicar em `div` não focável viola as regras de acessibilidade já adotadas.
- **D49 — Navegação só com o atalho visível.** `ALT + ←`, `ALT + R`, `ALT + →` em 12px; `aria-label`/`title` com a ação; `aria-keyshortcuts` preservado; captura global no `document` inalterada. — rationale: fidelidade ao frame sem perder acessibilidade.
- **D50 — Estados não desenhados seguem a paleta existente.** Foco `2px solid var(--focus)`; hover sobe um degrau neutro (`#e0e0e0` / `#4a4a4a`); desabilitado usa `opacity: .45` e `cursor: not-allowed`; grupo ativo recebe `inset 0 0 0 2px var(--border)` no tile; idioma selecionado usa `#000` + texto branco + borda branca de 1px; toast e aviso de armazenamento viram uma faixa neutra abaixo do topbar (`--surface` / `--surface-2`), sem verde ou âmbar. — rationale: nenhuma cor nova; tudo derivado dos tokens do arquivo.
- **D51 — Estado vazio das estatísticas sem mensagem.** Sem resultados: `0%`, `0 de 124 desafios`, `0` tentativas, médias `—` e linhas de grupo `0/N` com barra em 0%. — rationale: o frame não tem estado vazio; zeros honestos são melhores que um texto inventado.
- **D52 — `Stats` mantém os campos agregados.** `fastest` e `fewestKeys` continuam sendo calculados e testados em `stats.ts`, apenas sem superfície. — rationale: remover cálculo e testes seria mudança de motor sem ganho; o custo é zero.

### Normalizações declaradas (desvios intencionais do pixel)

O arquivo é um wireframe; quatro medidas não são consistentes entre si e foram normalizadas para o sistema abaixo. Nenhuma altera a leitura do desenho:

1. Topbar: botões a 22px do topo (24px de altura) e 17px de padding à direita → **centralizados verticalmente, padding lateral 16px**.
2. Diálogo: título e cartões em `x+16`, lista de grupos em `x+21` → **tudo em `x+16`**, com as barras alinhadas à direita em 688px.
3. `Estatuísticas` no claro é `#d9d9d9` e `Limpar dados` é `#ebebeb`; no escuro os dois aparecem em `#404040` → **tons preservados no claro, unificados em `#404040` no escuro**.
4. Textos de exemplo ("Desafio X", "xxxx", "3/45" em todos os grupos, "5" tentativas, "Exemplo") → **placeholders**, substituídos por dados reais e i18n.

### Consequências assumidas

- **Progresso por grupo some da sidebar.** O único lugar com progresso passa a ser o diálogo. Aceito pela decisão D44; a trilha continua navegável e o concluído continua marcado no item.
- **Sem dica.** Desafios com `hintKey` deixam de ter superfície de ajuda.
- **Sem deltas contra o par.** `compareToPar` continua existindo para os testes, mas o usuário não vê "acima/abaixo do par".
- **Fonte binária no repositório.** Quatro woff2 novos em `public/fonts` (~60–120 kB no total, subset latin + latin-ext).
- **CSS do componente cresce.** O shell concentra topbar, três colunas, diálogo e dois temas; o orçamento de estilo precisa ser revisto em `angular.json` na implementação.

### Verificação exigida para a emenda

- Geometria em 1280×832: topbar 64, colunas 320/640/320, centro útil 544, editor 544×300, cartões de resultado 224×54, diálogo 720 de largura com faixa de 48.
- Tokens: cada cor do §7.5 do `SPEC.md` presente nos dois temas; nenhuma cor fora da tabela (exceto `transparent`).
- Tema: claro na primeira visita, persistência em `viming:v1:settings`, `data-theme` aplicado antes do paint, `Esc`/toggle sem recarregar.
- Remoções: ausência de `app.title`, badge de comando, dica, delta, melhor, tentativas, selo, contadores por grupo, cartão "Concluídos" e destaques — cobertas por teste, não só por inspeção.
- Diálogo: percentual + `n de m desafios`, três cartões, progresso por grupo, ✕ e `Esc`, foco inicial/devolvido, atalhos inertes.
- Responsivo: 1280×832, 1024×700 e 1280×800 sem corte de grupos e com a navegação visível.
- `ng lint`, `npx tsc --noEmit -p tsconfig.app.json`, `ng test`, `ng build`, Playwright nas três engines.

### Aprovação

Emenda encaminhada para aprovação em 2026-12-11. A base aprovada em 2026-11-12 permanece válida fora dos pontos supersedidos (D40–D53 e §7.4/§7.5 do `SPEC.md`).

---

## Aprovação da emenda de design (2026-12-11)

A emenda foi apresentada ao usuário com o estado final do `SPEC.md` (status da
emenda, R23–R29, AC-24–AC-35 e D39–D53) e **aprovada sem ressalvas**.

- **Resposta do usuário:** "Aprovar como está".
- **Efeito:** o `SPEC.md` passa a **aprovado — emenda de design 2026-12-11**. A
  base de 2026-11-12 continua válida fora dos pontos supersedidos (R16 → R25,
  marca/tagline, tema escuro fixo, fontes Inter/JetBrains Mono, §7.4/§7.5
  anteriores).
- **Correções feitas na revisão final, antes da aprovação:** AC-11 deixou de
  afirmar "diferença para o par" (conflitava com AC-28 e com a supersessão de
  R16); a tabela de arquitetura passou a listar o tema entre os dados
  persistidos; removida uma linha em branco dupla antes do §8.
- **Execução:** a implementação é do `build`/`lead`, usando `docs/spec/SPEC.md`
  como fonte de escopo e aceitação.

---

## Errata 1 da emenda de design (2026-12-11)

Encontrada na primeira revisão de implementação, antes de qualquer código
escrito. A lista de chaves a remover do §7.2 conflitava com a própria copy
adotada:

- **`task.reachGoal`** é a instrução de **todos** os desafios (`define.js` fixa
  `taskKey: 'task.reachGoal'`), e a barra `Desafio:` renderiza exatamente esse
  texto (D40). Remover a chave exibiria a string crua `task.reachGoal` na tela.
  → **permanece**.
- **`task.goalDone`** é a copy literal "Objetivo atingido. Desafio concluído."
  exigida para a linha de status. → **permanece**.
- **`task.goal`** não tem mais superfície (o rótulo do desenho é
  `Objetivo (line X, col Y)`) e é substituída por **`task.goalLabel`** com
  interpolação `{line}`/`{col}`.
- Chaves novas declaradas: `task.bar` (`Desafio: {instruction}`),
  `editor.statusIdle`, `editor.buffer` (`Buffer`) e `header.theme`.
- A lista de remoção passa a ser explícita (sem curingas `task.goal*`), para não
  haver dúvida sobre `task.goalDone`.

Nenhuma decisão de produto muda: D40 e AC-35 continuam válidos, agora sem
contradição. Registrado em §7.2 e no change log do `SPEC.md`; a spec segue
aprovada.

---

## Adendo à errata 1 (2026-12-11, revisão do shell)

Ao revisar o shell implementado, mais quatro chaves revelaram superfície e
foram mantidas, e uma chave nova foi declarada:

- **`task.goal`** — rótulo reserva da caixa do objetivo quando o desafio não tem
  alvo textual (desafios com `validate`).
- **`common.group`** — o título do palco é `{{ t('common.group') }} {letra}`
  (`Grupo A`), exatamente como D40 pede.
- **`common.challenge`** — `aria-label` da navegação anterior/reiniciar/próxima.
- **`nav.completed`** (nova) — rótulo do item concluído na sidebar e no
  `aria-label` do botão; a chave antiga `result.pass` continua removida.
- `editor.label` sai; o `aria-label` do editor usa `editor.buffer`.

Lista final de remoções (§7.2): `app.title`, `app.tagline`, `header.statsOpen`,
`task.title`, `task.command`, `task.par`, `task.parValue`, `task.goalHint`,
`task.noGoal`, `task.hint`, `task.showHint`, `task.hideHint`, `editor.label`,
`editor.help`, `result.idle`, `result.pass`, `result.keystrokesDelta`,
`result.timeDelta`, `result.best`, `result.bestValue`, `result.attempts`,
`stats.eyebrow`, `stats.completed`, `stats.fastest`, `stats.fewestKeys`,
`stats.empty`, `nav.progress`, `common.difficulty`, `hint.generic`.

O teste de completude não exige `hint.generic` no dicionário — `hintKey` segue
como metadado do desafio, sem superfície (D41).

---

## Errata 2 — tokens de estado (2026-12-11, revisão de código)

A revisão encontrou cores literais no CSS de estados (`#000`/`#fff` no idioma
selecionado e no ✕, `#e0e0e0`/`#4a4a4a` no hover), o que contrariava AC-25
("nenhuma cor fora da tabela"). Em vez de abrir exceção, quatro tokens entram
na tabela do §7.5:

| Papel | Token | Claro | Escuro |
| --- | --- | --- | --- |
| Hover neutro | `--hover` | `#e0e0e0` | `#4a4a4a` |
| Idioma selecionado (fundo) | `--selected-bg` | `#000000` | `#000000` |
| Idioma selecionado (texto/borda) | `--selected-fg` | `#ffffff` | `#ffffff` |
| Texto sobre a faixa do diálogo | `--on-head` | `#ffffff` | `#ffffff` |

O CSS do shell e o do editor não podem mais conter cor literal alguma — só
`var(--token)` e `transparent`. AC-25 passa a valer sem exceção além de
`transparent`, e o teste de e2e/grep pode cobrar isso.

---

## Errata 3 — ajustes de layout (2026-12-14)

### Pedido do usuário

> Mudanças: botões devem seguir a altura do figma, mas a largura deve ser
> responsiva ao texto que está dentro dele, com um padding padrão para os lados.
> Atualmente muitos textos estão vazando dos botões na barra de cima. O texto do
> desafio está sumindo ao invés de quebrar a linha. A altura do buffer deve ser
> apenas o suficiente para caber o exercício + padding, está desnecessariamente
> grande. Border deve ser collapse e todas internas. Está faltando as cores dos
> resultados, além da divisória que separa essa coluna da coluna central. No
> botão de idiomas, o selecionado deve ter a cor #AFAFAF, com uma borda preta, e
> o não selecionado deve ter cor D9D9D9 sem borda. A linha logo abaixo do grupo
> na coluna central deve ser Tecla: dado vindo do exercício.

### Perguntas de esclarecimento e respostas

| # | Pergunta | Resposta do usuário |
| --- | --- | --- |
| 1 | "Border deve ser collapse e todas internas" — a qual área se refere? | "Onde tiver borda." |
| 2 | Cor do texto do selecionado e comportamento no tema escuro? | "selecionado #000 não selecionado #333" (fundos no escuro) |
| 3 | Altura do buffer em exercícios longos? | "cresce até um máximo e rola internamente." |
| 4 | `Tecla: dado vindo do exercício` é `targetCommand`? O título sai do palco? | "Não, o título continua, peço desculpas, use Exercício: ao invés de Teclas:" |
| 5 | Padding lateral padrão dos botões? | "12px" |

Confirmação final: "Sim, confirmo, registre no spec as decisões" (2026-12-14),
incluindo a exceção da moldura de 2px do editor e a perda de contorno externo
dos painéis de grupo/item.

### Decisões registradas

- **D55 — Botões de ação com largura pelo texto.** Altura fixa do Figma (topbar
  24px, aleatório 48px, navegação 32px, tema/✕ 24px), `width` responsiva ao
  texto e `padding` lateral padrão de 12px. Saem as larguras fixas de 93px,
  107px, 48px, 256px e 150px. — rationale: era a causa do vazamento de texto no
  topbar.
- **D56 — Barra `Desafio:` com quebra de linha.** Largura 544px, altura mínima
  37px, `white-space: normal` e crescimento vertical; sem `ellipsis`, `nowrap`
  ou `overflow: hidden`. — rationale: o texto do desafio não pode sumir.
- **D57 — Editor com altura pelo conteúdo.** Legenda (18px) + bordas (4px) +
  linhas do exercício + padding; cresce até o teto de 300px e, acima de 278px de
  buffer, rola internamente. A altura fixa de 300px sai. — rationale: exercícios
  curtos não precisam de área vazia.
- **D58 — Bordas colapsadas e apenas internas.** Colunas usam divisórias
  internas (sidebar↔palco e palco↔resultados); painéis de grupo e de item não
  têm contorno externo, só a divisória interna entre tile/chip e painel; o
  diálogo perde a borda externa. Exceção preservada: a moldura de 2px do editor,
  que é estrutura explícita do Figma. — rationale: resposta "onde tiver borda" e
  confirmação do usuário.
- **D59 — Resultados coloridos e divisória da coluna.** Cartões 1/2/3 recebem
  `--result-1`, `--result-2` e `--result-3`; `gap` 0 com divisórias internas de
  1px entre cartões (verticais no desktop, horizontais na faixa de 1024–1279); a
  coluna de resultados ganha divisória interna à esquerda que a separa do palco.
  — rationale: pedido explícito do usuário.
- **D60 — Cores do seletor de idioma.** Claro: selecionado fundo `#AFAFAF`,
  texto `var(--text)` (`#000`) e borda de 1px `var(--border)` (`#000`); não
  selecionado fundo `#D9D9D9` (`--control`) sem borda. Escuro: selecionado fundo
  `#000`; não selecionado `#333` (`--control`); texto `--text` e borda `--border`.
  `--selected-bg` passa a `#afafaf` no claro e `#000000` no escuro;
  `--selected-fg` é removido. — rationale: pedido do usuário + resposta do item 2.
- **D61 — Linha `Exercício: {título}`.** A linha logo abaixo de `Grupo {letra}`
  usa a nova chave `task.exercise` (`Exercício: {title}` em pt-BR, `Exercise:
  {title}` em inglês) e mantém o título do desafio. — rationale: esclarecimento
  do usuário no item 4.
- **D62 — Errata confirmada.** O usuário confirmou o plano e as decisões em
  2026-12-14; D55–D61 passam a valer e supersedem as medidas/layout
  correspondentes do §7.4/§7.5 anteriores.

### Escopo da errata

- `SPEC.md`: §7.2 (copy e chave `task.exercise`), §7.4 (topbar, sidebar, palco,
  resultados, diálogo), §7.5 (tokens, tipografia, métricas, estados),
  AC-24/AC-25/AC-28/AC-29, novos AC-36–AC-41, D55–D62 e change log.
- Implementação e verificação (`prettier`, `tsc`, `lint`, `ng test`, `ng build`,
  Playwright) ficam para o `build`/`lead`; a documentação visual em
  `docs/design/design.md` deve ser atualizada junto com o código.

---

## Errata 4 — ajustes finos de layout (2026-12-14)

### Pedido do usuário

> Desafio: Edite o buffer com teclas do Vim até ele ficar igual ao objetivo.
> ficou deslocado pra esquerda, deve ser alinhado a esquerda com os outros
> elementos. Os blocos do resultados ficaram todos colados, respeite o
> espaçamento imposto no figma. O botão de idioma selecionado fica menor que o
> não selecionado por algum motivo, ele deve ser sempre do mesmo tamanho, por
> isso borda é interna, para que ela justamente não deixe o com borda maior do
> que o sem borda, apesar de que agora ocorre o contrário disso.

### Decisões registradas

- **D63 — Barra `Desafio:` alinhada ao conteúdo do palco.** O texto da barra
  passa a começar no mesmo x do título, subtítulo, status e moldura do editor
  (`padding` horizontal zero), mantendo a quebra de linha e o crescimento
  vertical. — rationale: o texto estava deslocado em relação aos demais
  elementos do palco.
- **D64 — 8px entre os cartões de resultado.** Os cartões mantêm as cores
  `--result-1/2/3`, sem contorno externo e sem divisórias entre si; o intervalo
  vertical (e horizontal na faixa de 1024–1279) volta a ser 8px, como no Figma.
  A divisória da coluna de resultados em relação ao palco é preservada. —
  rationale: os blocos estavam colados desde a errata anterior.
- **D65 — Segmentos de idioma do mesmo tamanho com borda interna.** O seletor
  usa duas colunas iguais (`inline-grid` + `1fr`), então os dois segmentos têm
  sempre a mesma largura e altura; a borda de 1px `--border` do selecionado é
  desenhada por dentro (`box-shadow: inset`), sem alterar a caixa, e o não
  selecionado não tem borda. — rationale: o selecionado aparentava ficar menor
  que o não selecionado por causa da largura variável do texto e da borda.
- **D66 — Escopo.** Atualiza `SPEC.md` (§7.4, §7.5, AC-28/AC-37/AC-39/AC-40,
  D63–D65, change log), `docs/design/design.md`, `e2e/basic.spec.ts` e o CSS do
  shell; verificação local com `prettier`, `tsc`, `lint`, `ng test`, `ng build`
  e Playwright (Chromium + Firefox; WebKit bloqueado pelo ambiente).

---

## Errata 5 — barra transparente no escuro (2026-12-14)

> Challenge: Edit the buffer with Vim keys until it matches the goal. no modo
> escuro está com um background #000, deve ser transparente

- **D67 — Barra `Desafio:` transparente no tema escuro.** O token `--bar` passa
  a `transparent` em `[data-theme="dark"]`; o tema claro mantém `#ffffff`. —
  rationale: pedido explícito do usuário para a barra sumir no fundo escuro.
- Atualiza `src/styles.css`, `src/app/app.css` (sem mudança necessária: usa
  `var(--bar)`), `docs/design/design.md`, `SPEC.md` (§7.5, D67, change log) e o
  e2e do tema (AC-40). Verificação local com `prettier`, `tsc`, `lint`,
  `ng test`, `ng build` e Playwright Chromium + Firefox.

---

## Errata 6 — app preso ao viewport (2026-12-14)

> Por fim: a coluna 1 (a dos groups) não deve se extender além do máximo de
> altura do monitor. Conteúdo pra fora disso deve ser exibido ao scrollar a
> coluna. Todo o programa deve caber no width e height do monitor

- **D68 — App preso ao viewport, com rolagem interna nas colunas.** O host
  ocupa `100dvh` e `overflow: hidden`; a topbar fica fixa em 64px e o layout
  preenche o restante. Sidebar, palco e resultados rolam verticalmente por
  dentro (a sidebar reserva o padding direito para o gutter da barra de rolagem
  e mantém os 256px de conteúdo). Abaixo de 1024, o layout empilhado rola como
  um todo dentro do viewport, sem scroll no documento. — rationale: pedido
  explícito do usuário; a coluna de grupos estourava a altura do monitor e
  empurrava a página.
- Atualiza `src/app/app.css`, `e2e/basic.spec.ts` (AC-42), `docs/design/design.md`,
  `SPEC.md` (§7.4, §7.5, AC-34/AC-42, D68, change log). Verificação local com
  `prettier`, `tsc`, `lint`, `ng test`, `ng build` e Playwright Chromium +
  Firefox; WebKit bloqueado pelo ambiente.

---

## Rodada 7 — Entrega: CI/CD, tag e Vercel (2026-12-15)

> "Vamos montar um plano de ação com spec. Concordo com o contexto resultante
> da skill, porém, o deploy atual é via vercel que já automaticamente sobe o
> site. Como podemos fazer para que antes da vercel fazer o deploy por conta
> própria, as validações de ci/cd sejam executadas? Como também só triggar a
> vercel em novas tag/versões fechadas?"

### Contexto levantado antes das perguntas

**Auditoria do repositório (`@aii-audit`, 2026-12-15).** `aii check` → `ok`,
exit 0; versão instalada 3.0.0 = tag `v3.0.0` do pack; os 12 arquivos gerenciados
batem com o lock e com a tag. Resultado das 46 checagens: **14 violações
`must`**, **1 risco**, **11 pass**, **20 n/a**; 9 itens manuais. Sem delta de
pack.

| Família | Achados aceitos como escopo desta entrega |
| --- | --- |
| AII-DOC | DOC-01 README sem switcher/H1; DOC-02 sem `## Installation`/`## Stack`; DOC-03 `docs/for_peoples` no lugar de `docs/human_guide`; DOC-07 sem `docs/dependencies.md`; DOC-08 `design.md` no lugar de `DESIGN.md` com `## Figma`/`## Decisions` |
| AII-LIC | LIC-01 `LICENSE` diferente do template; LIC-02 README sem a frase canônica; LIC-03 `package.json` sem `"license"` |
| AII-ENV | ENV-02 `.gitignore` sem `.env`/`.env.*` |
| AII-CI | CI-01 nenhum workflow |
| AII-TEST | TEST-04 sem gate de cobertura; TEST-05 comando de teste não citado no guia; TEST-01 (risco) 3 specs sem contraparte de fonte |
| AII-DEP | DEP-02 25 declarações flutuantes sem inventário que aprove |
| AII-COMMIT | COMMIT-01 `0c392d9 First Commit` fora do formato (histórico não é reescrito) |

**Como a Vercel publica hoje (fatos, não suposição).**

- A integração Git "deploy every push by default"; produção é criada a cada
  merge na branch de produção (`main`). Fonte:
  `vercel.com/docs/git` e `vercel.com/docs/git/vercel-for-github` (lidos em
  2026-12-15).
- Não existe gatilho por tag nem espera por checks do GitHub na integração.
- `git.deploymentEnabled` aceita `false` global ou mapa por branch (minimatch) e
  desliga o deploy automático. Fonte:
  `vercel.com/docs/project-configuration/git-configuration`.
- O caminho oficial para "validar antes de publicar" é GitHub Actions com
  `vercel pull --yes --environment=production`, `vercel build --prod` e
  `vercel deploy --prebuilt --prod`, lendo `VERCEL_TOKEN`, `VERCEL_ORG_ID` e
  `VERCEL_PROJECT_ID` dos secrets. Fonte:
  `vercel.com/docs/cli/deploying-from-cli#deploying-from-a-ci/cd-pipeline`.

**Estado do repositório.** Sem `.github/workflows`, sem `vercel.json`, sem
`.vercel/`, sem `coverageThresholds`. O alvo `test` usa
`@angular/build:unit-test`, cujo schema aceita `coverage`,
`coverageReporters` e `coverageThresholds` (statements, branches, functions,
lines). Remote público em `github.com:georgejrdev/viming`. Node em
`.tool-versions` (24.22.2), que o `setup-node` não lê — a versão precisa ser
extraída em um passo.

**Conflito com a spec vigente.** §10 e D11/D29 declaram "sem deploy" e "sem
CI nesta fase". A publicação já acontece, então a spec estava desatualizada;
esta rodada supersede as duas decisões.

### Perguntas e respostas

| # | Pergunta | Resposta | Efeito |
| --- | --- | --- | --- |
| 1 | Como a produção passa a ser publicada? | Actions publica na tag | `git.deploymentEnabled: false`; só o `release.yml` em `v*` chama a Vercel |
| 2 | Preview deployments continuam? | Sem previews | Nenhum deploy antes da tag |
| 3 | Deploy direto ou promovido? | `--prod` direto | Sem `--skip-domain`/`promote` |
| 4 | Como provar que a tag passou? | Release roda o gate | `npm run ci` no job da tag |
| 5 | De onde vem a versão? | `package.json` + tag anotada | `chore(release)` valida igualdade |
| 6 | Gate de cobertura? | Medir e fixar 80% | `coverageThresholds`; testes sobem, limite não desce |
| 7 | Escopo da entrega? | Audit + CI/CD juntos | 14 violações e pipeline na mesma entrega, com commits por tipo |
| 8 | Onde roda o E2E? | 3 browsers no PR e na tag | Job `e2e` com `needs: quality` |

### Decisões da rodada

- **D69 — Deploy só por tag, a partir do GitHub Actions.** `vercel.json` com
  `git.deploymentEnabled: false`; o único caminho para produção é o
  `release.yml` em `push: tags: ['v*']`, que roda o gate e executa
  `vercel deploy --prebuilt --prod`. Supersede D11 (execução local) e D29 (sem
  CI). — rationale: a integração Git da Vercel não espera checks nem dispara por
  tag; tirar o deploy dela é a única forma de garantir ordem.
- **D70 — Sem preview deployments.** Nenhum push cria deployment, nem de
  preview. — rationale: o pedido é publicar só em versão fechada; preview
  reintroduziria o caminho que se quer fechar.
- **D71 — Publicação direta com `--prod`, sem `--skip-domain`/`promote`.**
  — rationale: site estático com rollback imediato na Vercel; a promoção
  adicionaria um passo cujo risco é baixo.
- **D72 — O release roda `npm run ci` de novo, em vez de consultar check runs.**
  — rationale: autocontido, sem token extra e sem depender de a CI ter rodado
  no commit exato da tag.
- **D73 — Versão no `package.json`, commit `chore(release): vX.Y.Z`, tag
  anotada em `main` e release que falha quando divergem.** — rationale: é o
  fluxo de release do pack; a tag nunca publica um commit não validado.
- **D74 — Cobertura fixada em 80 para statements, branches, functions e lines
  no `angular.json`.** — rationale: fecha AII-TEST-04; o limite não desce para
  o build passar. Se a cobertura atual estiver abaixo, sobem os testes.
- **D75 — E2E em Chromium, Firefox e WebKit no PR e na tag, em job separado
  com `needs`.** — rationale: mantém a cobertura de engines atual sem atrasar o
  gate rápido.
- **D76 — A entrega cobre as 14 violações do audit e o pipeline, em commits por
  tipo.** — rationale: fecha a dívida de doc, licença, env e CI de uma vez, com
  histórico convencional.
- **D77 — O site publicado linka o repositório (AGPL §13).** — rationale:
  publicar ativa a obrigação de oferecer o código-fonte; o risco já estava
  previsto em §12 e agora é requisito.
- **D78 — `npm run ci` é o comando único de verificação, local e no CI.**
  — rationale: um comando documentado; o CI chama o script do projeto, não
  reimplementa os passos.

### Consequências assumidas

- **Sem preview por PR.** Revisão de UI passa a depender do build local ou do
  job de CI; não há URL pública antes da tag.
- **Deploy acoplado ao GitHub Actions.** Se o job do release falhar após o build,
  não existe publicação parcial: o deploy é o último passo.
- **Build duplicado.** `vercel build --prod` roda o build de novo no runner; o
  custo é ~1 min por release e o artefato publicado é o mesmo que passou pelo
  gate.
- **Vercel deixa de reportar checks nos PRs.** A proteção passa a ser
  inteiramente do GitHub Actions e da branch protection.
- **Primeira tag provavelmente falha de propósito.** `package.json` está em
  `0.0.0`; o `chore(release)` precisa subir a versão antes da tag `v0.1.0`.
- **AGPL passa a valer de fato.** O link de código-fonte é requisito de
  publicação, não promessa futura.

### Verificação exigida para a emenda

AC-43 a AC-52, em especial: AC-43 (push não cria deploy), AC-47 (tag divergente
falha antes do deploy), AC-48 (`--prebuilt --prod` é o único caminho de
produção), AC-49 (gate de 80) e AC-51 (link de código-fonte).

### Questões abertas desta rodada

- Cobertura real da suíte hoje — medir em `npm run ci` antes de ligar o gate.
- Número da primeira tag — sugestão `v0.1.0`.
- `VERCEL_ORG_ID`/`VERCEL_PROJECT_ID` e os três secrets — `vercel link` local e
  GitHub Secrets; o repositório não tem `.vercel/project.json`.

### Aprovação

**Aprovada em 2026-12-15** — confirmação explícita do usuário: "aprovo". D79
registrada em `SPEC.md`; D69–D78 passam a valer e a emenda sai de "proposta" no
cabeçalho. As três questões abertas da rodada (cobertura medida, número da
primeira tag, IDs e secrets da Vercel) continuam abertas e são de execução, não
de decisão.

---

## Rodada 8 — E2E informativo e a corrida do prompt do vim (2026-12-16)

> Síntese do pedido do usuário: decidir como fechar a entrega diante da
> instabilidade cross-browser nos desafios de prompt do vim (`:`, `/`, `?`) —
> manter ou não o E2E nas três engines como gate de entrega e release.

### Evidência

**Trecho da execução do `e2e` (Chromium):**

```text
key :
focusin INPUT
key s (INPUT)
key / (INPUT)
removed DIV (cm-panels)
key f target=BODY
```

**Casos que falharam:**

| Caso | Sequência |
| --- | --- |
| C2 | `?beta<Enter>` |
| C3 | `/aa<Enter>nn` |
| C4 | `/aa<Enter>nnN` |
| F1 | `:s/foo/baz/<Enter>` |

- Falha intermitente: **2 de 4 execuções completas consecutivas**.
- O teste original com `waitForTimeout(120)` fixo falhou do mesmo modo.
- **Chromium:** as teclas vazadas entram como texto literal (`/foo/baz/`, modo `insert`).
- **Firefox:** o buffer fica inalterado.
- **Impacto para o usuário:** comando perdido quando o painel `<input>` é
  removido no meio da sequência; não há perda de dados.

### Caminho de investigação

- **Hipótese: falta de coverage provider** — rejeitada. A cobertura foi medida em
  2026-12-16: 89,9 / 80,15 / 87,84 / 93,97 (statements / branches / functions /
  lines).
- **Hipótese: espera fixa curta demais** — rejeitada. O mesmo teste, com
  `waitForTimeout(120)`, foi reproduzido com a mesma falha.

### Decisões da rodada

- **D80** — O job `e2e` continua no `ci.yml` em `pull_request` e `push` em `main`, com Chromium, Firefox e WebKit, mas não é check obrigatório e não bloqueia o release; `release.yml` não tem `e2e` e o `deploy` depende só de `quality` (`npm run ci`). — rationale: defeito pré-existente do app, não introduzido nesta entrega: os desafios de prompt do vim (`:`, `/`, `?`) abrem um `<input>` dentro do editor e o painel é removido no meio da sequência; o foco cai em `document.body` e as teclas seguintes se perdem. A falha apareceu em 2 de 4 execuções completas consecutivas (C2 `?beta<Enter>`, C3 `/aa<Enter>nn`, C4 `/aa<Enter>nnN`, F1 `:s/foo/baz/<Enter>`); o teste original com `waitForTimeout(120)` fixo falhou do mesmo modo. O gate confiável de release é `npm run ci`.
- **D81** — `beginReset()` fecha sincronamente o gate de teclado em `selectChallenge`; teclas digitadas durante a troca são capturadas em buffer e reexecutadas depois do reset, e `data-vim-ready` expõe o gate. — rationale: teclas digitadas durante uma troca de desafio eram aplicadas ao documento e ao estado vim anteriores (`/aa<Enter>nn` virava `nna bb aa bb aa`, modo `insert`).

### Consequências assumidas

- **Sem gate de três browsers antes de publicar.** O `e2e` permanece no `ci.yml`
  como informativo; um PR ou release pode passar sem ele.
- **A prova de release é `npm run ci`.** O `release.yml` não tem job `e2e` e o
  `deploy` depende apenas de `quality` (AC-53).
- **O defeito fica aberto.** A corrida do prompt do vim está registrada em §12
  (riscos) e §13 (questões abertas) do `SPEC.md` e será corrigida depois.

### Aprovação

O usuário aprovou seguir com o `e2e` informativo em 2026-12-16 e pediu uma
explicação do bug.

---

## Rodada 9 — A corrida do prompt é cumulativa, e o e2e passa a codificá-la (2026-12-16)

### O que a medição mudou

Os desafios de prompt passam quando rodados isolados; na caminhada completa, F1
(`:s/foo/baz/<Enter>`) falha sempre, C4 (`/aa<Enter>nnN`) às vezes, e pular os
quatro ids conhecidos transfere a falha para F2 (`:%s/foo/baz/g`). A conclusão é
que o gatilho é o estado cumulativo da sessão (o `<input>` do prompt recebe um
blur programático com `relatedTarget=null` no meio da sequência, depois de uma
caminhada longa), não o desafio individual. A leitura anterior de "painel
removido no meio da sequência" descrevia o sintoma, não o gatilho.

### Por que a divisão anterior falhou

Um `test.fail` restrito a C2/C3/C4/F1 passou quando esses quatro rodaram
sozinhos ("Expected to fail, but passed"), enquanto a caminhada verde falhava em
F2; não pode existir um conjunto de exclusão por id para um defeito cumulativo.

### Decisão

**D82** — O `e2e` roda duas caminhadas: uma verde com todos os desafios que não abrem prompt do vim, e um `test.fail` com a caminhada completa, que reproduz a corrida e fica anotada como falha esperada. — rationale: os desafios de prompt passam isolados e falham só depois de uma sessão longa; pular um deles transfere a falha para o próximo, então o conjunto de exclusão por id não existe e a reprodução tem de ser a caminhada inteira. `test.fail` mantém o job verde com o defeito real e acusa no dia em que a corrida parar de reproduzir, que é o sinal para remover a anotação.

### Evidência de fechamento

- Quatro execuções consecutivas de `npx playwright test --project=chromium --project=firefox`, todas com exit 0 (40 passando em cada).
- `npm run lint`, `format:check`, `typecheck`, `test:ci`, `build` e `ci` com exit 0.
- Cobertura: 91,53 / 81,95 / 90,16 / 95,75 em 260 testes.

### Consequência

O job `e2e` fica verde enquanto o defeito é real; a anotação deve ser removida
quando a corrida parar de se reproduzir numa caminhada completa.

---

## Rodada 10 — Guard de ancestralidade no release (2026-12-16)

### Achado

A auditoria de segurança encontrou que o `release.yml` não verificava que o
commit da tag está em `main`. Um colaborador com permissão de escrita podia
criar uma branch, subir a versão no `package.json`, taggear o próprio commit
como `v<versão>`, passar em `release:check` e `npm run ci` — que rodam nesse
mesmo commit — e o job `deploy` então executaria o build dele com
`VERCEL_TOKEN`, `VERCEL_ORG_ID` e `VERCEL_PROJECT_ID` no ambiente. O impacto é
roubo do token e conteúdo arbitrário em produção. Exige `contents: write`, por
isso a severidade é média; D73 e §12 afirmavam uma proteção que não existia.

### Correção

O checkout do job `quality` passou a usar `fetch-depth: 0` e, logo em seguida,
um passo `Verify the tag points at a commit on main` roda
`git merge-base --is-ancestor "$GITHUB_SHA" origin/main` e falha fechado (exit
1) quando o commit não é ancestral de `main`. O guard roda antes de instalar
dependências e antes de qualquer chamada à Vercel; AC-54 registra o critério.

### O que a auditoria confirmou limpo

O nome da tag é apenas dado e nomes hostis (substituição de comando, crases,
ponto e vírgula, quebras de linha) são rejeitados pelo validador sem chegar a
um parser; o `ci.yml` roda em `pull_request` e `push` em `main`, não tem
nenhuma referência a `secrets.` nem `download-artifact`; `src/` não tem sinks
de HTML (não há `innerHTML`, `bypassSecurityTrust`, `DomSanitizer`, `eval`,
`new Function` nem `document.write`); o parsing de `localStorage` valida cada
campo e bloqueia `__proto__`/`constructor`; `dist/` não tem source maps nem
`.env`; `npm audit --omit=dev` reporta zero.

### Itens informativos deixados em aberto

- `vercel.json` sem headers (sem CSP, sem `X-Frame-Options`; o site pode ser
  emoldurado e o único clique alcançável apaga os resultados locais) — corrigir
  depois, porque o CSP precisa lidar com os scripts inline do build.
- O hook `__viming` é compilado no bundle, mas fica inerte em produção
  (`isDevMode()` é falso).
- 2 critical e 20 high no `npm audit`, todos na árvore do CLI `vercel` e do
  eslint; nenhum é alcançável pelo bundle.

### Aprovação

O usuário não abriu rodada para esta correção; ela deriva da auditoria de
segurança e não tem bloco de aprovação.
