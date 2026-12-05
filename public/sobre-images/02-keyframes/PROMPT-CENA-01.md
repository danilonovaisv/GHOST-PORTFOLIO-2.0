# Cena 01 — Primeiro contato / Presença (00–05s)

**Frames:** `KF-00.png` (first) → `KF-01.png` (last)
**Modo Google Flow:** Ingredients to Video (+ first/last frame)
**Ingredientes:** `@person_generation` (Danilo), `@GhostMascot` (Ghost), `cenario.png` (estúdio)
**Duração alvo:** 5s → Flow só gera 4s ou 8s. Ver variantes no fim.

---

## Prompt (Google Flow ready)

```
CINEMATOGRAPHY & CAMERA:
Single continuous 5-second take, zero cuts. Fixed 35mm full-frame cinematic lens, eye-level
perspective, robotically stabilized. [0.0–1.5s] near-locked hold with only natural lens breathing.
[1.5–3.5s] slow, mechanically stabilized frontal dolly-in, constant velocity, roughly 10–15%
framing tighten. [3.5–5.0s] dolly maintains forward momentum while drifting into a gentle
leftward arc. Focal length locked, no digital zoom, no camera shake, no handheld movement,
no micro-jitter.

SUBJECT ACTION & PACING:
@person_generation (Danilo) is already seated behind his open silver MacBook from frame one,
facing the camera with a subtle, natural, confident smile, calm blinks, steady breathing.
He wears a navy blazer, white t-shirt and clear-frame eyeglasses. From 3.5s he smoothly
lowers his gaze toward the MacBook screen and his smile gradually softens to a neutral,
relaxed expression by 5.0s. @GhostMascot floats continuously at the left of frame on a gentle
curved trajectory; from 3.5s it begins drifting slightly right and down, toward Danilo's
shoulder and the laptop. No other body movement.

ENVIRONMENT & LIGHTING CONTINUITY:
The dark editorial studio from @cenario stays completely unchanged: palm plant on the left, wall text
"DESIGN, NÃO É SÓ ESTÉTICA" with the list ESTRATÉGIA / IDEIAS / PESSOAS / TECNOLOGIA /
RESULTADOS, blue neon wall accents, amber pendant lamp, chrome bear figurine, glossy black
desk with camera, stacked books "BRAND" and "CREATIVE DIRECTION", black mug "IDEAS PEOPLE
IMPACT", phone and steel pen holder. The MacBook screen remains the dominant cool facial key
light. Deep navy shadows, restrained blue neon accents, subtle amber practicals, realistic
glossy desk reflections. Palette holds: deep navy shadows, electric blue neon, magenta ring
on the ghost's headphones, warm amber underside glow. All printed text on books, mug and wall
stays legible, undistorted and in place.

STYLE & PHOTOREALISM:
Photorealistic 8K cinematic grade, 35mm T1.5 look, natural depth of field with subject
separation, controlled parallax, subtle vignette, fine organic film grain, natural motion
blur on the ghost's fabric, cinematic 24fps motion cadence, zero AI morphing artifacts,
zero identity drift.

SOUNDSTAGE & AUDIO:
[quiet room tone, faint electronic hum, soft natural breathing, subtle fabric movement]
No dialogue, no music.

END STATE:
Camera still moving forward and beginning the leftward arc. Ghost mid-drift toward the
laptop. Danilo looking down at the screen, smile softened.

NEGATIVE PROMPT:
cuts, jump cuts, fades, transitions, morphing, color shift, altered accessories, distorted
text, extra limbs, blurry, exposure flicker, camera shake, handheld, unstable, warping,
zooming, reframing, jitter, subtitles, text overlays
```

---

## Locks de continuidade (derivados dos frames — confira)

- **@person_generation (Danilo):** cabelo castanho ondulado, barba rala, óculos de aro
  transparente, blazer navy, camiseta branca, corrente fina, relógio no pulso esquerdo,
  tatuagem no antebraço esquerdo.
- **@GhostMascot:** tecido branco translúcido, olhos ovoides pretos, headphones pretos com
  anel neon magenta, brilho âmbar na base.
- **@cenario:** estúdio escuro editorial; palmeira à esquerda; parede "DESIGN, NÃO É SÓ
  ESTÉTICA" + lista; pôster "GOOD IDEAS BETTER RESULTS"; monitor com assinatura neon azul;
  pendente âmbar; urso cromado; mesa preta com câmera, livros "BRAND" / "CREATIVE
  DIRECTION", caneca "IDEAS PEOPLE IMPACT", celular, porta-lápis.
- **Paleta:** navy profundo, neon azul, magenta, âmbar.

## Variantes de duração

**Se Flow pedir 4s** — comprimir:

```
[0.0–1.2s] hold. [1.2–2.8s] dolly-in frontal. [2.8–4.0s] arc left começa, olhar
desce para a tela, sorriso suaviza.
```

**Se Flow pedir 8s** — estender:

```
[0.0–2.5s] hold com respiração leve. [2.5–5.5s] dolly-in lento. [5.5–8.0s]
curva left, Ghost aproxima do ombro/MBP, olhar desce, sorriso esfria.
```

## Riscos

1. **5s não existe no Veo 3.1 / Flow** — só 4s ou 8s. Usar variante acima.
2. **`cenario.png`** — só funcione se o ingrediente estiver realmente enviado no Flow;
   senão, apagar a tag (os frames já carregam o ambiente).
3. **Curva left + dolly no último beat** — manter sutil; curva forte = drift de parallax
   no set.
4. **Ghost = tecido translúcido** — maior risco de drift de identidade. Garantir
   `@GhostMascot` enviado como ingrediente; se falhar, rodar só com first/last frame.
5. **KF-01 já mostra Danilo olhando para baixo** — bate com "olhar desce na tela".
   Sem conflito entre texto e frames.
