# Google Flow — Prompts Single-Take (`/sobre` · `clip-01` a `clip-06`)

> **Configuração Global no Google Flow:**
> - **Modo:** *Frames to Video* (Start Frame + End Frame)
> - **Duração:** `5s` por clipe (`30s` total) · **Proporção:** `16:9` · **Áudio:** Desativado (silencioso) · **Seed sugerido:** `404813`
> - **Negative Prompt Global (copiar em todos os 6 clipes):**

```text
cuts, jump cut, fade to black, scene change, ghost turning orange, missing headphones, morphing face, shaky handheld camera, fast whip pan, flickering lights, distorted hands, extra text overlays, watermarks, heavy motion blur
```

---

## Clip 01 (`0% – 16%`)
- **Start Frame:** `public/sobre-images/clip-01/KF-00.PNG`
- **End Frame:** `public/sobre-images/clip-01/KF-01.PNG`

**Prompt Único (Pronto para Colar no Google Flow):**
```text
Silent 16:9 cinematic medium shot inside a dark studio office with a glossy black reflective desk. Danilo (navy blazer, white t-shirt, eyeglasses) works calmly on an open silver MacBook at center. On the left, the translucent white woven-fabric Ghost with two vertical black oval eyes, black over-ear headphones with a glowing neon magenta (#f501d3) earcup ring, and warm golden-amber underglow hovers calmly. Preserve the void-black (#040013), electric blue (#0048ff), cyan (#4fe6ff), and warm amber lighting, left wall panel, vintage camera on stacked books, black mug, pen holder, pendant lamp, blue rear monitor, and chrome Bearbrick. Ultra-smooth, constant-speed gimbal slow axial dolly-in with a subtle 5-degree shift from KF-00 to KF-01. Danilo breathes naturally with micro typing motion and slight head turn toward the MacBook; the white fabric Ghost gently bobs in place with soft cloth ripples and steady magenta ring and amber underglow reflections on the desk. Zero cuts, silent video, no added text.
```

**Separado — `main_prompt`:**
```text
Silent 16:9 cinematic medium shot inside a dark studio office with a glossy black reflective desk. Danilo (navy blazer, white t-shirt, eyeglasses) works calmly on an open silver MacBook at center. On the left, the translucent white woven-fabric Ghost with two vertical black oval eyes, black over-ear headphones with a glowing neon magenta (#f501d3) earcup ring, and warm golden-amber underglow hovers calmly. Preserve the void-black (#040013), electric blue (#0048ff), cyan (#4fe6ff), and warm amber lighting, left wall panel, vintage camera on stacked books, black mug, pen holder, pendant lamp, blue rear monitor, and chrome Bearbrick. Silent video, no added text.
```

**Separado — `camera_movement_prompt`:**
```text
Ultra-smooth, constant-speed gimbal slow axial dolly-in with a subtle 5-degree shift from KF-00 to KF-01. Danilo breathes naturally with micro typing motion and slight head turn toward the MacBook; the white fabric Ghost gently bobs in place with soft cloth ripples and steady magenta ring and amber underglow reflections on the desk. Zero cuts, no audio.
```

---

## Clip 02 (`16% – 33%`)
- **Start Frame:** `public/sobre-images/clip-01/KF-01.PNG`
- **End Frame:** `public/sobre-images/clip-02/KF-02.PNG`

**Prompt Único (Pronto para Colar no Google Flow):**
```text
Silent 16:9 cinematic medium shot continuing seamlessly in the same dark creative office. Danilo remains focused on his open silver MacBook on the right-center while the white woven-fabric Ghost—keeping its black oval eyes, black headphones with glowing magenta (#f501d3) ring, and warm amber hem underglow—leans closer beside his shoulder to peek at the laptop screen. The dark left wall panel remains crisp and unobstructed behind the Ghost under void-black (#040013), electric blue (#0048ff), cyan (#4fe6ff), and amber lighting. Continuous motorized slider dolly-in with gentle rightward framing shift from KF-01 to KF-02 and subtle rack focus toward the Ghost and MacBook. The white fabric Ghost glides smoothly rightward from the left midground toward Danilo's shoulder, tilting 25 degrees forward to inspect the screen without blocking the left wall panel. Constant linear speed, zero cuts, silent video, no added text.
```

**Separado — `main_prompt`:**
```text
Silent 16:9 cinematic medium shot continuing seamlessly in the same dark creative office. Danilo remains focused on his open silver MacBook on the right-center while the white woven-fabric Ghost—keeping its black oval eyes, black headphones with glowing magenta (#f501d3) ring, and warm amber hem underglow—leans closer beside his shoulder to peek at the laptop screen. The dark left wall panel remains crisp and unobstructed behind the Ghost under void-black (#040013), electric blue (#0048ff), cyan (#4fe6ff), and amber lighting. Silent video, no added text.
```

**Separado — `camera_movement_prompt`:**
```text
Continuous motorized slider dolly-in with gentle rightward framing shift from KF-01 to KF-02 and subtle rack focus toward the Ghost and MacBook. The white fabric Ghost glides smoothly rightward from the left midground toward Danilo's shoulder, tilting 25 degrees forward to inspect the screen without blocking the left wall panel. Constant linear speed, zero cuts, no audio.
```

---

## Clip 03 (`33% – 50%`)
- **Start Frame:** `public/sobre-images/clip-02/KF-02.PNG`
- **End Frame:** `public/sobre-images/clip-03/KF-03.PNG`

**Prompt Único (Pronto para Colar no Google Flow):**
```text
Silent 16:9 cinematic close-up inside the same dark office, shallow depth of field. Crisp focus lands on the vintage black analog camera resting on stacked hardcover books on the left glossy black desk, with the translucent white woven-fabric Ghost—retaining black oval eyes, black headphones with glowing magenta (#f501d3) ring, and warm amber underglow—hovering low right behind the camera. Danilo at his MacBook, the left wall panel, and right desk props soften into rich void-black (#040013), electric blue (#0048ff), cyan (#4fe6ff), and amber bokeh. Seamless single-take gimbal tilt-down and smooth dolly-in from KF-02 to KF-03, descending to desk level with progressive rack focus onto the vintage camera lens and book spines. In sync, the white fabric Ghost floats smoothly downward behind the vintage camera, tilting subtly to inspect the lens while casting warm amber glow onto the camera top. Steady linear velocity, zero cuts, silent video, no added text.
```

**Separado — `main_prompt`:**
```text
Silent 16:9 cinematic close-up inside the same dark office, shallow depth of field. Crisp focus lands on the vintage black analog camera resting on stacked hardcover books on the left glossy black desk, with the translucent white woven-fabric Ghost—retaining black oval eyes, black headphones with glowing magenta (#f501d3) ring, and warm amber underglow—hovering low right behind the camera. Danilo at his MacBook, the left wall panel, and right desk props soften into rich void-black (#040013), electric blue (#0048ff), cyan (#4fe6ff), and amber bokeh. Silent video, no added text.
```

**Separado — `camera_movement_prompt`:**
```text
Seamless single-take gimbal tilt-down and smooth dolly-in from KF-02 to KF-03, descending to desk level with progressive rack focus onto the vintage camera lens and book spines. In sync, the white fabric Ghost floats smoothly downward behind the vintage camera, tilting subtly to inspect the lens while casting warm amber glow onto the camera top. Steady linear velocity, zero cuts, no audio.
```

---

## Clip 04 (`50% – 67%`)
- **Start Frame:** `public/sobre-images/clip-03/KF-03.PNG`
- **End Frame:** `public/sobre-images/clip-04/KF-04.PNG`

**Prompt Único (Pronto para Colar no Google Flow):**
```text
Silent 16:9 low-angle tabletop close-up inside the same dark office, shallow depth of field. Sharp focus settles on the matte-black mug, flat smartphone, and brushed metal pen holder on the right glossy black desk, bathed in warm amber pendant light and electric blue (#0048ff) / cyan (#4fe6ff) reflections over void-black (#040013) shadows. Behind the pen holder on the upper right, the white woven-fabric Ghost hovers with black oval eyes, black headphones with glowing magenta (#f501d3) ring, and warm amber underglow, while Danilo and his MacBook sit softly blurred on the left. Continuous motorized slider truck-right tracking shot skimming smoothly across the glossy black desk from KF-03 to KF-04, gliding past the silver MacBook to lock focus on the black mug and pen holder. Simultaneously, the white fabric Ghost glides fluidly behind Danilo and the laptop from left to right, arriving to hover calmly behind the pen holder. Constant linear speed, zero cuts, silent video, no added text.
```

**Separado — `main_prompt`:**
```text
Silent 16:9 low-angle tabletop close-up inside the same dark office, shallow depth of field. Sharp focus settles on the matte-black mug, flat smartphone, and brushed metal pen holder on the right glossy black desk, bathed in warm amber pendant light and electric blue (#0048ff) / cyan (#4fe6ff) reflections over void-black (#040013) shadows. Behind the pen holder on the upper right, the white woven-fabric Ghost hovers with black oval eyes, black headphones with glowing magenta (#f501d3) ring, and warm amber underglow, while Danilo and his MacBook sit softly blurred on the left. Silent video, no added text.
```

**Separado — `camera_movement_prompt`:**
```text
Continuous motorized slider truck-right tracking shot skimming smoothly across the glossy black desk from KF-03 to KF-04, gliding past the silver MacBook to lock focus on the black mug and pen holder. Simultaneously, the white fabric Ghost glides fluidly behind Danilo and the laptop from left to right, arriving to hover calmly behind the pen holder. Constant linear speed, zero cuts, no audio.
```

---

## Clip 05 (`67% – 84%`)
- **Start Frame:** `public/sobre-images/clip-04/KF-04.PNG`
- **End Frame:** `public/sobre-images/clip-05/KF-05.PNG`

**Prompt Único (Pronto para Colar no Google Flow):**
```text
Silent 16:9 cinematic medium shot of the rear workstation inside the same dark office. The translucent white woven-fabric Ghost—with black oval eyes, black headphones with glowing magenta (#f501d3) ring, and warm golden-amber underglow—floats sharply in center-left midground facing right toward the glowing electric-blue (#0048ff) and cyan (#4fe6ff) rear widescreen monitor. The chrome Bearbrick reflects amber and blue LEDs below, the warm pendant lamp and moodboard sit above, and the left dark wall panel remains legible in soft void-black (#040013) depth. Smooth continuous gimbal pedestal-up and gentle diagonal dolly-in from KF-04 to KF-05, rising past the foreground desk tools with progressive rack focus onto the Ghost, blue widescreen monitor, and chrome Bearbrick. The white fabric Ghost rises gracefully and turns gently toward the rear monitor as a silent curator. Constant linear motion, zero cuts, silent video, no added text.
```

**Separado — `main_prompt`:**
```text
Silent 16:9 cinematic medium shot of the rear workstation inside the same dark office. The translucent white woven-fabric Ghost—with black oval eyes, black headphones with glowing magenta (#f501d3) ring, and warm golden-amber underglow—floats sharply in center-left midground facing right toward the glowing electric-blue (#0048ff) and cyan (#4fe6ff) rear widescreen monitor. The chrome Bearbrick reflects amber and blue LEDs below, the warm pendant lamp and moodboard sit above, and the left dark wall panel remains legible in soft void-black (#040013) depth. Silent video, no added text.
```

**Separado — `camera_movement_prompt`:**
```text
Smooth continuous gimbal pedestal-up and gentle diagonal dolly-in from KF-04 to KF-05, rising past the foreground desk tools with progressive rack focus onto the Ghost, blue widescreen monitor, and chrome Bearbrick. The white fabric Ghost rises gracefully and turns gently toward the rear monitor as a silent curator. Constant linear motion, zero cuts, no audio.
```

---

## Clip 06 (`84% – 100%`)
- **Start Frame:** `public/sobre-images/clip-05/KF-05.PNG`
- **End Frame:** `public/sobre-images/clip-06/KF-06.PNG`

**Prompt Único (Pronto para Colar no Google Flow):**
```text
Silent 16:9 wide architectural establishing shot restoring the full dark creative office. Danilo (navy blazer, white t-shirt, eyeglasses) sits centered behind the glossy black desk working calmly at his open silver MacBook. Floating serenely on the right midground in front of the blue rear monitor and chrome Bearbrick, the white woven-fabric Ghost retains its black oval eyes, black headphones with glowing magenta (#f501d3) ring, and warm amber underglow. All fixed studio props—left wall panel, palm, blue neon, vintage camera on books, black mug, pen holder, moodboard, and amber pendant lamp—align under void-black (#040013), electric blue (#0048ff), and cyan (#4fe6ff) lighting. Continuous smooth gimbal diagonal pull-back and gentle centering orbit from KF-05 to KF-06, widening smoothly from the rear monitor to reveal the entire office workstation and Danilo at center. In parallel, the white fabric Ghost glides slightly back and settles in calm weightless hover on the right side beside Danilo, closing the single-take sequence seamlessly. Zero cuts, silent video, no added text.
```

**Separado — `main_prompt`:**
```text
Silent 16:9 wide architectural establishing shot restoring the full dark creative office. Danilo (navy blazer, white t-shirt, eyeglasses) sits centered behind the glossy black desk working calmly at his open silver MacBook. Floating serenely on the right midground in front of the blue rear monitor and chrome Bearbrick, the white woven-fabric Ghost retains its black oval eyes, black headphones with glowing magenta (#f501d3) ring, and warm amber underglow. All fixed studio props—left wall panel, palm, blue neon, vintage camera on books, black mug, pen holder, moodboard, and amber pendant lamp—align under void-black (#040013), electric blue (#0048ff), and cyan (#4fe6ff) lighting. Silent video, no added text.
```

**Separado — `camera_movement_prompt`:**
```text
Continuous smooth gimbal diagonal pull-back and gentle centering orbit from KF-05 to KF-06, widening smoothly from the rear monitor to reveal the entire office workstation and Danilo at center. In parallel, the white fabric Ghost glides slightly back and settles in calm weightless hover on the right side beside Danilo, closing the single-take sequence seamlessly. Zero cuts, no audio.
```
