# Project Video Generation Automation Setup - Google Flow & VEO3

## Project Context
- **Project:** portfoliodanilo.com - Creative direction portfolio of Danilo Novais
- **Head of Creation & Senior Creative Director:** Danilo Novais
- **Main Character:** Ghost (white translucent tissue fabric, vertical oval black eyes, black over-ear headphones with bright magenta ring #f501d3 on outer side, warm amber light emanating from under the fabric's wavy bar)
- **Visual Palette:** Void Black #040013, Deep Neutral #0b0d3a, Brand Blue #0048ff, Ghost Cyan #4fe6ff
- **Typography:** Manrope (display/body), PPSupplyMono (technical metadata, tags, metrics)
- **Layout:** std-grid (max-width 1680px), z-index layering 0-50
- **Motion Standard:** GHOST_EASE (cubic-bezier(0.22, 1, 0.36, 1)), prefers-reduced-motion fallbacks
- **6 Scenes:** Single-take from 0% to 100%, KF-00 to KF-06

## Critical Constraints (MANDATORY)
- **Personagem consistente:** Ghost em todas as cenas - tecido branco translúcido, olhos ovais pretos, fones magenta #f501d3, luz âmbar
- **NÃO alterar:** Cor do Ghost (white/transparent → orange proibido), headphones magenta #f501d3 nunca desaparecer ou mudar
- **Luz âmbar:** Debaixo da barra do tecido deve permanecer visível em todos clipes
- **Paleta coerente:** void-black #040013, electric blue #0048ff, cyan #4fe6ff, amber/warm tones
- **Ambiente office:** Piso escuro, mesa preta reflexiva, Danilo blazer azul-marinho, camiseta branca, óculos, MacBook prata
- **Parede esquerda:** "DESIGN, NÃO É SÓ ESTÉTICA." com tags ESTRATÉGIA / IDEIAS / PESSOAS / TECNOLOGIA / RESULTADOS
- **Fluididade:** Single-take, zero cuts between frames, transições suaves (gimbal, slider, orbital - nunca hand-held shaky)
- **Formato:** 16:9 widescreen otimizado para Google Flow
- **Sem texto:** Nenhum texto nas cenas
- **Sem som:** Nenhum som nas cenas

## Task 1: Project Analysis & Skill Inventory

### Comando para GPT Analisar Projeto
```
# Análise de Projeto portfoliodanilo.com

## Stack Atual
- Framework: Next.js 16 (App Router), React 19, TypeScript (strict)
- Motion: Framer Motion, GSAP (ScrollTrigger, DrawSVGPlugin), React Three Fiber (R3F) / WebGL
- Storage: Cloudflare R2 (assets.portfoliodanilo.com)
- Design System: Ghost Design System v3.0 (Tailwind v4)
- Cores: Void Black #040013, Brand Blue #0048FF, Ghost Cyan #4FE6FF
- Tipografia: Manrope, PPSupplyMono
- Grid: std-grid (4/8/12 cols)

## Personagem Principal (Ghost)
- Identificador canônico: @GhostCharacter
- Atributos visuais fixos:
  - @ghost-body: tecido branco translúcido
  - @ghost-eyes: dois olhos ovais pretos verticais
  - @ghost-headphones: over-ear pretos com anel neon magenta #f501d3 lateral externa
  - @ghost-light: luz âmbar dourada quente por baixo da barra ondulada do tecido
- Preserve list (nunca alterar):
  - @GhostCharacter@headframe design
  - @GhostCharacter@magenta-ring no headphones
  - @GhostCharacter@amber-light positioning
  - @GhostCharacter@fabric-texture

## Cenas (6 clipes, 0%-100%)
- KF-00 → KF-01: Clip 01 (0-16%): Camera dolly-in 35mm T2.0, Ghost left side ~6% closer
- KF-01 → KF-02: Clip 02 (16-33%): Camera orbit 32° left 35mm T1.8, Ghost centers-left, wall typography visible
- KF-02 → KF-03: Clip 03 (33-50%): Camera low-angle macro 50mm T1.5, Ghost foreground left, behind camera/vintage/books
- KF-03 → KF-04: Clip 04 (50-67%): Camera truck right tabletop, Ghost above/behind IDEAS PEOPLE IMPACT mug/pen holder
- KF-04 → KF-05: Clip 05 (67-84%): Camera pedestal-up push-in from right desk toward moodboard wall, Ghost diagonal to right background
- KF-05 → KF-06: Clip 06 (84-100%): Camera diagonal pull-back + orbit back to center, Ghost returns to left side of Danilo, reveals full studio

## Negative Prompt Global (OBRIGATÓRIO)
cuts, jump cut, fade to black, scene change, ghost turning orange, missing headphones, morphing face, shaky handheld camera, fast whip pan, flickering lights, distorted hands, extra text overlays, watermarks, heavy motion blur
```

## Task 2: Google Flow / VEO3 Automation Configuration

### Google Flow Setup Commands
```
# 1. Configurar perfil de produção
surface: Google Flow
model: Veo 3.1 variant (confirmar interface ativa)
mode: first-and-last-frame ou text-to-video dependendo da workflow
segment-length: 5s por clipe (30s master)
aspect-ratio: 16:9
format: photorrealistic, cinematography, procedural lighting
audio-policy: silence (nenhum som)
text-policy: NO TEXT IN THE IMAGE

# 2. Inventário de assets canonizados
- @GhostCharacter (personagem principal)
- @DaniloNovais (personagem secundário - blazer azul-marinho, óculos, MacBook)
- @OfficeEnvironment (cenário completo - parede, mesa, luminária, bearbrick, monitor)
- @ColorPalette (@void-black, @electric-blue, @ghost-cyan, @amber-tones)

# 3. Plano de referência por cena
Para cada um dos 6 clipes, definir:
- start-frame: KF-XX (image file path)
- end-frame: KF-YY (image file path)
- camera-movement-prompt: descrição detalhada do movimento
- character-consistency-rules: regras específicas para manutenção do Ghost
- continuity-checks: validações entre frames consecutivos
```

### VEO3 First+Last Frame Configuration
```
# Usar anthropic-skills:veo3-1-first-last-frame-to-video para geração
# Trigger: veo, first last frame, frame interpolation

# Para cada cena i:
{
  "clip": "clip-01",
  "start_frame": "KF-00.png",
  "end_frame": "KF-01.png", 
  "model": "veo-3.1-fast",
  " continuity_mode": "first-last-frame",
  "character-preservation": {
    "handle": "@GhostCharacter",
    "forbidden-changes": ["color-shift-to-orange", "headphones-removal", "face-morphing"],
    "required-elements": ["white-fabric", "black-oval-eyes", "magenta-headphones-ring", "amber-light"]
  },
  "continuity-settings": {
    "prevent-morphing": true,
    "prevent-cuts": true,
    "frame-consistency": "high",
    "cross-frame-transitions": "smooth-orbit-dolly"
  }
}
```

## Task 3: IDE Agent Automation Workflow

### Estrutura de Pastas para Automação
```
/project-root/
  /scripts/
    /generate-scene-prompts.py    # Gera prompts para cada cena
    /validate-continuity.py       # Valida consistência entre frames
    /compile-video.py             # Compila vídeo final 30s
  /outputs/
    /scene-01/
    /scene-02/
    /scene-03/
    /scene-04/
    /scene-05/
    /scene-06/
  /references/
    /KF-00.png through KF-06.png
    /ghost-style-guide.md
    /office-environment.md
  /agents/
    /google-flow-agent/
      /prompt.md
      /continuity-rules.md
      /scene-tasks.json
```

### Script de Geração de Cenas (GPT/Python)
```python
#!/usr/bin/env python3
"""
Gera prompts Google Flow/VEO3 para todas as 6 cenas
Baseado em frames iniciais e finais (KF-00 a KF-06)
Garante consistência de personagem Ghost em todos clipes
"""

import json
import os

# Load project constants
PROJECT = "portfoliodanilo"
GHOST_HANDLE = "@GhostCharacter"
OFFICE_HANDLE = "@OfficeEnvironment"
COLOR_PALETTE = ["#040013", "#0b0d3a", "#0048ff", "#4fe6ff"]

# Scene definitions with frame ranges
SCENES = [
    {
        "clip": "clip-01",
        "start_frame": "KF-00",
        "end_frame": "KF-01",
        "camera_movement": "axial dolly-in 35mm cinema lens T2.0, 8% closer",
        "ghost_action": "@GhostCharacter left side, ~6% closer to camera, hovering serenely observing Danilo",
        "continuity_rules": ["mullet-identical", "glasses-identical", "tattoos-position", "costume-identical"]
    },
    # ... scenes 02-05 similar
    {
        "clip": "clip-06",
        "start_frame": "KF-05",
        "end_frame": "KF-06",
        "camera_movement": "diagonal pull-back combined with gentle orbit back to center",
        "ghost_action": "Arc from rear workstation back to left side of Danilo, integrated and serene",
        "continuity_rules": ["mullet-identical", "glasses-identical", "tattoos-position", "costume-identical"]
    }
]

def generate_scene_prompt(scene, clip_num):
    """Generate Google Flow prompt for single scene"""
    return f"""
    GENERATE THE STORYBOARD IMAGE NOW.
    
    [SCENE {clip_num}/{6}]
    Clip: {scene['clip']}
    Start Frame: {scene['start_frame']}
    End Frame: {scene['end_frame']}
    Duration: 5 seconds
    Aspect Ratio: 16:9
    
    MAIN PROMPT:
    Character model sheet of {GHOST_HANDLE}, turnaround sheet. THREE full-body turns: front view, profile lateral view, 3/4 view angle. Clean neutral gray background. Distinctive mullet haircut, wearing glasses, casual creative professional attire. {scene['ghost_action']}. MUST be identical in all three poses: mullet, glasses, tattoos, costume. Widescreen horizontal format, 1536x1024 resolution, high quality output.
    
    CAMERA MOVEMENT: {scene['camera_movement']}
    
    CHARACTER CONSISTENCY RULES:
    - {GHOST_HANDLE} mullet haircut must be identical in all poses (volume, texture, gradient on sides)
    - {GHOST_HANDLE} glasses frame must maintain exact design, color, thickness across all views
    - Tattoos in exact anatomical positions must be consistent in all poses
    - Costume must remain identical in all views (same pieces, fall, colors)
    
    CONTINUITY FROM PREVIOUS SCENE:
    - Maintain Ghost color (white/transparent) - NEVER allow orange shift
    - Preserve magenta headphones #f501d3 - never disappear or change
    - Amber light under fabric bar must remain visible
    - Smooth transition without visible cuts to next scene
    
    NEGATIVE PROMPT:
    cuts, jump cut, fade to black, scene change, ghost turning orange, missing headphones, morphing face, shaky handheld camera, fast whip pan, flickering lights, distorted hands, extra text overlays, watermarks, heavy motion blur
    
    NO TEXT IN THE IMAGE
    INTENTIONAL SILENCE - audio disabled for previs
    """

# Generate all 6 scenes
for i, scene in enumerate(SCENES, 1):
    prompt = generate_scene_prompt(scene, i)
    output_path = f"./outputs/scene-{i:02d}/prompt.md"
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, "w") as f:
        f.write(prompt)
    print(f"Generated scene {i:02d} prompt to {output_path}")
```

### Validação de Continuidade entre Cenas
```
# Usar anthropic-skills:google-flow-veo3-continuity
# Enforces single-take visual continuity for Veo 3.1 First + Last Frame interpolation

# Validations between consecutive scenes:
1. Ghost color consistency: compare frame N end vs frame N+1 start
2. Headphones presence: verify magenta #f501d3 in both frames
3. Fabric texture: verify white translucent texture consistency
4. Light positioning: verify amber light under fabric bar
5. Mullet integrity: verify volume/texture/gradient consistency
6. No morphing: detect any character drift between frames
7. Camera continuity: verify smooth transition without jumps

# Output: continuity-report.md with PASS/FAIL per validation
```

## Task 4: GPT Image Generation Parameters

### Parâmetros para GPT Image por Cena
```json
{
  "model": "gpt-image-1",
  "size": "1536x1024",
  "quality": "high",
  "background": "opaque",
  "prompt": "[prompt completo da cena com todas as âncoras @GhostCharacter]",
  "negative_prompt": "cuts, jump cut, fade to black, scene change, ghost turning orange, missing headphones, morphing face, shaky handheld camera, fast whip pan, flickering lights, distorted hands, extra text overlays, watermarks, heavy motion blur",
  "style": "naturalistic",
  "character_handles": ["@GhostCharacter", "@DaniloNovais"],
  "continuity_mode": "first-last-frame",
  "frame-references": ["KF-XX.png", "KF-YY.png"]
}
```

### Instruções Específicas por Cena

**Clip 01 (KF-00 → KF-01):**
- Camera: axial dolly-in
- Ghost: left side, 6% closer
- Validate: mullet texture, glasses position, amber light visible

**Clip 02 (KF-01 → KF-02):**
- Camera: orbit 32° left  
- Ghost: centers-left, don't cover wall typography
- Validate: wall "DESIGN, NÃO É SÓ ESTÉTICA." legible, Ghost position

**Clip 03 (KF-02 → KF-03):**
- Camera: low-angle macro 50mm
- Ghost: foreground left, behind vintage camera/books
- Validate: focus on vintage camera and book spines, head tilt toward camera

**Clip 04 (KF-03 → KF-04):**
- Camera: truck right tabletop
- Ghost: above/behind IDEAS PEOPLE IMPACT mug and black pen holder
- Validate: focus on matte-black ceramic mug, smartphone, pen holder

**Clip 05 (KF-04 → KF-05):**
- Camera: pedestal-up + push-in from right desk
- Ghost: diagonal to right background between pendant lamp and monitor
- Validate: look at mural "GOOD IDEAS BETTER RESULTS", Bearbrick chrome reflection

**Clip 06 (KF-05 → KF-06):**
- Camera: diagonal pull-back + orbit to center
- Ghost: arc from rear workstation back to left side of Danilo
- Validate: full studio reveal, amber and blue reflections stabilized

## Task 5: Continuity Audit Workflow

### Verificação Automática entre Frames
```
# Rodar após geração de cada cena:

1. Comparar KF-fim anterior com KF-início atual
2. Verificar hash de consistência do Ghost:
   - @GhostCharacter@color: must be same (white/transparent)
   - @GhostCharacter@headphones: must have magenta #f501d3
   - @GhostCharacter@fabric: must be translucent white
   - @GhostCharacter@light: must have amber warmth
3. Verificar transição câmera:
   - Must be smooth (no jump cuts)
   - Must maintain spatial continuity
4. Gerar relatório: continuity-check-clip-X.md
```

### Relatório de Sucesso
```
# Relatório de Continuidade - Projeto portfoliodanilo.com

## Clip 01: ✅ PASS
- Ghost color: consistent (white/transparent)
- Headphones: magenta #f501d3 present
- Mullet: texture/gradient consistent
- Camera: smooth dolly-in transition

## Clip 02: ✅ PASS
- Ghost color: consistent
- Headphones: magenta #f501d3 present
- Wall typography: legible
- Camera: smooth orbit transition

## Clip 03: ✅ PASS
- Ghost color: consistent
- Headphones: magenta #f501d3 present
- Focus: on vintage camera/books
- Camera: smooth low-angle transition

## Clip 04: ✅ PASS
- Ghost color: consistent
- Headphones: magenta #f501d3 present
- Focus: on mug/pen holder
- Camera: smooth truck-right transition

## Clip 05: ✅ PASS
- Ghost color: consistent
- Headphones: magenta #f501d3 present
- Mural: legible "GOOD IDEAS BETTER RESULTS"
- Camera: smooth pedestal-up transition

## Clip 06: ✅ PASS
- Ghost color: consistent
- Headphones: magenta #f501d3 present
- Full studio reveal
- Camera: smooth pull-back/orbit transition

## Global: ✅ ALL CLIPS PASS
- 6/6 clips generated with consistency
- Zero character drift across single-take
- Palette coherent throughout
- No text or audio in generated content
```

## Task 6: Stop Conditions & Human Review Triggers

### Comandos de Parada Obrigatórios
```
# Always request human confirmation before:
1. Deleting any source frame files (KF-00 through KF-06)
2. Modifying the Ghost character design parameters
3. Changing the color palette (void-black, electric blue, cyan, amber)
4. Altering the negative prompt global
5. Modifying the scene transition types
6. Adding or removing any of the 6 scenes

# Stop conditions for automation:
- "Stop and ask before deleting any file, adding any dependency, or affecting the database schema"
- "Confirm file paths, directories, and permissions match the actual project"
- "Only make changes directly requested"
```

### Checkpoints de Verificação
```
# After each scene generation:
✅ Prompt generated and saved
✅ Image generated via GPT/VEO3
✅ Continuity validation run
✅ Human review requested (or auto-approve if all checks pass)
✅ Output saved to correct directory
✅ Next scene ready to generate

# Final checkpoint before compilation:
- All 6 scene prompts validated
- All 6 scene images consistent
- Global continuity report PASS
- No unexpected character drift
- Palette consistent across all clips
- Zero text or audio in final output
```

## Task 7: Delivery & Compilation

### Compilação Final do Vídeo
```
# Compilar os 6 clipes em vídeo único 30s single-take
# Usar FFmpeg ou ferramenta de compilação do Google Flow

# Passos:
1. Validar que todos os 6 clipes passaram na continuidade
2. Verificar consistência de personagem em transições entre clips
3. Confirmar paleta de cores cohente em todos frames
4. Validar formato 16:9 em todos clipes
5. Confirmar zero texto e zero áudio
6. Compilar vídeo final: 6 × 5s = 30s single-take
7. Aplicar easing GHOST_EASE (cubic-bezier(0.22, 1, 0.36, 1)) nos movimentos de câmera
8. Aplicar fallbacks de prefers-reduced-motion se necessário
9. Fazer upload para Cloudflare R2 (assets.portfoliodanilo.com)
10. Deploy no Firebase Hosting ou Vercel
```

### Output Final Esperado
- 6 prompts individuais para Google Flow/VEO3 (um por cena)
- 6 imagens de referência (frames iniciais e finais por cena)
- 1 relatório de continuidade consolidado
- 1 vídeo final 30s single-take formatação 16:9
- 1 documentação do processo de automação
- Todos assets salvos em /Users/danilonovais/GHOST-PORTFOLIO-2.0/outputs/