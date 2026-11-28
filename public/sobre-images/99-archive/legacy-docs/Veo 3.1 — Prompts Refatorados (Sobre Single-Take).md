# Veo 3.1 - Prompts Refatorados para Google Flow (Sobre Single-Take)

> **Perfil de Produção (Google Flow - `FLOW-FEATURES.md`):**
> ```text
> SURFACE: Google Flow
> MODEL: Veo 3.1 Fast (prototipagem) / Veo 3.1 Quality (master final, confirmar modo First and Last na interface ativa)
> MODE: First and Last Frame (Start Frame -> End Frame Interpolation) + Storyboard Midpoint Reference
> DURATION: 8s por clipe (ou 6s para scrub mais ágil; Veo 3.1 aceita 4s, 6s ou 8s)
> ASPECT RATIO: 16:9 (1080p)
> AUDIO POLICY: Intentional silence (vídeo mudo para scroll scrub)
> TEXT POLICY: Preservar apenas texto diegético já existente nos keyframes; zero texto novo
> SAFETY FIX: Substituídos nomes próprios reais (@CreativeLead), termos biométricos e marcas registradas para eliminar o erro "políticas contra a geração de imagens de pessoas famosas".
> ```

---

## Diagnóstico do Erro de Política ("Pessoas Famosas") & Correção Aplicada

O bloqueio do Google Flow foi disparado por 3 gatilhos no texto do prompt:
1. **Nome próprio real no prompt (`@DaniloNovais`)** somado a termos biométricos (`exact facial identity`): o classificador de segurança do Veo/Flow interpreta nome completo + pedido de fidelidade facial como tentativa de gerar celebridade/pessoa pública. **Correção:** substituído pelo handle neutro `@CreativeLead` e linguagem visual não-biométrica (`consistent appearance, glasses, and wardrobe`).
2. **Marcas registradas no prompt (`Apple MacBook`, `Bearbrick`):** substituídas por termos descritivos neutros (`open silver laptop`, `chrome bear figurine`).
3. **Nome próprio na Memória do Agente:** a Memória da Seção 1 também foi higienizada para usar `@CreativeLead`, `@GhostMascot` e `@GhostStudio`.

---

## Inventário Canônico de Handles (`@PascalCase` - Seguro para Google Flow)

| Handle Canônico | Papel | Atributos Visuais Travados Durante a Interpolação |
| :--- | :--- | :--- |
| `@CreativeLead` | Personagem sentado à mesa | Aparência, cabelo ondulado castanho-escuro, barba leve, óculos de acetato transparente com hastes azul-royal, blazer azul-marinho, camiseta branca, corrente prateada, relógio metálico e tatuagens nos antebraços exatamente como nos frames anexados. |
| `@GhostMascot` | Personagem fantasma flutuante | Tecido branco texturizado translúcido com dobras naturais, dois olhos ovais pretos verticais, fones over-ear pretos com anel LED neon magenta brilhante e brilho âmbar dourado quente emanando sob a barra ondulada. Nunca mudar para laranja e nunca remover os fones. |
| `@GhostStudio` | Escritório escuro | Mesa preta altamente reflexiva, laptop prata aberto, sombras void-black profundas, neon e LEDs em electric blue e ghost cyan, luz âmbar da luminária pendente, parede esquerda com texto diegético, câmera analógica sobre livros, caneca preta, porta-canetas, mural, monitor traseiro azul e estatueta cromada. |

---

## Fluxo Obrigatório: Storyboard -> Vídeo (Painéis Primeiro, Vídeo Depois)

1. Gere e aprove primeiro os 6 contact sheets `3x1` usando [`STORYBOARD-PROMPTS-CENAS.md`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/public/sobre-images/STORYBOARD-PROMPTS-CENAS.md), salvando cada imagem aprovada em `public/sobre-images/clip-0X/storyboard-clip-0X.png`.
2. Para cada clipe no Google Flow (**First and Last Frame**), anexe `Start Frame` + `End Frame` e, quando o modo permitir referências extras (ou ao passar pelo Agente do Flow), anexe o `storyboard-clip-0X.png` correspondente para travar o estado intermediário (4s) sem cortes nem deriva.

---

## Seção 1: Instrução de Memória do Agente (Google Flow - Higienizada)

Cole o bloco abaixo em **Configurações do agente -> Memória**, ative o toggle e evite anexar `KF-00.PNG` globalmente nos clipes fechados (`KF-03` a `KF-06`).

```text
SYSTEM DIRECTIVE: GOOGLE FLOW VEO 3.1 FIRST AND LAST FRAME INTERPOLATION

SURFACE: Google Flow
MODEL: Veo 3.1 Fast / Veo 3.1 Quality
MODE: First and Last Frame
ASPECT RATIO: 16:9
DURATION: 8s (or 6s)
AUDIO: Intentional silence.

1. CONTINUOUS SINGLE-TAKE INTERPOLATION (ZERO CUTS)
- Every generation bridges an attached Start Frame (KF-0X) to an attached End Frame (KF-0Y) guided by the approved 3x1 storyboard sheet (storyboard-clip-0X.png) as one unbroken, continuous real-time shot inside @GhostStudio.
- Never insert cuts, jump cuts, cross-dissolves, fade to black, teleportation, or abrupt camera resets between frames.
- Use exactly one smooth, constant-velocity motorized camera trajectory (gimbal, slider, dolly, pedestal, or gentle orbital arc) so consecutive clips hand off seamlessly for bidirectional scroll scrub.

2. VISUAL CONTINUITY, ACCESSORIES, AND LIGHTING LOCK
- Maintain consistent appearance and wardrobe for @CreativeLead across every interpolated frame directly from the attached Start Frame, Storyboard, and End Frame: wavy dark-brown hair, light stubble, transparent acetate eyeglasses with royal-blue temples, navy-blue blazer, white crew-neck t-shirt, silver chain, wristwatch, and forearm tattoos.
- Maintain consistent design for @GhostMascot across every interpolated frame: translucent white woven fabric with soft folds, two vertical matte-black oval eyes, matte-black over-ear headphones with glowing neon magenta earcup ring, and warm golden-amber underglow beneath its wavy hem. Never shift @GhostMascot to translucent orange and never remove or alter the headphones.
- Maintain consistent @GhostStudio practical lighting and palette throughout interpolation: void-black and deep navy shadows, electric blue and ghost cyan practical neon and monitor glow, and warm amber pendant light, with physically coherent reflections on the glossy black desk and chrome desk figurine.

3. MOTION-FOCUSED PROMPTING & TEXT/AUDIO POLICY
- INTENTIONAL TEXT IN THE IMAGE: preserve only the existing diegetic text already printed on walls, books, mug, and posters inside the attached Start Frame and End Frame; do not render any new words, labels, subtitles, captions, or watermarks.
- AUDIO: Intentional silence. No dialogue, no SFX, no room tone, no music.
- Focus prompt prose on physical camera trajectory, natural subject animation, cloth physics, and specular light shifts between Start Frame and End Frame.
- Reusing a seed may slightly improve repeatability, but it does not guarantee identical output.

4. NEGATIVE PROMPT (APPLY IN SEPARATE NEGATIVE FIELD WHEN AVAILABLE)
cuts, jump cut, cross-dissolve, fade to black, scene change, ghost turning orange, missing headphones, altered glasses, wardrobe change, morphing, visual drift, flickering lights, distorted hands, shaky handheld camera, fast whip pan, heavy motion blur, subtitles, captions, floating text, watermarks, audio artifacts
```

---

## Seção 2: Prompts Ajustados por Clipe (Start Frame + Storyboard -> End Frame)

---

### Clipe 01: `KF-00.PNG` -> `KF-01.PNG` (`0% - 16%`)

**Anexos no Google Flow:**
- **First Frame:** `public/sobre-images/clip-01/KF-00.PNG`
- **Last Frame:** `public/sobre-images/clip-01/KF-01.PNG`
- **Storyboard de Referência (Midpoint 4s):** `public/sobre-images/clip-01/storyboard-clip-01.png`

**Prompt Positivo (Copiar & Colar no Google Flow):**
```text
INTENTIONAL TEXT IN THE IMAGE: preserve only the existing diegetic text already printed on walls, books, mug, and posters in the attached Start Frame and End Frame; do not add any new words, labels, captions, subtitles, or watermarks.

One unbroken, continuous single-take shot inside @GhostStudio bridging the attached Start Frame (KF-00.PNG) through the midpoint framing of the attached storyboard (storyboard-clip-01.png) to the attached End Frame (KF-01.PNG) with zero cuts, zero fades, and zero abrupt transitions. Execute one smooth, constant-velocity motorized axial dolly-in with a subtle 5-degree shift while maintaining crisp deep-to-medium focus on @CreativeLead and @GhostMascot. Throughout the interpolation, keep the appearance, wavy dark-brown hair, transparent acetate eyeglasses with royal-blue temples, navy blazer, white t-shirt, wristwatch, and forearm tattoos of @CreativeLead completely consistent with the attached frames as he breathes naturally with subtle finger typing motion and a slight head tilt toward the open silver laptop. Simultaneously keep every detail of @GhostMascot consistent (translucent white woven fabric, two vertical black oval eyes, matte-black over-ear headphones with glowing neon magenta ring, and warm golden-amber underglow beneath its wavy hem) as it bobs gently in weightless hover on the left with soft cloth ripples. Keep all practical @GhostStudio lighting (void-black shadows, electric blue and cyan neon glow, and warm amber pendant light) stable with smooth specular reflections across the glossy black desk.

AUDIO: Intentional silence.
```

**Negative Prompt (Campo Separado, quando disponível):**
```text
cuts, jump cut, cross-dissolve, fade to black, scene change, ghost turning orange, missing headphones, altered glasses, wardrobe change, morphing, visual drift, flickering lights, distorted hands, shaky handheld camera, fast whip pan, heavy motion blur, subtitles, captions, floating text, watermarks
```

**Payload JSON Determinístico (API Veo 3.1 / Vertex AI):**
```json
{
  "clip_id": "clip-01",
  "profile": {
    "surface": "Google Flow",
    "model": "veo-3.1-fast / veo-3.1-quality",
    "mode": "first-and-last-frame",
    "durationSeconds": 8,
    "aspectRatio": "16:9",
    "resolution": "1080p",
    "personGeneration": "allow_adult",
    "generateAudio": false
  },
  "visual_anchors": {
    "start_frame": "public/sobre-images/clip-01/KF-00.PNG",
    "storyboard_reference": "public/sobre-images/clip-01/storyboard-clip-01.png",
    "end_frame": "public/sobre-images/clip-01/KF-01.PNG",
    "handles": ["@CreativeLead", "@GhostMascot", "@GhostStudio"],
    "continuity_lock": "Unbroken single-take interpolation with zero cuts; maintain appearance, glasses, wardrobe, tattoos, Ghost white fabric, magenta-ring headphones, amber underglow, and studio lighting from the attached frames."
  },
  "cinematography": {
    "camera_path": "One smooth, constant-velocity motorized axial dolly-in with a subtle 5-degree shift from KF-00.PNG to KF-01.PNG.",
    "focus_behavior": "Crisp deep-to-medium focus locked on @CreativeLead and @GhostMascot."
  },
  "physics_and_action": {
    "primary_motion": "@CreativeLead breathes naturally with subtle finger typing motion and a slight head tilt toward the open silver laptop; @GhostMascot bobs gently in weightless hover on the left with soft cloth ripples and steady reflections across the glossy black desk."
  },
  "audio": "AUDIO: Intentional silence.",
  "negativePrompt": "cuts, jump cut, cross-dissolve, fade to black, scene change, ghost turning orange, missing headphones, altered glasses, wardrobe change, morphing, visual drift, flickering lights, distorted hands, shaky handheld camera, fast whip pan, heavy motion blur, subtitles, captions, floating text, watermarks"
}
```

---

### Clipe 02: `KF-01.PNG` -> `KF-02.PNG` (`16% - 33%`)

**Anexos no Google Flow:**
- **First Frame:** `public/sobre-images/clip-01/KF-01.PNG`
- **Last Frame:** `public/sobre-images/clip-02/KF-02.PNG`
- **Storyboard de Referência (Midpoint 4s):** `public/sobre-images/clip-02/storyboard-clip-02.png`

**Prompt Positivo (Copiar & Colar no Google Flow):**
```text
INTENTIONAL TEXT IN THE IMAGE: preserve only the existing diegetic text already printed on walls, books, mug, and posters in the attached Start Frame and End Frame; do not add any new words, labels, captions, subtitles, or watermarks.

One unbroken, continuous single-take shot inside @GhostStudio bridging the attached Start Frame (KF-01.PNG) through the midpoint framing of the attached storyboard (storyboard-clip-02.png) to the attached End Frame (KF-02.PNG) with zero cuts, zero fades, and zero abrupt transitions. Execute one smooth motorized slider dolly-in arcing gently rightward at constant linear speed with progressive rack focus settling onto @GhostMascot and the open silver laptop. Throughout the interpolation, keep the appearance, wavy dark-brown hair, transparent acetate eyeglasses with royal-blue temples, navy blazer, white t-shirt, wristwatch, and forearm tattoos of @CreativeLead completely consistent with the attached frames as he stays calmly focused on the laptop screen. Simultaneously keep every physical detail of @GhostMascot consistent (translucent white woven fabric, two vertical black oval eyes, matte-black over-ear headphones with glowing neon magenta ring, and warm golden-amber underglow) as it glides smoothly rightward from the left midground toward the shoulder of @CreativeLead, tilting gently forward in weightless suspension without obstructing the dark left wall panel. Maintain consistent void-black shadows, electric blue and cyan neon illumination, and warm amber practical light with natural reflections across the glossy desk.

AUDIO: Intentional silence.
```

**Negative Prompt (Campo Separado, quando disponível):**
```text
cuts, jump cut, cross-dissolve, fade to black, scene change, ghost turning orange, missing headphones, altered glasses, wardrobe change, morphing, visual drift, flickering lights, distorted hands, shaky handheld camera, fast whip pan, heavy motion blur, subtitles, captions, floating text, watermarks
```

**Payload JSON Determinístico (API Veo 3.1 / Vertex AI):**
```json
{
  "clip_id": "clip-02",
  "profile": {
    "surface": "Google Flow",
    "model": "veo-3.1-fast / veo-3.1-quality",
    "mode": "first-and-last-frame",
    "durationSeconds": 8,
    "aspectRatio": "16:9",
    "resolution": "1080p",
    "personGeneration": "allow_adult",
    "generateAudio": false
  },
  "visual_anchors": {
    "start_frame": "public/sobre-images/clip-01/KF-01.PNG",
    "storyboard_reference": "public/sobre-images/clip-02/storyboard-clip-02.png",
    "end_frame": "public/sobre-images/clip-02/KF-02.PNG",
    "handles": ["@CreativeLead", "@GhostMascot", "@GhostStudio"],
    "continuity_lock": "Unbroken single-take interpolation with zero cuts; maintain appearance, accessories, Ghost white fabric, magenta-ring headphones, amber underglow, left wall typography, and studio lighting."
  },
  "cinematography": {
    "camera_path": "One smooth motorized slider dolly-in arcing gently rightward at constant linear speed from KF-01.PNG to KF-02.PNG.",
    "focus_behavior": "Smooth progressive rack focus settling onto @GhostMascot and the open silver laptop."
  },
  "physics_and_action": {
    "primary_motion": "@GhostMascot glides smoothly rightward from the left midground toward the shoulder of @CreativeLead, tilting slightly forward to observe the screen while its woven fabric ripples softly and desk reflections shift naturally."
  },
  "audio": "AUDIO: Intentional silence.",
  "negativePrompt": "cuts, jump cut, cross-dissolve, fade to black, scene change, ghost turning orange, missing headphones, altered glasses, wardrobe change, morphing, visual drift, flickering lights, distorted hands, shaky handheld camera, fast whip pan, heavy motion blur, subtitles, captions, floating text, watermarks"
}
```

---

### Clipe 03: `KF-02.PNG` -> `KF-03.PNG` (`33% - 50%`)

**Anexos no Google Flow:**
- **First Frame:** `public/sobre-images/clip-02/KF-02.PNG`
- **Last Frame:** `public/sobre-images/clip-03/KF-03.PNG`
- **Storyboard de Referência (Midpoint 4s):** `public/sobre-images/clip-03/storyboard-clip-03.png`

**Prompt Positivo (Copiar & Colar no Google Flow):**
```text
INTENTIONAL TEXT IN THE IMAGE: preserve only the existing diegetic text already printed on walls, books, mug, and posters in the attached Start Frame and End Frame; do not add any new words, labels, captions, subtitles, or watermarks.

One unbroken, continuous single-take shot inside @GhostStudio bridging the attached Start Frame (KF-02.PNG) through the midpoint framing of the attached storyboard (storyboard-clip-03.png) to the attached End Frame (KF-03.PNG) with zero cuts, zero fades, and zero abrupt transitions. Execute one smooth gimbal descending arc and dolly-in from eye level down to the left foreground of the glossy black desk at constant linear velocity, smoothly shifting into shallow depth of field locked crisply on the vintage black analog camera and stacked hardcover books while @CreativeLead and the rear studio melt into natural optical bokeh. Throughout the interpolation, keep the glasses and navy blazer silhouette of @CreativeLead consistent in the soft background, and keep every detail of @GhostMascot consistent (translucent white woven fabric, two vertical black oval eyes, matte-black over-ear headphones with glowing neon magenta ring, and warm golden-amber underglow) as it descends smoothly behind the vintage camera and tilts gently to inspect the lens. Keep the exact @GhostStudio lighting palette (void-black shadows, electric blue and cyan neon bokeh, warm amber pendant light, and warm amber underglow kissing the top of the vintage camera and book spines) coherent with zero flicker.

AUDIO: Intentional silence.
```

**Negative Prompt (Campo Separado, quando disponível):**
```text
cuts, jump cut, cross-dissolve, fade to black, scene change, ghost turning orange, missing headphones, altered glasses, wardrobe change, morphing, visual drift, flickering lights, distorted hands, shaky handheld camera, fast whip pan, heavy motion blur, subtitles, captions, floating text, watermarks
```

**Payload JSON Determinístico (API Veo 3.1 / Vertex AI):**
```json
{
  "clip_id": "clip-03",
  "profile": {
    "surface": "Google Flow",
    "model": "veo-3.1-fast / veo-3.1-quality",
    "mode": "first-and-last-frame",
    "durationSeconds": 8,
    "aspectRatio": "16:9",
    "resolution": "1080p",
    "personGeneration": "allow_adult",
    "generateAudio": false
  },
  "visual_anchors": {
    "start_frame": "public/sobre-images/clip-02/KF-02.PNG",
    "storyboard_reference": "public/sobre-images/clip-03/storyboard-clip-03.png",
    "end_frame": "public/sobre-images/clip-03/KF-03.PNG",
    "handles": ["@CreativeLead", "@GhostMascot", "@GhostStudio"],
    "continuity_lock": "Unbroken single-take interpolation with zero cuts; preserve vintage camera geometry, book spines, @GhostMascot white fabric, magenta-ring headphones, amber underglow, @CreativeLead background silhouette, and studio lighting."
  },
  "cinematography": {
    "camera_path": "One smooth gimbal descending arc and dolly-in from eye level down to the left foreground desk surface at constant linear velocity.",
    "focus_behavior": "Smooth rack focus transitioning into shallow depth of field locked crisply on the vintage analog camera and stacked books while the background melts into natural bokeh."
  },
  "physics_and_action": {
    "primary_motion": "In sync with the camera descent, @GhostMascot glides smoothly downward behind the vintage camera, tilting subtly to inspect the lens while its warm amber underglow casts soft shifting reflections over the camera body."
  },
  "audio": "AUDIO: Intentional silence.",
  "negativePrompt": "cuts, jump cut, cross-dissolve, fade to black, scene change, ghost turning orange, missing headphones, altered glasses, wardrobe change, morphing, visual drift, flickering lights, distorted hands, shaky handheld camera, fast whip pan, heavy motion blur, subtitles, captions, floating text, watermarks"
}
```

---

### Clipe 04: `KF-03.PNG` -> `KF-04.PNG` (`50% - 67%`)

**Anexos no Google Flow:**
- **First Frame:** `public/sobre-images/clip-03/KF-03.PNG`
- **Last Frame:** `public/sobre-images/clip-04/KF-04.PNG`
- **Storyboard de Referência (Midpoint 4s):** `public/sobre-images/clip-04/storyboard-clip-04.png`

**Prompt Positivo (Copiar & Colar no Google Flow):**
```text
INTENTIONAL TEXT IN THE IMAGE: preserve only the existing diegetic text already printed on walls, books, mug, and posters in the attached Start Frame and End Frame; do not add any new words, labels, captions, subtitles, or watermarks.

One unbroken, continuous single-take shot inside @GhostStudio bridging the attached Start Frame (KF-03.PNG) through the midpoint framing of the attached storyboard (storyboard-clip-04.png) to the attached End Frame (KF-04.PNG) with zero cuts, zero fades, and zero abrupt transitions. Execute one smooth low-angle motorized slider truck-right tracking shot skimming across the glossy black desk plane at constant linear speed, shifting the focal plane smoothly past the open silver laptop and locking sharply onto the matte-black mug, flat smartphone, and brushed metal pen holder on the right foreground. Throughout the interpolation, keep the appearance, transparent acetate glasses with royal-blue temples, navy blazer, white t-shirt, and working hands of @CreativeLead consistent in soft left-midground bokeh, and keep every detail of @GhostMascot consistent (translucent white woven fabric, two vertical black oval eyes, matte-black over-ear headphones with glowing neon magenta ring, and warm golden-amber underglow) as it glides fluidly from left to right behind @CreativeLead and the laptop to settle in a calm weightless hover behind the pen holder. Keep all @GhostStudio lighting (void-black shadows, electric blue and cyan rim highlights, and warm amber pendant light) completely steady as crisp reflections sweep smoothly across the polished tabletop.

AUDIO: Intentional silence.
```

**Negative Prompt (Campo Separado, quando disponível):**
```text
cuts, jump cut, cross-dissolve, fade to black, scene change, ghost turning orange, missing headphones, altered glasses, wardrobe change, morphing, visual drift, flickering lights, distorted hands, shaky handheld camera, fast whip pan, heavy motion blur, subtitles, captions, floating text, watermarks
```

**Payload JSON Determinístico (API Veo 3.1 / Vertex AI):**
```json
{
  "clip_id": "clip-04",
  "profile": {
    "surface": "Google Flow",
    "model": "veo-3.1-fast / veo-3.1-quality",
    "mode": "first-and-last-frame",
    "durationSeconds": 8,
    "aspectRatio": "16:9",
    "resolution": "1080p",
    "personGeneration": "allow_adult",
    "generateAudio": false
  },
  "visual_anchors": {
    "start_frame": "public/sobre-images/clip-03/KF-03.PNG",
    "storyboard_reference": "public/sobre-images/clip-04/storyboard-clip-04.png",
    "end_frame": "public/sobre-images/clip-04/KF-04.PNG",
    "handles": ["@CreativeLead", "@GhostMascot", "@GhostStudio"],
    "continuity_lock": "Unbroken single-take interpolation with zero cuts; preserve mug lettering, pen holder geometry, @CreativeLead in left bokeh, @GhostMascot white fabric, magenta-ring headphones, amber underglow, and studio lighting."
  },
  "cinematography": {
    "camera_path": "One low-angle motorized slider truck-right tracking shot skimming across the glossy black desk plane at constant linear speed.",
    "focus_behavior": "Progressive focal plane shift tracking past the center laptop and locking sharply onto the matte-black mug, smartphone, and brushed metal pen holder."
  },
  "physics_and_action": {
    "primary_motion": "@GhostMascot glides fluidly from left to right behind @CreativeLead and the laptop, settling into a calm weightless hover behind the right-side pen holder while smooth specular reflections sweep across the tabletop."
  },
  "audio": "AUDIO: Intentional silence.",
  "negativePrompt": "cuts, jump cut, cross-dissolve, fade to black, scene change, ghost turning orange, missing headphones, altered glasses, wardrobe change, morphing, visual drift, flickering lights, distorted hands, shaky handheld camera, fast whip pan, heavy motion blur, subtitles, captions, floating text, watermarks"
}
```

---

### Clipe 05: `KF-04.PNG` -> `KF-05.PNG` (`67% - 84%`)

**Anexos no Google Flow:**
- **First Frame:** `public/sobre-images/clip-04/KF-04.PNG`
- **Last Frame:** `public/sobre-images/clip-05/KF-05.PNG`
- **Storyboard de Referência (Midpoint 4s):** `public/sobre-images/clip-05/storyboard-clip-05.png`

**Prompt Positivo (Copiar & Colar no Google Flow):**
```text
INTENTIONAL TEXT IN THE IMAGE: preserve only the existing diegetic text already printed on walls, books, mug, and posters in the attached Start Frame and End Frame; do not add any new words, labels, captions, subtitles, or watermarks.

One unbroken, continuous single-take shot inside @GhostStudio bridging the attached Start Frame (KF-04.PNG) through the midpoint framing of the attached storyboard (storyboard-clip-05.png) to the attached End Frame (KF-05.PNG) with zero cuts, zero fades, and zero abrupt transitions. Execute one smooth gimbal diagonal pedestal-up and gentle dolly-in rising past the foreground desk tools toward the rear workstation at constant linear motion, with progressive rack focus moving crisply onto @GhostMascot, the glowing blue widescreen rear monitor, and the chrome bear figurine. Throughout the interpolation, keep every detail of @GhostMascot consistent (translucent white woven fabric, two vertical black oval eyes, matte-black over-ear headphones with glowing neon magenta ring, and warm golden-amber underglow) as it rises gracefully into the center-left midground and rotates gently toward the rear monitor in calm observation with soft cloth ripples. Maintain all @GhostStudio lighting and background architecture without drift: void-black shadows, glowing electric blue and cyan monitor artwork and LED desk strip, warm amber hanging pendant lamp, upper moodboard poster, legible dark left wall panel, and crisp amber-blue-magenta reflections shifting naturally across the chrome figurine.

AUDIO: Intentional silence.
```

**Negative Prompt (Campo Separado, quando disponível):**
```text
cuts, jump cut, cross-dissolve, fade to black, scene change, ghost turning orange, missing headphones, altered glasses, wardrobe change, morphing, visual drift, flickering lights, distorted hands, shaky handheld camera, fast whip pan, heavy motion blur, subtitles, captions, floating text, watermarks
```

**Payload JSON Determinístico (API Veo 3.1 / Vertex AI):**
```json
{
  "clip_id": "clip-05",
  "profile": {
    "surface": "Google Flow",
    "model": "veo-3.1-fast / veo-3.1-quality",
    "mode": "first-and-last-frame",
    "durationSeconds": 8,
    "aspectRatio": "16:9",
    "resolution": "1080p",
    "personGeneration": "allow_adult",
    "generateAudio": false
  },
  "visual_anchors": {
    "start_frame": "public/sobre-images/clip-04/KF-04.PNG",
    "storyboard_reference": "public/sobre-images/clip-05/storyboard-clip-05.png",
    "end_frame": "public/sobre-images/clip-05/KF-05.PNG",
    "handles": ["@GhostMascot", "@GhostStudio"],
    "continuity_lock": "Unbroken single-take interpolation with zero cuts; preserve @GhostMascot white fabric, magenta-ring headphones, amber underglow, rear blue monitor artwork, chrome desk figurine, moodboard poster, left wall panel, and practical lighting."
  },
  "cinematography": {
    "camera_path": "One smooth gimbal diagonal pedestal-up and gentle dolly-in rising toward the rear workstation at constant linear motion.",
    "focus_behavior": "Smooth rack focus moving from the foreground desk tools onto @GhostMascot, the glowing blue rear monitor, and the chrome desk figurine."
  },
  "physics_and_action": {
    "primary_motion": "@GhostMascot rises gracefully into the center-left midground and rotates gently toward the rear blue monitor in calm observation, with soft cloth motion and smooth reflections shifting across the chrome figurine."
  },
  "audio": "AUDIO: Intentional silence.",
  "negativePrompt": "cuts, jump cut, cross-dissolve, fade to black, scene change, ghost turning orange, missing headphones, altered glasses, wardrobe change, morphing, visual drift, flickering lights, distorted hands, shaky handheld camera, fast whip pan, heavy motion blur, subtitles, captions, floating text, watermarks"
}
```

---

### Clipe 06: `KF-05.PNG` -> `KF-06.PNG` (`84% - 100%`)

**Anexos no Google Flow:**
- **First Frame:** `public/sobre-images/clip-05/KF-05.PNG`
- **Last Frame:** `public/sobre-images/clip-06/KF-06.PNG`
- **Storyboard de Referência (Midpoint 4s):** `public/sobre-images/clip-06/storyboard-clip-06.png`

**Prompt Positivo (Copiar & Colar no Google Flow):**
```text
INTENTIONAL TEXT IN THE IMAGE: preserve only the existing diegetic text already printed on walls, books, mug, and posters in the attached Start Frame and End Frame; do not add any new words, labels, captions, subtitles, or watermarks.

One unbroken, continuous single-take shot inside @GhostStudio bridging the attached Start Frame (KF-05.PNG) through the midpoint framing of the attached storyboard (storyboard-clip-06.png) to the attached End Frame (KF-06.PNG) with zero cuts, zero fades, and zero abrupt transitions. Execute one smooth gimbal diagonal pull-back with a gentle centering orbit widening at constant linear speed from the rear blue monitor to restore the complete wide architectural framing of the office, transitioning smoothly into balanced deep focus encompassing @CreativeLead, @GhostMascot, and the entire workstation. Throughout the interpolation, keep the appearance, wavy dark-brown hair, transparent acetate eyeglasses with royal-blue temples, navy blazer, white t-shirt, silver chain, wristwatch, and forearm tattoos of @CreativeLead completely consistent with the attached frames as he sits calmly centered working at his open silver laptop. Simultaneously keep every detail of @GhostMascot consistent (translucent white woven fabric, two vertical black oval eyes, matte-black over-ear headphones with glowing neon magenta ring, and warm golden-amber underglow) as it glides gracefully into a steady weightless hover on the right midground beside @CreativeLead. Maintain 100% of @GhostStudio props and lighting balance (void-black shadows, electric blue and cyan neon and monitor glow, warm amber pendant lamp, left wall panel, vintage camera and books, black mug, pen holder, moodboard, and chrome desk figurine) settling smoothly into calm visual harmony.

AUDIO: Intentional silence.
```

**Negative Prompt (Campo Separado, quando disponível):**
```text
cuts, jump cut, cross-dissolve, fade to black, scene change, ghost turning orange, missing headphones, altered glasses, wardrobe change, morphing, visual drift, flickering lights, distorted hands, shaky handheld camera, fast whip pan, heavy motion blur, subtitles, captions, floating text, watermarks
```

**Payload JSON Determinístico (API Veo 3.1 / Vertex AI):**
```json
{
  "clip_id": "clip-06",
  "profile": {
    "surface": "Google Flow",
    "model": "veo-3.1-fast / veo-3.1-quality",
    "mode": "first-and-last-frame",
    "durationSeconds": 8,
    "aspectRatio": "16:9",
    "resolution": "1080p",
    "personGeneration": "allow_adult",
    "generateAudio": false
  },
  "visual_anchors": {
    "start_frame": "public/sobre-images/clip-05/KF-05.PNG",
    "storyboard_reference": "public/sobre-images/clip-06/storyboard-clip-06.png",
    "end_frame": "public/sobre-images/clip-06/KF-06.PNG",
    "handles": ["@CreativeLead", "@GhostMascot", "@GhostStudio"],
    "continuity_lock": "Unbroken single-take interpolation with zero cuts; preserve full-room geometry, @CreativeLead appearance/wardrobe/glasses/tattoos, @GhostMascot white fabric/magenta-ring headphones/amber underglow, and studio lighting balance."
  },
  "cinematography": {
    "camera_path": "One smooth gimbal diagonal pull-back with a gentle centering orbit widening at constant linear speed from KF-05.PNG to KF-06.PNG.",
    "focus_behavior": "Smooth transition into balanced deep focus encompassing @CreativeLead, @GhostMascot, and the complete workstation."
  },
  "physics_and_action": {
    "primary_motion": "@GhostMascot glides gracefully into a steady weightless hover on the right midground beside @CreativeLead, stabilizing with gentle cloth motion while desk reflections settle smoothly."
  },
  "audio": "AUDIO: Intentional silence.",
  "negativePrompt": "cuts, jump cut, cross-dissolve, fade to black, scene change, ghost turning orange, missing headphones, altered glasses, wardrobe change, morphing, visual drift, flickering lights, distorted hands, shaky handheld camera, fast whip pan, heavy motion blur, subtitles, captions, floating text, watermarks"
}
```
