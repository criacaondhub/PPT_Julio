# Design System — Plano 2027 · Palestra Júlio Lara

> **Origem dos tokens:** CSS publicado de https://dr.gustavosa.com.br/plano2027 (cores, fontes, raios, sombras, gradientes e curvas copiados literalmente).
> **Origem do conteúdo:** `referencias/palestra-plano-2027-julio-lara.html` — 33 slides com notas do apresentador. O conteúdo é usado como está; o visual daquele arquivo (azul-marinho, laranja, fonte Sora) **não** é usado.
> **Objetivo definido pelo usuário:** apresentação premium, que prenda a atenção da plateia do início ao fim — padrão de "apresentação vencedora de uma competição de slides".

---

## 0. Formato

Isto é uma **apresentação de slides web**, não uma landing page. Leia esta seção antes de aplicar as regras gerais do Agente 2.

| Item | Definição |
|---|---|
| Unidade de construção | Cada **slide** é uma "seção" do fluxo do Agente 2 (um componente por slide em `src/components/sections/`). Total: 33 slides, na ordem do arquivo de referência. |
| Palco (stage) | Referência de **1920 × 1080 px** (16:9), **adaptável para preencher a tela inteira** (definido pelo usuário em 2026-12-04). Em telas mais largas a altura fica em 1080 e a largura cresce; em telas mais altas (16:10, 4:3) a largura fica em 1920 e a altura cresce. O conteúdo continua centralizado no container (1440/1680px); só margens e fundos crescem. Faixa de adaptação: de 4:3 a 21:9. Fora dela (ex.: celular em pé), sobra faixa na cor `text` (`#0A0A0A`). |
| Unidades | Todos os valores deste documento são **px do palco**. Não usar `vw`, `vh` nem `clamp()` dentro do slide — o palco é escalado inteiro, e unidades de viewport quebram a proporção. |
| Mobile | Atendido pela escala do palco: no celular o slide encolhe inteiro, sem reorganizar o layout. A regra "mobile-first" do Agente 2 se traduz aqui em: **nenhum elemento ultrapassa os limites do palco** e não há overflow horizontal na página. |
| Rolagem | Slides não rolam. **Lenis não se aplica** à navegação. |
| Navegação (mesma do arquivo original) | Avançar: `→` `↓` `Espaço` `Enter` `PageDown`, ou clique nos 75% à direita da tela. Voltar: `←` `↑` `Backspace` `PageUp`, ou clique nos 25% à esquerda. `Home`/`End`: primeiro/último. `F`: tela cheia. `N`: painel de notas do apresentador. Hash da URL `#n` abre o slide n. Contador `n / 33` no canto inferior direito. |
| Revelações por clique | Elementos marcados como `fragment` no original aparecem um grupo por clique, respeitando `data-fragment-index`. Só depois do último grupo o clique avança de slide; voltar recua grupo a grupo. |
| Notas do apresentador | O `<aside>` de cada slide no original é a nota daquele slide. Devem ser preservadas na íntegra e exibidas no painel `N` (não aparecem no slide). |
| Selo "Pode tirar foto" | Presente em 5 slides: 17 `ficha`, 19 `confirmacao`, 25 `cadencia`, 26 `roteiro`, 27 `motivos-perda`. Posição: canto superior direito, dentro da área segura. |
| Impressão / PDF | `@media print`: um slide por página, todos os fragments visíveis, sem contador, sem notas. |

### Superfície de cada slide (mapeada do original)

| # | id | Superfície | # | id | Superfície |
|---|---|---|---|---|---|
| 1 | cover | Escuro | 18 | no-show | Claro · container largo |
| 2 | maos | Escuro | 19 | confirmacao | Claro |
| 3 | quem-sou | Escuro | 20 | modelo | Claro · container largo |
| 4 | definicao | Claro | 21 | vou-pensar-maos | Escuro |
| 5 | dado-whatsapp | **Escuro** (definido pelo usuário) | 22 | vou-pensar | Claro |
| 6 | dado-jornada | Claro | 23 | provocacao | Escuro |
| 7 | dado-velocidade | Escuro | 24 | touchpoint | Claro |
| 8 | crm | Claro · container largo | 25 | cadencia | Escuro · container largo |
| 9 | processo | Claro · container largo | 26 | roteiro | Escuro |
| 10 | conta-1 | Claro · container largo | 27 | motivos-perda | Claro · container largo |
| 11 | conta-2 | **Acento** | 28 | curso-igual | Claro |
| 12 | conta-3 | Claro | 29 | numeros | Claro |
| 13 | duas-etapas | Claro | 30 | multiplica | Claro |
| 14 | tirar-pedido | Claro | 31 | automacao | Claro |
| 15 | criterios | Claro | 32 | networking | Escuro |
| 16 | anamnese | Claro | 33 | encerramento | Escuro |
| 17 | ficha | Escuro | | | |

---

## 1. Tokens de Cor

Valores idênticos aos do site. Nomes de token iguais aos do site (classes Tailwind: `bg-accent`, `text-text-body`, `border-border` etc.).

### Base

| Token | Valor | Uso |
|---|---|---|
| `background` | `#FFFFFF` | Fundo dos slides claros |
| `surface-soft` | `#F7F7F7` | Cards em slide claro |
| `surface` | `#E9E9E9` | Etiquetas neutras, balão de mensagem recebida, colunas de quadro (CRM/kanban) |
| `surface-dark` | `#1A1A1A` | Cards em slide escuro |
| `text` | `#0A0A0A` | Texto principal em slide claro **e** fundo dos slides escuros |
| `text-body` | `#0A0A0A` a 65% (`#0A0A0AA6`) | Texto corrido em slide claro |
| `text-muted` | `#0A0A0A` a 60% (`#0A0A0A99`) | Legendas, fontes de dados, metadados. Era 45% (o valor do site), mas dava 3,1:1; subiu para 60% na revisão do Agente 3 para passar no WCAG AA (4,5:1) também em projetor |
| `border` | `#0A0A0A` a 9% (`#0A0A0A17`) | Bordas e divisórias em slide claro |
| `on-dark` | `#FFFFFF` | Texto principal em slide escuro e acento |

### Destaque e semântica

| Token | Valor | Uso |
|---|---|---|
| `accent` | `#1E3FA8` | Cor de destaque: palavras em destaque, números, eyebrows, card "certo" |
| `accent-on-dark` | `#AEBFF0` | O mesmo papel do `accent`, em slide escuro |
| `accent-soft` | `#1E3FA8` a 12% (`#1E3FA81F`) | Fundo de balões de fala, caixas de citação, faixas de aviso suave |
| `yes` / `cta` | `#15803D` | "O que funciona", confirmação, ícone de canal WhatsApp |
| `yes-soft` | `#15803D` a 10% (`#15803D1A`) | Fundo suave de itens positivos |
| `no` | `#B91C1C` | Alerta / problema: pacientes parados, vazamento, "o que a maioria faz" |
| `no-soft` | `#B91C1C` a 8% (`#B91C1C14`) | Fundo de cards de alerta |
| `whatsapp` | `#075E54` | Elementos que imitam a interface do WhatsApp |
| `whatsapp-hover` | `#054A42` | Variação escura do anterior |

### Opacidades sobre fundo escuro (padrão do site)

| Papel | Classe |
|---|---|
| Texto corrido | `text-on-dark/70` |
| Texto secundário / fontes | `text-on-dark/50` |
| Borda e divisória | `border-on-dark/15` |
| Anel de destaque | `ring-on-dark/25` |

### Superfícies de slide

| Superfície | Fundo | Título | Texto corrido | Destaque | Card |
|---|---|---|---|---|---|
| **Claro** | `background` (ou `gradient-light`) | `text` | `text-body` | `accent` | `surface-soft` + `border` + `shadow-card`, raio `card` |
| **Escuro** | `text` (ou `gradient-dark`) | `on-dark` | `on-dark/70` | `accent-on-dark` | `surface-dark` + `border-on-dark/15` + `shadow-card-dark`, raio `card` |
| **Acento** | `gradient-accent` | `on-dark` | `on-dark/85` | `on-dark` em peso 600 | — |

### Gradientes (do site)

| Token | Valor | Uso |
|---|---|---|
| `gradient-accent` | `linear-gradient(145deg, #3A5BD0 0%, #1E3FA8 55%, #162F80 100%)` | Slide Acento, selo "Pode tirar foto", superfícies de impacto |
| `gradient-accent-btn` | `linear-gradient(135deg, #4A6BE0 0%, #2A4FC4 45%, #1E3FA8 100%)` | Pílulas/etiquetas em destaque, barras de progresso |
| `gradient-cta` | `linear-gradient(135deg, #22A055 0%, #15803D 60%, #0F6B33 100%)` | Elementos positivos de destaque ("Fechado", check) |
| `gradient-dark` | `linear-gradient(#2A2A2A 0%, #0A0A0A 100%)` | Fundo alternativo dos slides escuros |
| `gradient-light` | `linear-gradient(180deg, #EEEEEE 0%, #F7F7F7 34%, #FFFFFF 60%)` | Fundo alternativo dos slides claros |
| `gradient-shine` | `linear-gradient(100deg, #0000 0%, #FFFFFF59 50%, #0000 100%)` | Faixa de brilho que atravessa elementos (ver seção 5) |
| `gradient-glass` | `linear-gradient(#FFFFFF61, #FFFFFF0A)` | Reflexo de vidro no topo de superfícies em acento |

Uso no Tailwind: `bg-(image:--gradient-accent)`.

### Mapeamento do arquivo original → este design system

| No original | Aqui |
|---|---|
| Fundo claro `#F5F6FA` | Superfície **Claro** |
| `.dark` (azul-marinho) | Superfície **Escuro** |
| `.accent` (laranja, só slide 11) | Superfície **Acento** |
| Laranja de destaque (`.hl`, `.eyebrow`, `.num`, `.big`, `.price`) | `accent` (claro) / `accent-on-dark` (escuro) |
| Card com borda laranja = a opção certa (`.card.focus`, `.mcard.focus`, `.lcard`) | Borda `accent` + `shadow-glow-accent` |
| Pílula laranja (`.tag`) | Fundo `accent` (ou `gradient-accent-btn`), texto `on-dark` |
| Pílula neutra (`.tag.calm`) | Fundo `surface`, texto `text` (escuro: `on-dark/15` + `on-dark`) |
| Card de problema (`.deal.alert`, `.pcard.alert`, `.kcard.why`, vazamentos do slide 9) | Borda `no`, fundo `no-soft`, metadado em `no` peso 600 |
| Balão pêssego (`.bubble`, `.msg.out`, `.partners`, `.lost`) | Fundo `accent-soft`, texto `text` |
| Balão recebido (`.msg.in`) | Fundo `surface` |
| Ícones de canal (slide 25) | WhatsApp: `yes` · Ligação: `accent-on-dark` · E-mail: `on-dark/70` |
| Selo laranja "Pode tirar foto" | **Em contorno, sem preenchimento** (definido pelo usuário em 2026-12-04): anel fino, texto "PODE TIRAR FOTO •" em JetBrains Mono girando em círculo (16s), anel tracejado girando no sentido contrário (24s) e câmera com "flash" a cada ~3s. Cor `accent-on-dark` em slide escuro, `accent` em slide claro |
| Laço laranja "Indicação" (slide 20) | Traço `accent` contínuo; laço "Reativação" tracejado em `text` |

---

## 2. Tipografia

Fontes do site — substituem a Instrument Sans que vinha pré-configurada no Agente 1, por definição do usuário ("o design system que devemos seguir é dessa página").

| Família | Pesos | Token | Uso |
|---|---|---|---|
| **Inter** | 300, 400, 500, 600, 700 | `font-sans`, `font-display` | Tudo: títulos, texto, números |
| **JetBrains Mono** | 400, 500, 600 | `font-mono` | Etiquetas pequenas em caixa alta (`tag`), contador de slides, horários/metadados de cards |

Import (já no topo de `src/index.css`):

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');
```

### Regras

- Títulos (`h1`, `h2`, `h3`): Inter **600**, `text-wrap: balance` — igual ao site.
- Texto corrido: Inter 400. Negrito dentro do texto: 600, na cor de título da superfície (`text` ou `on-dark`).
- Números grandes (estatísticas, contas, preços): Inter 600 + `tabular-nums`.
- Tamanho mínimo absoluto: **20px**. Nada menor no palco.
- Eyebrow (linha acima do título): token `label`, Inter 600, caixa alta, cor `accent` / `accent-on-dark`.
- Etiqueta (`tag`): JetBrains Mono 600, caixa alta.

### Escala (px do palco)

Mantém o espaçamento entre letras e a altura de linha do site, ampliados para telão.

| Token | Tamanho | Altura de linha | Espaçamento | Uso |
|---|---|---|---|---|
| `text-display` | 144px | 1 | −0.04em | Números grandes e frases de impacto (`.statement`, `.num`, `.big`, `.v`) |
| `text-h1` | 104px | 1.05 | −0.035em | Título da capa |
| `text-h2` | 72px | 1.1 | −0.035em | Título de slide |
| `text-h2-sm` | 56px | 1.12 | −0.035em | Título de slide denso, frases de impacto longas |
| `text-h3` | 34px | 1.2 | −0.025em | Título de card |
| `text-lead` | 32px | 1.5 | — | Frase de apoio abaixo do título |
| `text-body` | 26px | 1.5 | — | Texto corrido, itens de lista |
| `text-body-sm` | 24px | 1.5 | — | Texto de card denso, balões de mensagem |
| `text-label` | 22px | 1.4 | 0.14em | Eyebrow, rótulos em caixa alta |
| `text-tag` | 20px | 1 | 0.08em | Etiquetas mono em caixa alta |
| `text-caption` | 20px | 1.4 | — | Fontes de dados (rodapé), legendas |

---

## 3. Espaçamentos e Grid

| Token | Valor | Uso |
|---|---|---|
| `max-w-stage` | **1440px** | Container padrão, centralizado no palco (240px de margem lateral) |
| `max-w-stage-wide` | **1680px** | Container largo (120px de margem) — só nos slides 8, 9, 10, 18, 20, 25 e 27 |
| `px-stage-x` / `px-stage-x-wide` | 240px / 120px | Margens laterais equivalentes aos containers acima |
| `py-stage-y` | 96px | Área segura no topo e na base do slide |
| `gap-heading` / `mt-heading` | 56px | Do título (bloco eyebrow + h2 + lead) até o conteúdo |
| `gap-grid` | 32px | Entre cards, colunas e estatísticas |
| `gap-grid-dense` | 16px | Entre cards em slides densos (CRM, cadência, motivos de perda) |
| `p-card` | 40px | Respiro interno do card |
| `p-card-dense` | 28px | Respiro interno do card em slides densos |
| `bottom-source` | 48px | Distância da fonte de dados (rodapé) até a base do palco |

### Ritmo vertical dentro do bloco de título

| De → até | Espaço |
|---|---|
| Eyebrow → título | 24px |
| Título → lead | 32px |
| Bloco de título → conteúdo | 56px (`heading`) |

### Raios (do site)

| Token | Valor | Uso |
|---|---|---|
| `rounded-card` | 22px | Cards, painéis, quadros |
| `rounded-card-inner` | 16px | Elementos dentro de card (balões, células, mini-cards) |
| `rounded-pill` | 9999px | Etiquetas, chips, avatares |

### Elementos fixos do palco

| Elemento | Posição | Estilo |
|---|---|---|
| Contador `n / 33` | Inferior direito, 32px das bordas | `font-mono`, `text-tag`, `text-muted` (escuro: `on-dark/50`; azul: `on-dark/70`) |
| Fonte de dados | Absoluta, `bottom-source`, alinhada à esquerda do container | `text-caption`, `text-muted` (escuro: `on-dark/50`) |
| Selo "Pode tirar foto" | Superior direito, 64px do topo, alinhado à direita do container | Círculo de 200px em contorno animado — ver mapeamento na seção 1 |

---

## 4. Imagens

Todas em `public/assets/`. Caminho no código sem barra inicial: `src="assets/arquivo.ext"`.

**Imagens de composição** (fotos grandes) seguem a regra do Agente 2: sem container retangular e sem `border-radius`. **Avatares** são componentes de interface (círculos), não imagens de composição: levam `rounded-pill`.

| Arquivo | Dimensões | Origem | Slide | Tipo |
|---|---|---|---|---|
| `julio-lara-palco.jpg` | 900×1350 | arquivo da palestra | 3 `quem-sou` | Composição |
| `julio-lara.webp` | 560×800 | site | — (reserva: mesmo ensaio, recorte menor) | — |
| `gustavo-sa-anfitriao.webp` | 560×800 | site | 3 `quem-sou` (substitui as iniciais "GS") | Avatar |
| `gustavo-sa-consultorio.webp` | 675×900 | site | 32 `networking` (opcional) | Composição |
| `daniel-lara.webp` | 560×800 | site | 9 `processo` e 20 `modelo`, junto a "Tema do Dani" (opcional) | Avatar |
| `el-professor-oratoria.jpg` | 256×256 | arquivo da palestra | 3 `quem-sou` | Avatar |
| `marcelo-toledo.jpg` | 256×256 | arquivo da palestra | 3 `quem-sou` | Avatar |
| `rafael-ultramar.jpg` | 150×150 | enviada pelo usuário | 3 `quem-sou` | Avatar |
| `carrefour-logo-1.svg`, `Qiagen_Logo.svg` | vetor | enviados pelo usuário | 3 `quem-sou` (faixa de clientes) | Logo — coloridos, exibidos em branco via filtro |
| `makita-logo-branco.svg` | vetor | derivado de `makita-logo-1.svg` (sem a caixa vermelha) | 3 `quem-sou` | Logo branco |
| `Vetnil_idIeOavBCd_0.png` | 820×145 | enviado pelo usuário | 3 `quem-sou` | Logo (já branco) |
| `logo-plano2027-branco.webp` | 1000×429, fundo transparente | site | 1 `cover` e 33 `encerramento` | Logo |
| `logo-plano2027-azul.webp` | 1000×429, fundo transparente | site | Slides claros, se usado como marca de rodapé (opcional) | Logo |

Fallback de avatar sem foto: círculo com fundo `gradient-accent` e iniciais em `on-dark` Inter 600 (não usado no momento — todas as fotos chegaram).

### Posicionamento e tratamento

**`julio-lara-palco.jpg` — slide 3 `quem-sou` (Escuro)**
- Coluna esquerda do palco, sangrando nas bordas superior, inferior e esquerda: largura 640px, altura 1080px, `object-fit: cover`, `object-position: center 20%`.
- A cortina escura da foto se funde ao fundo `#0A0A0A`: `mask-image: linear-gradient(to right, #000 65%, transparent 100%)` na borda direita e `linear-gradient(to top, #000 85%, transparent)` na base.
- Sem sombra. Filtro: nenhum (a foto já está tratada).
- O conteúdo (nome, bio, números, chips, avatares) ocupa a área à direita, alinhado ao container.

**Avatares — slide 3 (Gustavo, Rafa, El Professor, Marcelo) e "Tema do Dani" (slides 9 e 20)**
- Slide 3: círculo de 88px, borda 3px `accent-on-dark`, `object-fit: cover`, `object-position: center 25%` (rosto).
- "Tema do Dani": círculo de 48px ao lado do texto, borda 2px `accent`.
- Sombra: `shadow-card-dark` no escuro, `shadow-card` no claro.

**`gustavo-sa-consultorio.webp` — slide 32 `networking` (opcional, Escuro)**
- Coluna direita, sangrando nas bordas superior, inferior e direita, largura 560px, `object-fit: cover`.
- Fusão com o fundo: `mask-image: linear-gradient(to left, #000 60%, transparent 100%)`.
- Filtro: `saturate(0.85)` para não competir com o texto.

**Logos**
- `logo-plano2027-branco.webp` em slides escuros, `logo-plano2027-azul.webp` em slides claros.
- Capa e encerramento: altura 72px, alinhado à esquerda do container, no lugar do eyebrow.
- Marca de rodapé (opcional, demais slides): altura 32px, inferior esquerdo, 32px das bordas, opacidade 60%.
- Nunca distorcer: sempre `height` fixa e `width: auto`.

---

## 5. Profundidade e Movimento

### Sombras (do site)

| Token | Valor | Uso |
|---|---|---|
| `shadow-card` | `inset 0 1px #FFFFFFE6, 0 0 0 1px #0A0A0A14, 0 14px 30px -14px #00000059` | Cards em slide claro |
| `shadow-card-dark` | `inset 0 1px #FFFFFF24, 0 14px 30px -14px #00000099` | Cards em slide escuro |
| `shadow-glow-accent` | `0 0 0 1px #1E3FA88C, 0 0 28px 2px #1E3FA847, 0 28px 60px -22px #1E3FA88C` | Card em destaque (a opção certa) |
| `shadow-glow-no` | `0 0 0 1px #B91C1C33, 0 0 32px 4px #B91C1C1A, 0 24px 48px -24px #B91C1C40` | Brilho vermelho bem leve: o lado "errado" de uma comparação (slide 29, definido pelo usuário) |
| `shadow-btn-accent` | `inset 0 1px #FFFFFF59, 0 0 0 1px #1E3FA880, 0 0 22px 2px #3A5BD073, 0 16px 30px -10px #1E3FA8BF` | Pílulas e selos em `gradient-accent` |
| `shadow-btn-cta` | `inset 0 1px #FFFFFF52, inset 0 -2px #0000001F, 0 0 0 1px #15803DB3, 0 0 24px 2px #22A05559, 0 20px 40px -14px #15803DD9` | Elementos em `gradient-cta` |
| `shadow-hairline` | `inset 0 0 0 1px #0A0A0A14` | Contorno fino sem borda |

### Curva e tempos

| Token | Valor | Framer Motion |
|---|---|---|
| `ease-premium` | `cubic-bezier(.22, 1, .36, 1)` | `ease: [0.22, 1, 0.36, 1]` |

| Movimento | Definição |
|---|---|
| Troca de slide | Fade, 0.45s, `ease-premium` |
| Entrada de elementos | `opacity 0 → 1` + `y 24 → 0`, 0.7s, `ease-premium` (`animate-fade-up`, igual ao hero do site) |
| Escalonamento | 0.15s entre elementos irmãos (cards, estatísticas, letras SPIN/BANT) |
| Revelação por clique (fragment) | `opacity 0 → 1` + `y 16 → 0`, 0.5s, `ease-premium` |
| Brilho (`animate-shine`) | Faixa `gradient-shine` de 40% da largura atravessando o elemento, 3.2s, `ease-in-out`, infinito (igual às barras de lote do site). Uso pontual: selo "Pode tirar foto" e o número-chave de cada conta |
| Pulso (`animate-live-ping`) | Ponto que pulsa e some, 1.6s, infinito. Uso: cards de alerta no CRM (slide 8) |
| Acessibilidade | `prefers-reduced-motion: reduce` → sem deslocamento e sem animações infinitas; só fade |
