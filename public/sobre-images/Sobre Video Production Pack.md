# Pacote de Produção Single-Take — `/sobre` (Prompts Calibrados com `KF-02.PNG` + Ghost + Pipeline FFmpeg)

> **Base Editorial:** [sobre_scrollytelling_blueprint.md](file:///Users/danilonovais/.gemini/antigravity/brain/c4041f34-c6d4-44b8-9f39-2368a631a92c/sobre_scrollytelling_blueprint.md)  
> **Pasta do Projeto:** [`public/sobre-images/`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/public/sobre-images)  
> **Assets de Referência Reais Confirmados:**  
> - Master Base Frame (`KF-00`): [`public/sobre-images/clip-01/KF-02.PNG`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/public/sobre-images/clip-01/KF-02.PNG)  
> - Character Sheet do Ghost: [`public/sobre-images/REFS/ghost.png`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/public/sobre-images/REFS/ghost.png)  
> **Escopo:** Prompts prontos para produção CGI/Vídeo e pipeline FFmpeg (nenhum arquivo de código-fonte foi alterado).

---

### 1. Mapa de Pastas & Fluxo *First-to-Last Frame Chaining*

Cada pasta dentro de `public/sobre-images/` guarda o **Start Frame**, o **End Frame** e o **Clipe MP4 de 5s** correspondente:

```text
public/sobre-images/
├── REFS/
│   └── ghost.png               # Referência canônica do Ghost (tecido branco, fone magenta #f501d3, brilho âmbar inferior)
├── clip-01/                    # Momento 01 (0%–16%): KF-00 (KF-02.PNG) → KF-01 + clip-01.mp4
├── clip-02/                    # Momento 02 (16%–33%): KF-01 → KF-02 + clip-02.mp4
├── clip-03/                    # Momento 03 (33%–50%): KF-02 → KF-03 + clip-03.mp4
├── clip-04/                    # Momento 04 (50%–67%): KF-03 → KF-04 + clip-04.mp4
├── clip-05/                    # Momento 05 (67%–84%): KF-04 → KF-05 + clip-05.mp4
└── clip-06/                    # Momento 06 (84%–100%): KF-05 → KF-06 + clip-06.mp4
```

#### Bíblia Visual Fixa (Manter em Todos os 6 Keyframes e 6 Clipes)
- **Cenário Real (`KF-02.PNG`):** Escritório escuro com mesa preta altamente reflexiva, Danilo Novais de blazer azul-marinho + camiseta branca + óculos diante de um MacBook prata aberto, parede esquerda com neon azul geométrico + palmeira + painel `DESIGN, NÃO É SÓ ESTÉTICA.` (`ESTRATÉGIA / IDEIAS / PESSOAS / TECNOLOGIA / RESULTADOS`), câmera analógica vintage sobre livros `BRAND` e `CREATIVE DIRECTION` (esq.), caneca `IDEAS PEOPLE IMPACT` + porta-canetas preto (dir.), mural `GOOD IDEAS BETTER RESULTS` + luminária pendente âmbar + monitor widescreen azul + Bearbrick cromado (fundo dir.).
- **Personagem Ghost (`REFS/ghost.png`):** Pequeno fantasma de **tecido branco texturizado translúcido** com dobras naturais, **dois olhos ovais pretos verticais**, **fones de ouvido over-ear pretos com anel neon magenta brilhante (`#f501d3`)** na lateral externa e **luz âmbar dourada quente emanando por baixo da barra ondulada do tecido**. Nunca alterar sua cor para laranja translúcido nem remover os headphones.

---

### 2. Prompts dos Keyframes Âncora (`KF-01` a `KF-06`) — Com o Ghost em Cena

> **Como gerar:** Anexe **sempre 2 referências** no seu gerador de imagem (Nano Banana Pro / Flux / Midjourney / ComfyUI):
> 1. `public/sobre-images/clip-01/KF-02.PNG` (referência do escritório, Danilo e props)
> 2. `public/sobre-images/REFS/ghost.png` (referência exata do personagem Ghost)

#### `KF-01` — Fim do Momento 01 (`clip-01` · `16%`)
- **Ghost em cena:** Mesmo lado esquerdo, ~6% mais próximo da câmera, pairando serenamente enquanto observa Danilo.
- **Prompt (EN):**
```text
Exact seamless continuation of the reference office scene (KF-02.PNG), camera moved 8% closer in a subtle axial dolly-in (35mm cinema lens, T2.0). The same man (navy blazer, white t-shirt, eyeglasses) sits calmly at the center behind the glossy black reflective desk, deeply focused on his open silver Apple MacBook, cool blue screen light reflecting in his glasses. On the left midground, the exact same cute white woven-fabric Ghost character (REFS/ghost.png) wearing black over-ear headphones with a glowing neon magenta ring (#f501d3) and warm golden-amber underglow floats gently at shoulder height, slightly tilted toward the man in quiet companionship. Keep every real studio prop identical: vintage black analog camera atop "BRAND" and "CREATIVE DIRECTION" books on the left desk, "IDEAS PEOPLE IMPACT" black mug and pen holder on the right desk, "DESIGN, NÃO É SÓ ESTÉTICA." wall panel on the left, "GOOD IDEAS BETTER RESULTS" moodboard wall, warm pendant lamp, chrome Bearbrick and blue widescreen monitor in the right background. Deep void-black shadows (#040013), electric blue (#0048ff) and cyan (#4fe6ff) practical lights, photorealistic, 16:9.
```

#### `KF-02` — Fim do Momento 02 (`clip-02` · `33%`)
- **Ghost em cena:** Deslizou suavemente para o centro-esquerda e inclina-se por cima do ombro do MacBook espiando a tela junto com Danilo, sem cobrir a tipografia da parede `DESIGN, NÃO É SÓ ESTÉTICA.`.
- **Prompt (EN):**
```text
Inside the exact same dark creative director's office from the reference image, camera orbited 32 degrees smoothly to the left (35mm lens, T1.8), framing the dark left architectural wall panel clearly on the left half with its blue-cyan typography "DESIGN, NÃO É SÓ ESTÉTICA." and vertical list "ESTRATÉGIA, IDEIAS, PESSOAS, TECNOLOGIA, RESULTADOS". The same man in navy blazer and eyeglasses sits on the center-right focused on his open silver MacBook. The exact same white woven-fabric Ghost character (REFS/ghost.png) with black oval eyes, black headphones with glowing magenta ring (#f501d3), and warm amber underglow has floated gracefully closer toward the center-left, hovering gently just above and beside the MacBook's side edge, leaning slightly to peek curiously at the glowing laptop screen alongside the man without blocking the wall text. Clean dark recessed negative space on the far right third for UI typography. Deep navy/void-black shadows (#040013), electric blue (#0048ff) and warm amber contrast, photorealistic cinematography, 16:9.
```

#### `KF-03` — Fim do Momento 03 (`clip-03` · `50%`)
- **Ghost em cena:** Desceu flutuando até o primeiro plano esquerdo da mesa, pairando logo atrás e acima da câmera analógica vintage e dos livros `BRAND` e `CREATIVE DIRECTION`, inclinado observando a lente.
- **Prompt (EN):**
```text
Inside the exact same dark office from the reference image, low-angle macro-medium close-up (50mm cinema lens, T1.5, shallow depth of field) tilted down onto the left foreground of the glossy black reflective desk. Razor-sharp focus on the vintage black analog camera resting atop the two stacked hardcover books with spines reading "BRAND" and "CREATIVE DIRECTION", casting crisp reflections on the dark tabletop. Just behind and slightly above the vintage camera, the exact same white woven-fabric Ghost character (REFS/ghost.png) with black oval eyes, glowing magenta headphone ring (#f501d3), and warm amber underglow floats low near desk level, tilting its head curiously toward the vintage camera lens as its warm underglow kisses the top of the camera and book spines. In the soft out-of-focus background, the man's navy blazer and the blue neon studio lights dissolve into rich void-black (#040013) and electric-blue (#0048ff) bokeh, leaving clean dark negative space across the upper-right quadrant. Photorealistic, 16:9.
```

#### `KF-04` — Fim do Momento 04 (`clip-04` · `67%`)
- **Ghost em cena:** Acompanhou o *truck right* pela mesa espelhada e agora paira logo acima/atrás da caneca `IDEAS PEOPLE IMPACT` e do porta-canetas preto, iluminando o primeiro plano direito com seu halo âmbar + magenta.
- **Prompt (EN):**
```text
Inside the exact same dark creative studio from the reference image, low tabletop perspective shifted smoothly to the right foreground of the glossy black reflective desk (50mm lens, T1.8). Razor-sharp focus on the matte-black ceramic mug reading "IDEAS / PEOPLE / IMPACT", the flat dark smartphone/notebook, and the black cylindrical pen holder filled with pens and markers on the lower-right side of the frame, bathed in warm amber reflections from the hanging pendant lamp and cool electric-blue highlights (#0048ff). Hovering smoothly just behind and slightly above the pen holder and mug, the exact same white woven-fabric Ghost character (REFS/ghost.png) with black oval eyes, glowing neon magenta headphone ring (#f501d3), and warm golden-amber underglow leans gently over the drawing tools as an invisible creative companion. The open silver MacBook edge and the man's hands recede softly into dark bokeh across the left third, creating clean dark negative space (#040013) on the left side. Photorealistic cinema still, 16:9.
```

#### `KF-05` — Fim do Momento 05 (`clip-05` · `84%`)
- **Ghost em cena:** Subiu flutuando em diagonal até o fundo direito, pairando entre a luminária pendente e o monitor widescreen traseiro de arte azul-ciano, olhando para o mural `GOOD IDEAS BETTER RESULTS` enquanto o Bearbrick cromado abaixo reflete seu anel magenta.
- **Prompt (EN):**
```text
Inside the exact same dark creative director's office from the reference image, crisp medium shot angled slightly upward toward the right rear workstation and moodboard wall (50mm lens, T2.0). Sharp focus on the upper-right reference moodboard wall featuring the white-and-blue poster "GOOD IDEAS BETTER RESULTS", the black hanging pendant lamp casting warm amber light, the rear widescreen monitor displaying its dark abstract electric-blue (#0048ff) and cyan (#4fe6ff) light-trail artwork, and the chrome metallic Bearbrick figurine on the rear desk catching blue LED and magenta reflections. Floating gracefully in the upper-right midground between the pendant lamp and the glowing rear monitor, the exact same white woven-fabric Ghost character (REFS/ghost.png) with black oval eyes, glowing magenta headphone ring (#f501d3), and warm amber underglow hovers quietly while facing the moodboard and monitor as a silent curator orchestrating the studio's visual system. The left half of the frame holds the man's soft out-of-focus silhouette against deep void-black (#040013) negative space. Photorealistic, 16:9.
```

#### `KF-06` — Fim do Momento 06 (`clip-06` · `100%`)
- **Ghost em cena:** Retornou em um arco aéreo suave do fundo direito até flutuar novamente ao lado esquerdo de Danilo — ligeiramente mais integrado e sereno junto a ele, fechando o ciclo do plano-sequência completo.
- **Prompt (EN):**
```text
Wide architectural establishing shot inside the exact same dark minimalist creative director's office from the reference image (KF-02.PNG), camera pulled back slightly wider and centered (30mm–35mm cinema lens, T2.4) revealing the complete studio ecosystem in calm mastery. The same man in navy blazer, white t-shirt, and eyeglasses sits centered behind the glossy black desk working calmly on his open silver Apple MacBook. Floating serenely beside him on the left-center midground—having returned in a gentle arc from the rear studio—the exact same white woven-fabric Ghost character (REFS/ghost.png) with black oval eyes, glowing neon magenta headphone ring (#f501d3), and warm golden-amber underglow hovers in quiet harmony beside the man. All studio elements coexist in crisp atmospheric unity: left neon light, tropical palm, "DESIGN, NÃO É SÓ ESTÉTICA." wall panel, vintage camera + "BRAND / CREATIVE DIRECTION" books on left desk, "IDEAS PEOPLE IMPACT" mug + pen holder on right desk, "GOOD IDEAS BETTER RESULTS" wall, warm pendant lamp, chrome Bearbrick, and blue widescreen rear monitor. Deep void-black (#040013) shadows, electric blue (#0048ff) and cyan (#4fe6ff) studio glow, clean dark reflection along the lower-left desk foreground for closing typography. Photorealistic, 16:9.
```

---

### 3. Prompts de Movimento de Câmera & Ação do Ghost (`Clip 01` a `Clip 06`)

> **Configuração Recomendada (Kling 2.1 Pro / Runway Gen-4 / Veo 3 — Start + End Frame):**
> - **Duração:** `5s` por clipe (`30s` master) · **Aspect Ratio:** `16:9` · **Velocidade de Câmera:** linear constante (ideal para *scroll scrub*).
> - **Negative Prompt Global:**
>   `cuts, jump cut, fade to black, scene change, ghost turning orange, missing headphones, morphing face, shaky handheld camera, fast whip pan, flickering lights, distorted hands, extra text overlays, watermarks, heavy motion blur`

| Pasta / Clipe | Start → End | Prompt de Movimento + Ação do Ghost (EN — Copiar & Colar) |
| :---: | :---: | :--- |
| **`clip-01`** | `KF-00 (KF-02.PNG)` → `KF-01` | `Ultra-smooth, constant-speed slow axial dolly-in inside the dark creative studio. The man remains calmly focused on his open silver MacBook with subtle natural breathing and gentle typing micro-movements. On the left, the white woven-fabric Ghost wearing black headphones with a glowing magenta ring floats with soft, weightless idle breathing, its fabric hem rippling subtly and warm amber underglow reflecting on the glossy black desk below. Locked gimbal glide, zero cuts, crisp details.` |
| **`clip-02`** | `KF-01` → `KF-02` | `Continuous seamless single-take motion with zero cuts: smooth horizontal arc orbiting 32 degrees to the left toward the dark wall panel reading "DESIGN, NÃO É SÓ ESTÉTICA." while executing a gentle rack focus. Simultaneously, the white fabric Ghost with glowing magenta headphones glides smoothly through the air from the left toward the side of the open MacBook, leaning forward slightly to peek curiously at the screen alongside the man without blocking the wall typography. Constant linear camera speed.` |
| **`clip-03`** | `KF-02` → `KF-03` | `Continuous seamless single-take camera glide: smooth slow tilt-down combined with gentle dolly-in from the left wall down to the glossy black desk foreground, settling into shallow-depth close-up focus on the vintage black analog camera resting on the "BRAND" and "CREATIVE DIRECTION" books. In sync with the camera, the white fabric Ghost with magenta headphones floats gently downward to desk height just behind the vintage camera, tilting its head to inspect the lens while its warm amber underglow illuminates the camera and book spines. Steady linear speed, zero cuts.` |
| **`clip-04`** | `KF-03` → `KF-04` | `Continuous seamless low-angle tabletop tracking shot (truck right) gliding smoothly from left to right across the glossy black reflective desk. Camera passes cleanly in front of the open silver MacBook and the man's working hands, arriving in crisp focus on the black "IDEAS PEOPLE IMPACT" mug, smartphone, and black pen holder on the right. In continuous parallel flight, the white fabric Ghost with glowing magenta headphones glides smoothly behind the laptop from left to right, arriving to hover gently above the pen holder and mug. Motorized slider smoothness, zero jitter.` |
| **`clip-05`** | `KF-04` → `KF-05` | `Continuous seamless single-take motion: smooth slow pedestal-up and gentle push-in rising from the right desk foreground up toward the "GOOD IDEAS BETTER RESULTS" moodboard wall, warm hanging pendant lamp, chrome Bearbrick, and glowing blue rear widescreen monitor, with progressive rack focus. Simultaneously, the white fabric Ghost with magenta headphones rises gracefully in a diagonal floating arc into the right background, hovering between the pendant lamp and the blue rear monitor as it turns slightly to observe and curate the moodboard wall. Constant linear speed, zero cuts.` |
| **`clip-06`** | `KF-05` → `KF-06` | `Continuous seamless diagonal pull-back combined with a gentle orbit back to center, smoothly expanding from the rear monitor and moodboard wall to reveal the entire dark minimalist studio workstation in balanced wide framing. Simultaneously, the white fabric Ghost with glowing magenta headphones floats in a graceful wide arc from the rear workstation back to hover serenely beside the man at the center-left, both settled in calm creative harmony as the blue and amber reflections stabilize on the glossy desk. Steady cinematic gimbal pull-back, zero cuts.` |

---

### 4. Pipeline Técnico FFmpeg (Apontando para `public/sobre-images/clip-01..06`)

Quando os 6 clipes (`clip-01.mp4` a `clip-06.mp4`) estiverem salvos dentro das respectivas pastas em `public/sobre-images/`, execute este pipeline na raiz do repositório:

#### Passo 1 — Unir os 6 Clipes em Master Zero-Cut (Descartando 1 Frame Duplicado por Emenda)
```bash
ffmpeg \
  -i public/sobre-images/clip-01/clip-01.mp4 \
  -i public/sobre-images/clip-02/clip-02.mp4 \
  -i public/sobre-images/clip-03/clip-03.mp4 \
  -i public/sobre-images/clip-04/clip-04.mp4 \
  -i public/sobre-images/clip-05/clip-05.mp4 \
  -i public/sobre-images/clip-06/clip-06.mp4 \
  -filter_complex "\
    [0:v]fps=24,scale=1920:1080:flags=lanczos,setsar=1[v0]; \
    [1:v]fps=24,scale=1920:1080:flags=lanczos,setsar=1,trim=start_frame=1,setpts=PTS-STARTPTS[v1]; \
    [2:v]fps=24,scale=1920:1080:flags=lanczos,setsar=1,trim=start_frame=1,setpts=PTS-STARTPTS[v2]; \
    [3:v]fps=24,scale=1920:1080:flags=lanczos,setsar=1,trim=start_frame=1,setpts=PTS-STARTPTS[v3]; \
    [4:v]fps=24,scale=1920:1080:flags=lanczos,setsar=1,trim=start_frame=1,setpts=PTS-STARTPTS[v4]; \
    [5:v]fps=24,scale=1920:1080:flags=lanczos,setsar=1,trim=start_frame=1,setpts=PTS-STARTPTS[v5]; \
    [v0][v1][v2][v3][v4][v5]concat=n=6:v=1:a=0[vout]" \
  -map "[vout]" -c:v libx264 -crf 16 -preset slow -pix_fmt yuv420p -movflags +faststart \
  public/sobre-images/sobre-single-take-master.mp4
```

#### Passo 2 — Extrair Sequência de Frames WebP (Desktop + Mobile + Reduced Motion)
```bash
mkdir -p public/sobre-images/frames/desktop public/sobre-images/frames/mobile public/sobre-images/frames/stills

# Desktop (1600x900 · 180 frames = 30 por momento · ~8.5–10.5 MB total em stream progressivo)
ffmpeg -i public/sobre-images/sobre-single-take-master.mp4 \
  -vf "fps=6,scale=1600:900:flags=lanczos" \
  -c:v libwebp -q:v 78 -compression_level 6 -preset photo \
  public/sobre-images/frames/desktop/frame-%04d.webp

# Mobile (720x1080 · 120 frames = 20 por momento · ~2.8–3.8 MB total)
ffmpeg -i public/sobre-images/sobre-single-take-master.mp4 \
  -vf "fps=4,scale=-2:1080:flags=lanczos,crop=720:1080:(iw-720)/2:0" \
  -c:v libwebp -q:v 74 -compression_level 6 -preset photo \
  public/sobre-images/frames/mobile/frame-%04d.webp

# Stills para LCP instantâneo e prefers-reduced-motion: reduce
for i in 1 30 60 90 120 150 180; do
  cp $(printf "public/sobre-images/frames/desktop/frame-%04d.webp" $i) \
     "public/sobre-images/frames/stills/still-$(printf '%03d' $i).webp" 2>/dev/null || true
done
```

> [!TIP]
> **Atenção ao Crop Mobile com o Ghost:** No `clip-01`, o Ghost está à esquerda e Danilo ao centro. Ao gerar a versão mobile (`720×1080`), se o crop central puro cortar a borda do Ghost no `clip-01`, podemos usar uma curva de *pan* leve no filtro `crop` do FFmpeg (ou gerar `frames/mobile` em proporção `4:5` `864×1080` com `object-cover` inteligente no `<canvas>`) garantindo que Danilo e o Ghost fiquem ambos enquadrados no primeiro viewport mobile.
