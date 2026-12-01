# Memória do Projeto & Roteiro Omni 1.2 Flash — 4 Storyboards (`8s` cada)

> **Superfície:** Google Flow (`Omni Flash 1.2` · `16:9` · `720p` · `8s` por clipe = `32s` total)  
> **Referências Fixas do Projeto:**
>
> - **Protagonista:** `@person_generation` ([`person_generation.png`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/public/sobre-images/01-references/person_generation.png))
> - **Mascote:** `@GhostMascot` ([`GhostMascot.png`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/public/sobre-images/01-references/mascot/GhostMascot.png))
> - **Cenário Principal:** [`cenario.png`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/public/sobre-images/01-references/cenario.png)
> - **Cenário Multi-Ângulos (2×2):** [`cenario-angulos.png`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/public/sobre-images/01-references/cenario-angulos.png)
> - **Storyboards (`04-storyboards/`):** `STORYBOARD 01 · PRESENCE & ORBIT.png` a `STORYBOARD 04 · CONVERGENCE.png`

---

## 1. Instrução para Adicionar na `Memória` do Google Flow

Copie o bloco abaixo, cole em **`Configurações do agente -> Memória`**, **ative o toggle** e anexe em **`+ Adicionar referência`** os 4 ativos-base (`@person_generation`, `@GhostMascot`, `cenario.png`, `cenario-angulos.png`):

```text
MEMÓRIA DO PROJETO — PORTFÓLIO /SOBRE (GEMINI OMNI 1.2 FLASH · SINGLE-TAKE 32s)

1. OBJETIVO, FORMATO E REGRA DE CONTINUIDADE (<FIRST_FRAME>)
- Projeto: Sequência cinematográfica contínua única (single-take, zero cortes) dividida em 4 clipes de 8 segundos (32s totais, 16:9, 720p, 24fps) guiados por storyboards 3:4 de 8 painéis.
- Regra de <FIRST_FRAME>: Todo comando deve iniciar exatamente a partir da imagem marcada como <FIRST_FRAME>. No Bloco 01, <FIRST_FRAME> é o quadro inicial de abertura (KF-00.png). Nos Blocos 02, 03 e 04, <FIRST_FRAME> é obrigatoriamente o último frame exportado do vídeo anterior, herdando posição exata da câmera, velocidade, foco, iluminação e trajetória do @GhostMascot.
- Execução do Storyboard: Quando uma prancha de storyboard (STORYBOARD 01..04) estiver anexada, seguir rigorosamente os 8 painéis da esquerda para a direita, linha por linha, em movimento contínuo e linear de gimbal/slider motorizado, sem cortes, fades ou saltos.

2. PERSONAGENS TRAVADOS
- @person_generation: Diretor criativo sereno e confiante (~44 anos), porte atlético esguio, cabelo mullet ondulado castanho-escuro texturizado, barba leve com bigode e cavanhaque, óculos de acetato transparente, blazer azul-marinho estruturado, camiseta branca gola careca, corrente prateada fina, relógio metálico no pulso esquerdo, pulseira fina no pulso direito e tatuagem geométrica na mão/antebraço esquerdo. Movimentos contidos e naturais (respiração sutil, digitação discreta, olhar para o laptop prata). Nunca alterar figurino, óculos ou rosto.
- @GhostMascot: Pequeno fantasma flutuante de tecido branco tramado translúcido com dobras suaves e barra inferior ondulada, dois olhos ovais pretos verticais foscos, fones de ouvido over-ear pretos com anel LED neon magenta brilhante na lateral externa e brilho âmbar dourado quente emanando sob a barra do tecido. NUNCA mudar a cor para laranja translúcido, NUNCA remover ou alterar os fones magenta e NUNCA esconder ambos os olhos por completo.

3. CENÁRIO, ÂNGULOS E ESTILO VISUAL (cenario.png + cenario-angulos.png)
- Geometria única da sala: usar cenario.png (visão frontal) e cenario-angulos.png (grade 2x2 com órbita esquerda, tabletop direito, estação traseira e plano amplo superior) como verdade espacial absoluta da sala.
- Paleta & Iluminação Ghost Design System: sombras profundas em void-black e navy escuro, luz prática azul elétrica e ciano vinda do laptop prata, neon hexagonal esquerdo e monitor traseiro, mais luz prática âmbar quente da luminária pendente direita e da base do @GhostMascot, com reflexos realistas na mesa preta espelhada.
- Props fixos (PROIBIDO duplicar ou inventar novos):
  * Parede esquerda: palmeira + neon azul hexagonal + painel preto único com "DESIGN, NÃO É SÓ ESTÉTICA." e lista "ESTRATÉGIA / IDEIAS / PESSOAS / TECNOLOGIA / RESULTADOS".
  * Mesa esquerda: câmera analógica vintage preta sobre os livros "BRAND" e "CREATIVE DIRECTION".
  * Mesa direita: caneca preta "IDEAS / PEOPLE / IMPACT", smartphone deitado e porta-canetas metálico cilíndrico.
  * Fundo direito: mural de referências com pôster "GOOD IDEAS BETTER RESULTS", luminária pendente âmbar, monitor widescreen azul e UM ÚNICO Bearbrick cromado.

4. PROIBIÇÕES ABSOLUTAS & ÁUDIO
- PROIBIDO: cortes (cuts, jump cuts, fades), duplicar a parede "DESIGN, NÃO É SÓ ESTÉTICA.", criar um segundo Bearbrick, criar luminárias ou cadernos extras, alterar textos impressos, usar câmera tremida ou adicionar legendas, títulos ou overlays.
- ÁUDIO: Som ambiente contínuo e sutil de estúdio (ou silêncio limpo), sem fala, sem narração e sem música.
```

---

## 2. Mapa de Anexos por Bloco (`00s → 32s`)

| Bloco | Duração | `<FIRST_FRAME>` (Quadro Inicial) | Storyboard Anexado (`04-storyboards/`) | Referências Fixas |
| :---: | :---: | :--- | :--- | :--- |
| **01** | `00–08s` | `02-keyframes/KF-00.png` | `STORYBOARD 01 · PRESENCE & ORBIT.png` | `@person_generation`, `@GhostMascot`, `cenario.png`, `cenario-angulos.png` |
| **02** | `08–16s` | **Último frame do Bloco 01** | `STORYBOARD 02 · THE EYE (MACRO).png` | `@person_generation`, `@GhostMascot`, `cenario.png`, `cenario-angulos.png` |
| **03** | `16–24s` | **Último frame do Bloco 02** | `STORYBOARD 03 · CRAFT & ASCENT.png` | `@person_generation`, `@GhostMascot`, `cenario.png`, `cenario-angulos.png` |
| **04** | `24–32s` | **Último frame do Bloco 03** | `STORYBOARD 04 · CONVERGENCE.png` | `@person_generation`, `@GhostMascot`, `cenario.png`, `cenario-angulos.png` |

---

## 3. Prompts Prontos para o Gemini Omni 1.2 Flash (Com `<FIRST_FRAME>`)

### Bloco 01 (`00–08s`) — Presença & Órbita Manifesto

- **Anexar no Google Flow:**
  - `<FIRST_FRAME>`: `public/sobre-images/02-keyframes/KF-00.png`
  - Storyboard: `public/sobre-images/04-storyboards/STORYBOARD 01 · PRESENCE & ORBIT.png`
  - Referências: `@person_generation`, `@GhostMascot`, `cenario.png`, `cenario-angulos.png`

```text
<FIRST_FRAME> One continuous, mechanically stabilized 35mm full-frame 8-second single-take video inside the exact dark studio defined by cenario.png and cenario-angulos.png, with zero cuts, zero fades, and zero duplicated walls or props. Start directly from the attached <FIRST_FRAME> and follow the attached 8-panel storyboard (STORYBOARD 01 · PRESENCE & ORBIT.png) strictly in order starting top left (01 through 08), moving left to right, row by row. Use @person_generation for the seated creative director and @GhostMascot for the floating ghost.

0-3s: Starting from <FIRST_FRAME>, @person_generation sits centered behind the open silver laptop in his navy blazer, white t-shirt, and clear eyeglasses, gazing calmly toward the laptop/lens with natural breathing and subtle typing, while @GhostMascot is already floating calmly on the left midground at shoulder height with translucent white woven fabric, two black oval eyes, black headphones with glowing magenta ring, and warm amber underglow reflecting on the books below. The camera performs a smooth, constant-speed axial dolly-in (~6% closer) as @GhostMascot drifts gently inward toward the laptop.
3-7s: Seamlessly blend the forward dolly into a slow curved leftward orbital arc around the front of the desk (matching the left-orbit spatial layout of cenario-angulos.png). Parallax cleanly reveals the single original dark left wall panel ("DESIGN, NÃO É SÓ ESTÉTICA.") behind @GhostMascot without duplicating any wall or text. @GhostMascot glides beside @person_generation's right shoulder and tilts ~25 degrees forward to peek curiously at the glowing laptop screen.
7-8s: Perform a smooth optical rack focus onto @GhostMascot and the laptop edge while gently initiating a downward tilt toward the left foreground desk. Keep void-black shadows, electric-blue laptop glow, cyan rim lights, and warm amber pendant light steady.

Audio: quiet studio room tone, no speech, no music. No titles, subtitles, captions, or extra text overlays.
```

---

### Bloco 02 (`08–16s`) — O Olhar Antes da Técnica (Macro)

- **Anexar no Google Flow:**
  - `<FIRST_FRAME>`: **Último frame exportado do vídeo do Bloco 01**
  - Storyboard: `public/sobre-images/04-storyboards/STORYBOARD 02 · THE EYE (MACRO).png`
  - Referências: `@person_generation`, `@GhostMascot`, `cenario.png`, `cenario-angulos.png`

```text
<FIRST_FRAME> One continuous, unbroken 8-second single-take video continuing directly from the attached <FIRST_FRAME> (the exact final frame of the previous clip) inside the exact studio geometry of cenario.png and cenario-angulos.png, with zero cuts, zero fades, and zero props added. Follow the attached 8-panel storyboard (STORYBOARD 02 · THE EYE (MACRO).png) strictly in order starting top left (01 through 08), moving left to right, row by row. Keep @person_generation and @GhostMascot completely consistent.

0-3s: Inheriting the exact eye-level framing and downward tilt momentum of <FIRST_FRAME>, execute a smooth gimbal descent and dolly-in toward the lower-left foreground of the glossy black reflective desk. As the camera drops below laptop height, @person_generation softens into rich electric-blue background bokeh while @GhostMascot floats smoothly downward from shoulder height toward the left desk.
3-7s: Narrow into a shallow-depth 50mm T1.5 macro close-up locked crisply onto the vintage black analog camera resting on the two stacked hardcover books ("BRAND" on top, "CREATIVE DIRECTION" below), matching the left-desk spatial alignment in cenario-angulos.png. @GhostMascot hovers low just behind the vintage camera, tilting its head down to inspect the lens while its warm golden-amber underglow illuminates the camera top plate and book spines and its glowing magenta headphone ring reflects softly on the glass lens.
7-8s: Hold crisp tactile focus across the matte leatherette camera texture and book lettering while smoothly initiating a low-angle rightward tracking glide across the glossy desk toward the silver laptop edge.

Audio: uninterrupted quiet studio room tone, no speech, no music. No subtitles, captions, or altered book titles.
```

---

### Bloco 03 (`16–24s`) — Do Traço à Direção & Ascensão

- **Anexar no Google Flow:**
  - `<FIRST_FRAME>`: **Último frame exportado do vídeo do Bloco 02**
  - Storyboard: `public/sobre-images/04-storyboards/STORYBOARD 03 · CRAFT & ASCENT.png`
  - Referências: `@person_generation`, `@GhostMascot`, `cenario.png`, `cenario-angulos.png`

```text
<FIRST_FRAME> Continue seamlessly in a single continuous 8-second 1080p shot with zero cuts inside the exact studio geometry of cenario.png and cenario-angulos.png, following STORYBOARD 03 · CRAFT & ASCENT.png as a pacing reference without adding extra props. Preserve the exact dark glossy black marble desk, silver MacBook, studio lighting, @person_generation (mid-40s man with transparent eyeglasses, dark-brown wavy mullet, light goatee, navy blazer, white crew-neck t-shirt), and @GhostMascot (translucent white woven sheet, two vertical matte-black oval eyes, matte-black over-ear headphones with glowing neon magenta rings, warm amber underglow).

[0.0-2.5s] From the <FIRST_FRAME> beside the vintage camera on "BRAND" and "CREATIVE DIRECTION" books, the motorized slider glides smoothly right at medium-low height (keep @person_generation's full head and eyeglasses comfortably inside the upper frame without cropping). @GhostMascot floats smoothly right behind the silver MacBook as @person_generation types calmly.
[2.5-5.0s] Smooth continuous lateral glide right past the laptop toward the single matte-black mug reading "IDEAS PEOPLE IMPACT", smartphone, and single brushed-steel pen holder. @GhostMascot arcs smoothly above and behind the mug without pausing. Do not duplicate mugs or pen holders; do not add extra desk lamps.
[5.0-8.0s] Without stopping or freezing, the camera executes a smooth, uninterrupted pedestal ascent and slight pull-back: rising past the pen holder into soft bokeh and framing the rear dual monitors, the single chrome Bearbrick on the glowing blue shelf, and @person_generation clearly visible in the left-midground working at his laptop, while @GhostMascot hovers cleanly on the right with full headroom above its headphones.

Audio: uninterrupted quiet studio room tone, no speech, no music. No subtitles, captions, or invented props.
```

---

### Bloco 04 (`24–32s`) — O Invisível & Convergência Total

- **Anexar no Google Flow:**
  - `<FIRST_FRAME>`: **Último frame exportado do novo vídeo do Bloco 03 (`1920x1080`)**
  - Storyboard: `public/sobre-images/04-storyboards/STORYBOARD 04 · CONVERGENCE.png`
  - Referências: `@person_generation`, `@GhostMascot`, `cenario.png`, `cenario-angulos.png`

```text
<FIRST_FRAME> Continue seamlessly in a single continuous 8-second 1080p shot with zero cuts. Strict visual lock to <FIRST_FRAME> and cenario.png: keep the exact glossy black marble desk (never light wood), the exact wall poster reading "DESIGN, NÃO É SÓ ESTÉTICA.", and @person_generation's exact identity (mid-40s man with transparent eyeglasses, dark-brown wavy mullet, light goatee, navy-blue blazer, white crew-neck t-shirt). Keep @GhostMascot's exact translucent white fabric, two vertical black oval eyes, matte-black headphones with glowing neon magenta rings, and warm golden-amber underglow.

[0.0-2.5s] Starting directly from <FIRST_FRAME>, the camera smoothly pulls back diagonally to the center-front axis while @GhostMascot glides in a graceful arc from the right workstation toward the center-right beside @person_generation.
[2.5-5.5s] Continuous smooth dolly pull-back revealing the full studio symmetrically: vintage analog camera on "BRAND" and "CREATIVE DIRECTION" books on the left, @person_generation centered at his silver MacBook, single matte-black "IDEAS PEOPLE IMPACT" mug and single metal pen holder on the right, and the rear blue widescreen monitor with a single chrome Bearbrick under the warm amber pendant lamp. Do not add neon hexagons, palm plants, or duplicate mugs, cameras, or Bearbricks.
[5.5-8.0s] The camera decelerates smoothly into a balanced wide hero frame and holds a living breathing finale until second 8.0: @GhostMascot gently bobs and tilts its head with soft fabric sway, neon magenta headphone glow pulses subtly, and @person_generation subtly glances up from the laptop screen toward the camera with a calm confident expression (no freeze frame).

Audio: uninterrupted quiet studio room tone, no speech, no music. No subtitles, captions, or extra text overlays.
```
