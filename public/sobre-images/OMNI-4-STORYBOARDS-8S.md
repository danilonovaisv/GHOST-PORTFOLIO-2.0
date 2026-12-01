# 4 Storyboards Editoriais (`3:4` · 8 Painéis Cada) + Prompts Gemini Omni (`8s` por Clipe)

> **Estratégia de Produção:** Em vez de comprimir todo o percurso em 1 único vídeo, o *single-take* de **32 segundos** é dividido em **4 blocos de 8 segundos** (`Storyboard 01` a `04`), cada um guiado por uma prancha `3:4 Portrait` com **8 micro-beats** (grid `2×4`).  
> **Regra de Continuidade Zero-Cut:** O painel `08` de cada storyboard é idêntico ao painel `01` do storyboard seguinte — e, ao gerar no Gemini Omni (`Add a storyboard`), você sempre anexa a **prancha do storyboard** + o **último frame extraído do vídeo anterior** (ou `KF-00.png` no Storyboard 01).

---

## Mapa Geral dos 4 Blocos (`00s → 32s`)

| Bloco | Duração | Arco Narrativo | Keyframes Cobertos | Emenda com o Próximo |
| :---: | :---: | :--- | :---: | :--- |
| **Storyboard 01** | `00–08s` | Presença & Órbita Manifesto | `KF-00` → `KF-01` → `KF-02` | Termina no início do *tilt-down* (`KF-02`) |
| **Storyboard 02** | `08–16s` | O Olhar Antes da Técnica (Macro) | `KF-02` → `KF-03` | Termina iniciando o *truck-right* (`KF-03`) |
| **Storyboard 03** | `16–24s` | Do Traço à Direção & Ascensão | `KF-03` → `KF-04` → entrada `KF-05` | Termina subindo para o Bearbrick/monitor |
| **Storyboard 04** | `24–32s` | O Invisível & Convergência Total | `KF-05` → `KF-06` | Fecha em plano geral arquitetural vivo (`KF-06`) |

---

## STORYBOARD 01 (`00–08s`) — Presença & Órbita Manifesto

### 1A. Prompt para Gerar a Prancha `3:4` (Nano Banana Pro / GPT Image 2)
> **Anexar:** `cenario.png`, `GhostMascot.png`, `person_generation.jpg`, `KF-00.png`, `KF-01.png`, `KF-02.png`

```text
GENERATE THE STORYBOARD IMAGE NOW.

TITLE:
GHOST PORTFOLIO 2.0
STORYBOARD 01 · PRESENCE & ORBIT

FORMAT:
• Single-page premium editorial storyboard
• 3:4 Portrait presentation sheet on a crisp pure white (#FFFFFF) background with thin light-grey panel borders
• Creative Direction & Scrollytelling campaign
• Client & production presentation
• 8 cinematic 16:9 widescreen micro-beat scenes arranged in a clean 2-column by 4-row grid with bold numbered captions underneath each frame

HEADER:
• Top-left and top-right minimal black monochrome line icons (cinema camera, 35mm lens, timeline scrub, ghost emblem)
• Centered modern luxury sans-serif typography: "GHOST PORTFOLIO 2.0" (bold) above "STORYBOARD 01 · PRESENCE & ORBIT" (thin)
• Three rounded-rectangle black-outline info cards:
  1. "CLIENT: DANILO NOVAIS"
  2. "ACT I: 00s - 08s"
  3. "FORMAT: SINGLE-TAKE 8s"
• Top-right bulleted block titled "WHY THIS STYLE WORKS":
  • INSTANT PRESENCE
  • GHOST COMPANIONSHIP
  • ORBITAL PARALLAX
  • ZERO-CUT MOMENTUM

STORYBOARD (8 Micro-Beats inside @GhostStudio with void-black shadows, electric blue #0048ff, cyan #4fe6ff, warm amber pendant light, @CreativeLead in navy blazer + white t-shirt + clear glasses, and floating white woven-fabric @GhostMascot with black oval eyes, black headphones with neon magenta ring, and warm amber underglow):
1. "01. OPENING LOCK - Centered frontal studio frame (0s)."
   Matching KF-00.png: @CreativeLead centered behind the open silver laptop; @GhostMascot already present floating calmly on the left at shoulder height.
2. "02. EYE CONTACT - Subtle confident look & breathing (1s)."
   @CreativeLead gazes calmly toward the laptop/lens with natural presence; @GhostMascot hovers with soft cloth ripple and amber glow on the books below.
3. "03. AXIAL DOLLY-IN - Smooth 6% forward push (2s)."
   Camera glides straight forward toward the desk; foreground vintage camera and black mug grow slightly larger with natural parallax.
4. "04. INWARD DRIFT - Ghost begins gliding right (3s)."
   Matching KF-01.png: @GhostMascot drifts inward from the left midground toward the open silver laptop while @CreativeLead focuses on the screen.
5. "05. ORBIT INITIATION - Camera curves smoothly left (4s)."
   Camera transitions seamlessly into a leftward orbital arc around the front of the desk; @GhostMascot glides past the left edge of the laptop.
6. "06. WALL REVEAL - Single manifesto panel in view (5s)."
   Leftward parallax frames the single dark left wall ("DESIGN, NÃO É SÓ ESTÉTICA.") clearly behind @GhostMascot with zero wall duplication.
7. "07. SCREEN PEEK - Ghost leans beside shoulder (6-7s)."
   Matching KF-02.png: @GhostMascot tilts 25 degrees forward beside @CreativeLead's right shoulder, peeking curiously at the glowing laptop screen.
8. "08. TILT HANDOFF - Rack focus & downward cue (8s)."
   Optical rack focus locks onto @GhostMascot and the laptop edge as the camera subtly begins tilting downward toward the left desk.

STYLE:
Clean Apple keynote presentation layout, crisp white & black editorial typography, ultra-realistic 35mm dark studio cinematography inside each 16:9 frame, 8K clarity, zero watermarks.
```

### 1B. Prompt para o Gemini Omni (`Add a storyboard` · `8s`)
> **Anexar:** Prancha `Storyboard 01` + `KF-00.png` (quadro inicial) + `cenario.png`

```text
Show me this story as one continuous, unbroken 8-second 35mm single-take video starting from KF-00.png inside @GhostStudio, with zero cuts, zero fades, and zero duplicated walls. Follow the attached 8-panel storyboard strictly in order starting top left (01 through 08), moving left to right, row by row, along one smooth motorized gimbal trajectory: 0-3s slow axial dolly-in as @CreativeLead works calmly at the silver laptop and @GhostMascot hovers on the left; 3-7s seamless curved leftward orbit revealing the single left wall panel ("DESIGN, NÃO É SÓ ESTÉTICA.") as @GhostMascot glides beside @CreativeLead's shoulder and tilts forward to peek at the screen; 7-8s subtle rack focus and gentle beginning of a downward tilt toward the left desk. Keep @CreativeLead and @GhostMascot (translucent white woven fabric, two black oval eyes, black headphones with glowing magenta ring, warm amber underglow) completely consistent. Audio: quiet studio room tone, no speech, no music. No subtitles or text overlays.
```

---

## STORYBOARD 02 (`08–16s`) — O Olhar Antes da Técnica (Macro)

### 2A. Prompt para Gerar a Prancha `3:4` (Nano Banana Pro / GPT Image 2)
> **Anexar:** `cenario.png`, `GhostMascot.png`, `KF-02.png`, `KF-03.png`

```text
GENERATE THE STORYBOARD IMAGE NOW.

TITLE:
GHOST PORTFOLIO 2.0
STORYBOARD 02 · THE EYE (MACRO)

FORMAT:
• Single-page premium editorial storyboard
• 3:4 Portrait presentation sheet on a crisp pure white (#FFFFFF) background with thin light-grey panel borders
• Creative Direction & Scrollytelling campaign
• Client & production presentation
• 8 cinematic 16:9 widescreen micro-beat scenes arranged in a clean 2-column by 4-row grid with bold numbered captions underneath each frame

HEADER:
• Top-left and top-right minimal black monochrome line icons (35mm lens, vintage camera, macro focus, ghost emblem)
• Centered modern luxury sans-serif typography: "GHOST PORTFOLIO 2.0" (bold) above "STORYBOARD 02 · THE EYE (MACRO)" (thin)
• Three rounded-rectangle black-outline info cards:
  1. "CLIENT: DANILO NOVAIS"
  2. "ACT II-A: 08s - 16s"
  3. "FORMAT: SINGLE-TAKE 8s"
• Top-right bulleted block titled "WHY THIS STYLE WORKS":
  • TACTILE SCALE SHIFT
  • SHALLOW DOF BOKEH
  • ANALOG METAPHOR
  • SEAMLESS HANDOFF

STORYBOARD (8 Micro-Beats inside @GhostStudio with void-black shadows, electric blue #0048ff, cyan #4fe6ff, warm amber glow, and @GhostMascot):
1. "01. INHERITED ANGLE - Left orbit & tilt start (0s)."
   Matching KF-02.png: eye-level three-quarter framing with @GhostMascot leaning beside @CreativeLead's shoulder as the camera begins tilting down.
2. "02. DESCENT BEGINS - Camera drops toward desk (1s)."
   Smooth gimbal descent below laptop height; the vintage black analog camera and stacked books enter larger in the lower-left foreground.
3. "03. GHOST DESCENT - Floating down behind camera (2s)."
   @GhostMascot glides smoothly downward from shoulder height toward the left desk, while @CreativeLead softens into blue background bokeh.
4. "04. RACK FOCUS - Depth narrows onto books (3-4s)."
   Shallow 50mm T1.5 focus pulls crisply onto the hardcover book spines ("BRAND" on top, "CREATIVE DIRECTION" below) reflected on the glossy desk.
5. "05. LENS APPROACH - Ghost inspects vintage camera (5s)."
   @GhostMascot hovers low right behind the vintage analog camera, tilting its head down toward the lens as its warm amber underglow kisses the metal top plate.
6. "06. MACRO DETAIL - Glass lens & neon reflection (6s)."
   Matching KF-03.png: crisp macro close-up on the vintage black analog camera lens catching electric-blue neon and magenta headphone ring reflections.
7. "07. TACTILE HOLD - Amber rim across book textures (7s)."
   Brief poised macro hold showing rich matte leatherette camera texture, crisp book lettering, and @GhostMascot softly breathing in mid-bokeh behind it.
8. "08. TRACKING CUE - Smooth start of truck-right (8s)."
   Keeping low desk-level horizon, camera subtly initiates a smooth lateral glide to the right toward the silver laptop edge.

STYLE:
Clean Apple keynote presentation layout, crisp white & black editorial typography, ultra-realistic shallow-depth 50mm studio cinematography inside each 16:9 frame, 8K clarity, zero watermarks.
```

### 2B. Prompt para o Gemini Omni (`Add a storyboard` · `8s`)
> **Anexar:** Prancha `Storyboard 02` + **Último frame do vídeo 01** + `cenario.png`

```text
Show me this story as one continuous, unbroken 8-second single-take video continuing directly from the exact final frame of the previous clip inside @GhostStudio, with zero cuts and zero fades. Follow the attached 8-panel storyboard strictly in order starting top left (01 through 08), moving left to right, row by row: 0-3s smooth gimbal tilt-down and dolly-in from eye level to the lower-left glossy black desk as @CreativeLead softens into blue bokeh and @GhostMascot descends smoothly behind the vintage camera; 3-7s shallow-depth 50mm macro close-up locked crisply on the vintage black analog camera resting on the "BRAND" and "CREATIVE DIRECTION" books while @GhostMascot hovers low behind the lens illuminating the camera top with its warm amber underglow and reflecting its magenta headphone ring in the glass; 7-8s smooth transition into the start of a low-angle rightward tracking glide across the desk. Keep @GhostMascot (white woven fabric, black oval eyes, magenta-ring black headphones, warm amber underglow) completely consistent. Audio: quiet studio room tone, no speech, no music. No subtitles or text overlays.
```

---

## STORYBOARD 03 (`16–24s`) — Do Traço à Direção & Ascensão

### 3A. Prompt para Gerar a Prancha `3:4` (Nano Banana Pro / GPT Image 2)
> **Anexar:** `cenario.png`, `GhostMascot.png`, `KF-03.png`, `KF-04.png`

```text
GENERATE THE STORYBOARD IMAGE NOW.

TITLE:
GHOST PORTFOLIO 2.0
STORYBOARD 03 · CRAFT & ASCENT

FORMAT:
• Single-page premium editorial storyboard
• 3:4 Portrait presentation sheet on a crisp pure white (#FFFFFF) background with thin light-grey panel borders
• Creative Direction & Scrollytelling campaign
• Client & production presentation
• 8 cinematic 16:9 widescreen micro-beat scenes arranged in a clean 2-column by 4-row grid with bold numbered captions underneath each frame

HEADER:
• Top-left and top-right minimal black monochrome line icons (slider rail, pen tool, desk mug, ghost emblem)
• Centered modern luxury sans-serif typography: "GHOST PORTFOLIO 2.0" (bold) above "STORYBOARD 03 · CRAFT & ASCENT" (thin)
• Three rounded-rectangle black-outline info cards:
  1. "CLIENT: DANILO NOVAIS"
  2. "ACT II-B: 16s - 24s"
  3. "FORMAT: SINGLE-TAKE 8s"
• Top-right bulleted block titled "WHY THIS STYLE WORKS":
  • MOTORIZED SLIDER FLOW
  • PARALLEL GHOST FLIGHT
  • GLOSSY REFLECTIONS
  • UPWARD TRANSITION

STORYBOARD (8 Micro-Beats inside @GhostStudio with void-black shadows, electric blue #0048ff, cyan #4fe6ff, warm amber pendant light, @CreativeLead, and @GhostMascot):
1. "01. MACRO DEPARTURE - Low desk camera exits left (0s)."
   Matching KF-03.png: low desk-level close-up on the vintage analog camera and books as the camera begins gliding rightward.
2. "02. TABLETOP GLIDE - Passing silver laptop front (1-2s)."
   Low-angle motorized slider skims across the glossy black tabletop past the front edge of the open silver laptop, with @CreativeLead's typing hands softly blurred above.
3. "03. PARALLEL FLIGHT - Ghost crosses behind laptop (3s)."
   Mid-crossing view: @GhostMascot glides fluidly from left to right behind @CreativeLead and the laptop while the right-side mug enters the frame.
4. "04. RIGHT ARRIVAL - Mug & pen holder enter focus (4s)."
   Focus sharpens onto the matte-black mug ("IDEAS / PEOPLE / IMPACT") and flat dark smartphone on the glossy desk as the vintage camera is completely gone.
5. "05. CRAFT TOOLS LOCK - Pen holder & Ghost hover (5s)."
   Matching KF-04.png: crisp close-up on the black mug, smartphone, and brushed metal pen holder filled with pens, with @GhostMascot hovering calmly behind the pen holder.
6. "06. PEDESTAL CURVE - Camera begins rising upward (6s)."
   Slider motion curves smoothly upward into a gentle pedestal-up; the mug and smartphone begin dropping out of the lower edge.
7. "07. FOREGROUND CLEAR - Pen holder drops in bokeh (7s)."
   Camera rises past the top tips of the pens; the horizontal blue LED strip and chrome bear figurine begin emerging in the rear-right background.
8. "08. REAR LOCK - Ascending toward blue monitor (8s)."
   Progressive rack focus shifts from the desk plane toward @GhostMascot rising diagonally into the rear-right workstation.

STYLE:
Clean Apple keynote presentation layout, crisp white & black editorial typography, ultra-realistic motorized slider cinematography inside each 16:9 frame, 8K clarity, zero watermarks.
```

### 3B. Prompt para o Gemini Omni (`Add a storyboard` · `8s`)
> **Anexar:** Prancha `Storyboard 03` + **Último frame do vídeo 02** + `cenario.png`

```text
Show me this story as one continuous, unbroken 8-second single-take video continuing directly from the exact final frame of the previous clip inside @GhostStudio, with zero cuts and zero fades. Follow the attached 8-panel storyboard strictly in order starting top left (01 through 08), moving left to right, row by row: 0-3s low-angle motorized slider truck-right tracking smoothly across the glossy black desk past the open silver laptop and @CreativeLead's typing hands while @GhostMascot glides in parallel behind the laptop from left to right; 3-6s crisp close-up focus locked on the matte-black mug ("IDEAS / PEOPLE / IMPACT"), flat smartphone, and brushed metal pen holder on the right while @GhostMascot hovers calmly behind the pen holder; 6-8s smooth upward curve into a gentle gimbal pedestal-up rising past the pen holder toward the rear blue LED strip and chrome figurine. Keep @CreativeLead and @GhostMascot (translucent white woven fabric, two black oval eyes, magenta-ring black headphones, warm amber underglow) completely consistent. Audio: quiet studio room tone, no speech, no music. No subtitles or text overlays.
```

---

## STORYBOARD 04 (`24–32s`) — O Invisível & Convergência Total

### 4A. Prompt para Gerar a Prancha `3:4` (Nano Banana Pro / GPT Image 2)
> **Anexar:** `cenario.png`, `GhostMascot.png`, `person_generation.jpg`, `KF-05.png`, `KF-06.png`

```text
GENERATE THE STORYBOARD IMAGE NOW.

TITLE:
GHOST PORTFOLIO 2.0
STORYBOARD 04 · CONVERGENCE

FORMAT:
• Single-page premium editorial storyboard
• 3:4 Portrait presentation sheet on a crisp pure white (#FFFFFF) background with thin light-grey panel borders
• Creative Direction & Scrollytelling campaign
• Client & production presentation
• 8 cinematic 16:9 widescreen micro-beat scenes arranged in a clean 2-column by 4-row grid with bold numbered captions underneath each frame

HEADER:
• Top-left and top-right minimal black monochrome line icons (widescreen monitor, pendant light, wide-angle lens, ghost emblem)
• Centered modern luxury sans-serif typography: "GHOST PORTFOLIO 2.0" (bold) above "STORYBOARD 04 · CONVERGENCE" (thin)
• Three rounded-rectangle black-outline info cards:
  1. "CLIENT: DANILO NOVAIS"
  2. "ACT III: 24s - 32s"
  3. "FORMAT: SINGLE-TAKE 8s"
• Top-right bulleted block titled "WHY THIS STYLE WORKS":
  • ARCHITECTURAL REVEAL
  • CURATORIAL POISE
  • FULL-STUDIO SYNTHESIS
  • LIVING HERO HOLD

STORYBOARD (8 Micro-Beats inside @GhostStudio with void-black shadows, electric blue #0048ff, cyan #4fe6ff, warm amber pendant light, @CreativeLead, and @GhostMascot):
1. "01. PEDESTAL ARRIVAL - Rising to rear workstation (0s)."
   Camera rises cleanly to eye-level with the rear-right workstation; the warm amber pendant lamp and blue rear monitor fill the right frame.
2. "02. SILENT CURATOR - Ghost faces blue monitor (1-2s)."
   Matching KF-05.png: @GhostMascot hovers center-left facing right toward the glowing blue widescreen monitor with clean abstract cyan light trails, single chrome bear figurine below, and moodboard ("GOOD IDEAS BETTER RESULTS") above.
3. "03. DIAGONAL PULL-BACK - Widening away from wall (3s)."
   Camera begins a smooth diagonal backward pull-back and gentle leftward orbit away from the rear monitor.
4. "04. DIRECTOR RE-ENTRY - Creative lead enters left (4s)."
   @CreativeLead re-enters the left-center frame seated calmly at his open silver laptop while @GhostMascot begins curving back toward him.
5. "05. RETURN FLIGHT - Ghost arcs beside director (5s)."
   @GhostMascot glides gracefully through the air from the rear monitor back toward the right side of @CreativeLead in quiet synergy.
6. "06. ECOSYSTEM REVEAL - All studio landmarks align (6s)."
   Wide 35mm framing reveals left palm and blue neon, single left manifesto wall ("DESIGN, NÃO É SÓ ESTÉTICA."), vintage camera + books on left desk, mug + pen holder on right desk, and rear monitor.
7. "07. HERO SETTLE - Deceleration to balanced wide (7s)."
   Matching KF-06.png: camera decelerates smoothly into a balanced architectural wide shot with @CreativeLead centered and @GhostMascot hovering serenely on his right.
8. "08. LIVING FINALE - Calm breathing & ambient glow (8s)."
   Final composed wide hold with subtle living breathing, gentle cloth buoyancy, and crisp blue and amber reflections across the glossy black desk.

STYLE:
Clean Apple keynote presentation layout, crisp white & black editorial typography, ultra-realistic 35mm architectural cinematography inside each 16:9 frame, 8K clarity, zero watermarks.
```

### 4B. Prompt para o Gemini Omni (`Add a storyboard` · `8s`)
> **Anexar:** Prancha `Storyboard 04` + **Último frame do vídeo 03** + `cenario.png`

```text
Show me this story as one continuous, unbroken 8-second 35mm single-take video continuing directly from the exact final frame of the previous clip inside @GhostStudio, with zero cuts, zero fades, zero extra figurines, and zero duplicated walls. Follow the attached 8-panel storyboard strictly in order starting top left (01 through 08), moving left to right, row by row: 0-2s complete the pedestal-up onto the rear-right workstation with @GhostMascot hovering calmly facing the glowing blue widescreen monitor (clean abstract cyan light trails, warm amber pendant lamp, moodboard, and single chrome bear figurine below); 2-6s smooth diagonal gimbal pull-back and gentle centering orbit widening to reintroduce @CreativeLead seated calmly at the center silver laptop while @GhostMascot glides gracefully back to hover on his right midground; 6-8s gentle deceleration into the balanced wide architectural shot of the complete studio with subtle breathing and soft cloth buoyancy. Keep @CreativeLead and @GhostMascot (translucent white woven fabric, two black oval eyes, magenta-ring black headphones, warm amber underglow) completely consistent. Audio: quiet studio room tone, no speech, no music. No subtitles or text overlays.
```
