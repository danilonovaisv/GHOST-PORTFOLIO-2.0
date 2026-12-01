# Gemini Omni 1.2 Flash — Memória do Projeto & Roteiro Single-Take (`/sobre`)

> **Superfície:** Google Flow (`Omni Flash 1.2` · `16:9` · `720p` · `5s` por clipe = `30s` total)  
> **Fluxo:** `Ingredients to Video` + `Storyboard (3x1)` + **Último Frame da Cena Anterior como Frame Inicial** (ou `Omni Extend` ancorado nos keyframes de ângulo `KF-00..KF-06`)  
> **Referências Oficiais:** `https://deepmind.google/models/gemini-omni/prompt-guide/` · `.agents/skills/omni-1-2-flash-video-prompts/`

---

## 1. Memória Corrigida do Projeto (Colar em `Configurações do agente -> Memória`)

> **O que foi corrigido em relação à versão anterior (`SOBRE-2.0.mp4`):**
> 1. **Zero pop-in do Ghost:** `@GhostMascot` já existe desde `0.0s` da Cena 01 (lado esquerdo, altura do ombro).
> 2. **Trava contra duplicação de paredes/props:** `cenario.png` é a única geometria da sala; proibido criar segunda parede cinza, mãos de madeira extras, 2º Bearbrick, abajures extras ou alterar textos impressos.
> 3. **Ângulos reais com macro e close-up:** Cenas 03, 04 e 05 descem para macro na câmera vintage/livros, *truck-right* na mesa e subida ao monitor traseiro usando `KF-02..KF-05` como âncoras de ângulo + storyboards `3x1`.
> 4. **Continuidade frame-a-frame:** Cenas 02 a 06 iniciam obrigatoriamente a partir do **último frame aprovado da cena anterior**.

```text
MEMÓRIA DO PROJETO — PORTFÓLIO /SOBRE (GEMINI OMNI 1.2 FLASH · SINGLE-TAKE)

1. IDENTIDADE E REFERÊNCIAS CANÔNICAS (OBRIGATÓRIO)
- Protagonista (@person_generation): Homem adulto sentado ao centro atrás do MacBook prata, cabelo mullet ondulado castanho-escuro, barba por fazer leve com bigode e cavanhaque, óculos de acetato transparente com hastes azul-royal, blazer azul-marinho, camiseta branca gola careca, corrente prateada, relógio metálico no pulso direito e tatuagens geométricas nos antebraços.
- Mascote (@GhostMascot): Pequeno fantasma flutuante de tecido branco tramado translúcido com dobras naturais e barra ondulada, dois olhos ovais pretos verticais foscos, fones over-ear pretos com anel neon magenta (#f501d3) aceso na lateral externa e brilho âmbar dourado quente emanando por baixo do tecido. NUNCA mudar a cor para laranja, NUNCA remover os fones e NUNCA esconder os dois olhos por completo.
- Cenário Base (cenario.png): Escritório escuro com mesa preta altamente reflexiva, sombras void-black (#040013) e navy (#0b0d3a), luzes azul elétrico (#0048ff) e ciano (#4fe6ff), luminária pendente âmbar à direita.
- Props Fixos (NUNCA duplicar nem inventar novos):
  * Parede esquerda: palmeira + neon azul + painel preto único com "DESIGN, NÃO É SÓ ESTÉTICA." e lista "ESTRATÉGIA / IDEIAS / PESSOAS / TECNOLOGIA / RESULTADOS".
  * Mesa esquerda: câmera analógica vintage preta sobre os livros "BRAND" (topo) e "CREATIVE DIRECTION" (base).
  * Mesa direita: caneca preta "IDEAS / PEOPLE / IMPACT", smartphone deitado e porta-canetas cilíndrico preto.
  * Fundo direito: mural de referências com pôster "GOOD IDEAS BETTER RESULTS", luminária pendente âmbar, monitor widescreen azul e um único Bearbrick cromado.

2. REGRA DE CONTINUIDADE ZERO-CUT (CENA N -> CENA N+1)
- Todas as 6 cenas pertencem a um único plano-sequência contínuo (30s totais em blocos de 5s, 16:9, 720p, 24fps).
- Cena 01 já inicia com @person_generation e @GhostMascot presentes em quadro.
- Cenas 02 a 06 DEVEM iniciar exatamente do último frame aprovado da cena anterior, herdando posição, eixo da câmera, exposição, direção da luz e vetor de movimento de @GhostMascot.
- Quando houver storyboard 3x1 anexado, seguir rigorosamente os 3 beats da esquerda para a direita sem criar cortes, fades, jump cuts ou reconstrução da sala.

3. PROIBIÇÕES ABSOLUTAS
- PROIBIDO: duplicar a parede "DESIGN, NÃO É SÓ ESTÉTICA.", criar objetos novos (segundo Bearbrick, mãos decorativas, abajures extras, cadernos novos), mudar @GhostMascot para laranja, adicionar legendas/títulos/overlays, usar câmera tremida ou cortes entre beats.
- ÁUDIO: Som ambiente contínuo sutil de estúdio (ou silêncio limpo para scroll scrub), sem música, sem fala e sem efeitos dramáticos.
```

---

## 2. Mapa de Anexos por Cena (Ingredientes + Ângulos + Storyboard + Último Frame)

> **Importante:** No Google Flow (`Omni Flash 1.2`), anexe os ingredientes globais e, a partir da **Cena 02**, anexe sempre o **último frame extraído da cena anterior** como quadro inicial + o **storyboard `3x1`** da cena + o **keyframe de ângulo/posição do Ghost** (`KF-0X.png`).
> *Nota:* O arquivo `storyboard-clip-01-3x1.png` foi movido anteriormente para `99-archive/legacy-storyboards/storyboard-clip-01-3x1-vertical-crop.png`; para a Cena 01 use `KF-00.png` + `KF-01.png` (ou regenere o `storyboard-clip-01-3x1.png` horizontal antes).

| Cena | Tempo | Último Frame Anterior (Abertura) | Ângulo / Posição do Ghost | Storyboard `3x1` | Ingredientes Fixos |
| :---: | :---: | :--- | :--- | :--- | :--- |
| **01** | `00–05s` | `02-keyframes/KF-00.png` | `02-keyframes/KF-01.png` | *(pendente horizontal `3x1`)* | `@person_generation`, `@GhostMascot`, `cenario.png` |
| **02** | `05–10s` | `last_frame_cena_01.png` | `02-keyframes/KF-02.png` | `04-storyboards/storyboard-clip-02-3x1.png` | `@person_generation`, `@GhostMascot`, `cenario.png` |
| **03** | `10–15s` | `last_frame_cena_02.png` | `02-keyframes/KF-03.png` | `04-storyboards/storyboard-clip-03-3x1.png` | `@person_generation`, `@GhostMascot`, `cenario.png` |
| **04** | `15–20s` | `last_frame_cena_03.png` | `02-keyframes/KF-04.png` | `04-storyboards/storyboard-clip-04-3x1.png` | `@person_generation`, `@GhostMascot`, `cenario.png` |
| **05** | `20–25s` | `last_frame_cena_04.png` | `02-keyframes/KF-05.png` | `04-storyboards/storyboard-clip-05-3x1.png` | `@person_generation`, `@GhostMascot`, `cenario.png` |
| **06** | `25–30s` | `last_frame_cena_05.png` | `02-keyframes/KF-06.png` | `04-storyboards/storyboard-clip-06-3x1.png` | `@person_generation`, `@GhostMascot`, `cenario.png` |

---

## 3. Prompts Pronto-para-Colar (`Gemini Omni 1.2 Flash`)

### Cena 01 — Presença & Abertura (`00–05s`)
- **Configuração:** Google Flow · `Omni Flash 1.2` · `16:9` · `720p` · `5s`
- **Anexos:** `@person_generation`, `@GhostMascot`, `cenario.png`, `KF-00.png` (quadro inicial), `KF-01.png` (referência de chegada/posição)

```text
One continuous, mechanically stabilized 35mm full-frame medium frontal shot in a single unbroken take, no cuts. Use cenario.png for the exact dark studio architecture, glossy black reflective desk, left manifesto wall ("DESIGN, NÃO É SÓ ESTÉTICA."), vintage camera on stacked "BRAND" and "CREATIVE DIRECTION" books on the left, black "IDEAS / PEOPLE / IMPACT" mug and pen holder on the right, and rear blue monitor with chrome figurine. Use @person_generation for the seated creative director and @GhostMascot for the floating ghost. At the opening frame (matching KF-00.png), @person_generation sits centered behind the open silver MacBook in his navy blazer, white t-shirt, and clear eyeglasses, while @GhostMascot is already present floating calmly on the left midground at shoulder height, glowing magenta headphone ring lit and warm amber underglow reflecting on the books below. 0–2s: The camera begins a slow, smooth axial dolly-in (pushing ~6% closer). @person_generation looks calmly toward the MacBook with subtle natural breathing and quiet typing. 2–5s: Continue the steady axial push-in toward KF-01.png; @GhostMascot bobs gently in weightless hover and begins drifting subtly inward toward the right-hand side of the laptop frame, keeping both vertical black oval eyes, translucent white woven cloth, and magenta-ring headphones sharp. Deep void-black shadows, cool blue MacBook facial illumination, cyan rim lights, and restrained warm amber practical light. By the final frame, camera maintains subtle forward momentum ready for a leftward orbit. Audio: quiet studio room tone, no speech, no music. No titles, subtitles, captions, or extra text overlays.
```

---

### Cena 02 — Manifesto Ghost & Órbita para a Tela (`05–10s`)
- **Configuração:** Google Flow · `Omni Flash 1.2` · `16:9` · `720p` · `5s`
- **Anexos:** **Último frame da Cena 01** (quadro inicial) + `storyboard-clip-02-3x1.png` + `KF-02.png` (posição final) + `@person_generation`, `@GhostMascot`, `cenario.png`

```text
One continuous 35mm cinematic shot continuing directly from the exact final frame of the previous scene in one unbroken single take, no cuts and no room reconstruction. Follow the attached 3x1 storyboard (storyboard-clip-02-3x1.png) strictly in order from left to right, finishing in the exact framing of KF-02.png. Inherit @person_generation, @GhostMascot, and cenario.png with identical wardrobe, glasses, and lighting. 0–2s: Continue the smooth forward camera momentum while blending seamlessly into a slow curved leftward orbit around the front of the desk; @GhostMascot glides smoothly rightward from the left midground toward the shoulder of @person_generation. 2–4s: Mid-orbit parallax brings the single original dark left wall panel ("DESIGN, NÃO É SÓ ESTÉTICA.") cleanly into view behind @GhostMascot without duplicating any wall or text; @GhostMascot tilts 20 degrees forward beside the open silver MacBook, peeking curiously at the glowing screen while keeping its translucent white fabric, two black oval eyes, magenta headphone ring, and warm amber underglow intact. 4–5s: Perform a smooth optical rack focus toward @GhostMascot and the laptop while initiating a gentle downward tilt toward the left foreground desk. Keep deep navy shadows, electric blue monitor glow, and glossy desk reflections stable. Audio: uninterrupted quiet room tone, no speech, no music. No subtitles, captions, or invented text.
```

---

### Cena 03 — O Olhar Antes da Técnica (`10–15s`)
- **Configuração:** Google Flow · `Omni Flash 1.2` · `16:9` · `720p` · `5s`
- **Anexos:** **Último frame da Cena 02** (quadro inicial) + `storyboard-clip-03-3x1.png` + `KF-03.png` (posição final) + `@person_generation`, `@GhostMascot`, `cenario.png`

```text
One continuous 35mm-to-50mm shallow-depth cinematic shot continuing directly from the exact final frame of the previous scene in one unbroken single take, no cuts. Follow the attached 3x1 storyboard (storyboard-clip-03-3x1.png) strictly in order from left to right, arriving cleanly at the framing of KF-03.png. Keep @person_generation, @GhostMascot, and cenario.png consistent. 0–2s: Continue the smooth downward gimbal tilt and gentle dolly-in from eye level toward the lower-left foreground of the glossy black desk, smoothly shifting focus into shallow depth of field as @person_generation and the rear studio soften into rich blue bokeh. 2–4s: Lock razor-sharp macro close-up focus onto the vintage black analog camera resting on the two stacked hardcover books ("BRAND" on top, "CREATIVE DIRECTION" below). Simultaneously, @GhostMascot descends gracefully in weightless flight to hover low just behind and above the vintage camera, tilting its head down to inspect the camera lens while its warm golden-amber underglow illuminates the camera top and book spines and its magenta headphone ring reflects softly on the glass lens. 4–5s: Hold crisp focus on the camera and books while blending smoothly into the start of a low-angle rightward tracking glide across the desk. Audio: uninterrupted quiet room tone, no speech, no music. No subtitles, captions, or altered book titles.
```

---

### Cena 04 — Do Traço à Direção (`15–20s`)
- **Configuração:** Google Flow · `Omni Flash 1.2` · `16:9` · `720p` · `5s`
- **Anexos:** **Último frame da Cena 03** (quadro inicial) + `storyboard-clip-04-3x1.png` + `KF-04.png` (posição final) + `@person_generation`, `@GhostMascot`, `cenario.png`

```text
One continuous low-angle motorized slider tracking shot continuing directly from the exact final frame of the previous scene in one unbroken single take, no cuts. Follow the attached 3x1 storyboard (storyboard-clip-04-3x1.png) strictly in order from left to right, arriving at the framing of KF-04.png. Maintain @person_generation, @GhostMascot, and cenario.png with identical desk props and lighting. 0–2s: Glide smoothly rightward (truck right) at desk level across the glossy black reflective tabletop, leaving the vintage analog camera and books softly exiting the left frame while passing the front edge of the open silver MacBook and the typing hands of @person_generation (softly defocused in the background). 2–4s: Arrive in crisp close-up focus on the right foreground desk tools: the matte-black mug ("IDEAS / PEOPLE / IMPACT"), the flat dark smartphone, and the brushed metal pen holder filled with pens. Simultaneously, @GhostMascot glides smoothly in parallel behind @person_generation and the laptop from left to right, settling into a calm hover just behind and above the pen holder with its translucent white fabric, two black oval eyes, magenta headphone ring, and warm amber underglow clearly preserved. 4–5s: Begin curving the horizontal camera glide smoothly upward into a gentle pedestal-up toward the rear workstation. Audio: uninterrupted quiet room tone, no speech, no music. No subtitles, captions, or invented props.
```

---

### Cena 05 — O Invisível que Conduz (`20–25s`)
- **Configuração:** Google Flow · `Omni Flash 1.2` · `16:9` · `720p` · `5s`
- **Anexos:** **Último frame da Cena 04** (quadro inicial) + `storyboard-clip-05-3x1.png` + `KF-05.png` (posição final) + `@GhostMascot`, `cenario.png`

```text
One continuous gimbal pedestal-up and gentle diagonal dolly-in continuing directly from the exact final frame of the previous scene in one unbroken single take, no cuts. Follow the attached 3x1 storyboard (storyboard-clip-05-3x1.png) strictly in order from left to right, arriving cleanly at the framing of KF-05.png. Maintain @GhostMascot and cenario.png with zero hallucinated objects or misspelled screen text. 0–2s: Elevate smoothly upward past the foreground mug and pen holder (dropping softly out of the bottom edge) while performing a gradual optical rack focus onto the rear-right workstation. 2–4s: Frame the warm amber hanging pendant lamp, the upper moodboard wall with the existing poster ("GOOD IDEAS BETTER RESULTS"), the glowing electric-blue widescreen monitor showing clean abstract cyan light trails, and the single chrome bear figurine below catching sharp amber, blue, and magenta reflections. Simultaneously, @GhostMascot rises diagonally into center-left midground between the pendant lamp and the rear monitor, rotating gently toward the monitor in poised silent observation while keeping both black oval eyes, white woven fabric, magenta headphone ring, and warm amber underglow sharp. 4–5s: Smoothly initiate a gentle diagonal pull-back away from the rear monitor as @GhostMascot begins curving back toward the center of the studio. Audio: uninterrupted quiet room tone, no speech, no music. No subtitles, captions, or extra objects.
```

---

### Cena 06 — Expansão & Convergência Total (`25–30s`)
- **Configuração:** Google Flow · `Omni Flash 1.2` · `16:9` · `720p` · `5s`
- **Anexos:** **Último frame da Cena 05** (quadro inicial) + `storyboard-clip-06-3x1.png` + `KF-06.png` (posição final) + `@person_generation`, `@GhostMascot`, `cenario.png`

```text
One continuous 35mm gimbal diagonal pull-back and gentle centering orbit continuing directly from the exact final frame of the previous scene in one unbroken single take, no cuts. Follow the attached 3x1 storyboard (storyboard-clip-06-3x1.png) strictly in order from left to right, completing the take in the exact wide architectural framing of KF-06.png. Maintain @person_generation, @GhostMascot, and cenario.png with zero extra figurines, zero extra lamps, and zero duplicated walls. 0–2s: Pull smoothly backward and slightly left along a stabilized diagonal arc, widening from the rear blue monitor to reintroduce @person_generation seated calmly at the center behind the open silver MacBook. 2–4s: Settle into balanced deep focus showing the complete unified creative studio: left palm and blue neon, single left manifesto wall ("DESIGN, NÃO É SÓ ESTÉTICA."), vintage camera on "BRAND / CREATIVE DIRECTION" books on the left desk, @person_generation centered in navy blazer and clear glasses, black "IDEAS / PEOPLE / IMPACT" mug and pen holder on the right desk, and the rear monitor, single chrome figurine, and amber pendant lamp. Simultaneously, @GhostMascot glides gracefully back to hover serenely on the right midground beside @person_generation, keeping its translucent white cloth, two black oval eyes, magenta headphone ring, and warm amber underglow sharp. 4–5s: Decelerate gently into a composed wide establishing hold with subtle living breathing and soft cloth buoyancy. Audio: uninterrupted quiet room tone, no speech, no music. No subtitles, captions, or extra text overlays.
```

---

## 4. Correção Cirúrgica via Edição Conversacional (Se Algo Derivar em Uma Cena)

Segundo o guia oficial do Gemini Omni (`Edit through natural conversation`), se uma cena ficar ótima mas tiver **um único defeito localizado** (ex.: texto errado no monitor ou 2º Bearbrick), **não regenere do zero** — use o modo **Edit** no Google Flow com instrução curta terminando em `Keep everything else the same.`:

- **Remover objeto duplicado:** `Remove the second chrome figurine behind the chair. Keep everything else the same.`
- **Corrigir texto no monitor:** `Replace the blue monitor screen artwork with clean abstract glowing electric-blue light lines and no readable text. Keep everything else the same.`
- **Corrigir cor do Ghost:** `Keep the floating ghost strictly translucent white woven fabric with black oval eyes, black headphones with glowing magenta ring, and warm amber glow only underneath its bottom hem. Keep everything else the same.`
