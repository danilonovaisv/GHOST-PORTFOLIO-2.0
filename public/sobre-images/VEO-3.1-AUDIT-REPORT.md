# 🎬 Auditoria Técnica Pré-Render (6 Pilares) — Google Veo 3.1 / Google Flow (`/sobre` Single-Take)

> **Escopo Auditado:** Pares `KF-00.png` → `KF-06.png` regenerados em [`02-keyframes/`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/public/sobre-images/02-keyframes) (`1672×941`, 11:47–12:23), storyboards em [`04-storyboards/`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/public/sobre-images/04-storyboards) e prompts em [`FLOW-OPTIMIZED-PRODUCTION-PROMPTS.json`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/public/sobre-images/FLOW-OPTIMIZED-PRODUCTION-PROMPTS.json) (13:09).  
> **Padrão Alvo:** `veo-3.1-generate-001` (3D Latent Diffusion Transformer) · `duration_seconds: 8` · `aspect_ratio: "16:9"` · `resolution: "1080p"` · `person_generation: "allow_adult"`.

---

## 🚨 Alertas Globais Bloqueadores Pré-Disparo

1. **Desync Crítico em Disco (`02-keyframes/` vs `03-clips/`):** Os 7 keyframes regenerados hoje (`11:47`–`12:23`, todos `1672×941` com continuidade geométrica exemplar) existem **apenas** em `02-keyframes/`. As pastas `03-clips/clip-01..06/` ainda contêm os frames antigos da madrugada (`02:39`–`10:54`). **Ação:** sincronizar `02-keyframes/` → `03-clips/` antes do disparo (e arquivar o `KF-05.png` solto na raiz).
2. **Risco de Bloqueio de Política (`@danilo-character-sheet`):** O JSON de 13:09 substituiu `@CreativeLead` por `@danilo-character-sheet` (contém nome próprio real `"danilo"` e hifens fora de `@PascalCase`), reintroduzindo risco de erro de política de "pessoas famosas" no Google Flow. Use apenas a menção de biblioteca fora do texto livre ou referências neutras (`seated subject`, `floating mascot`) nos prompts canônicos.
3. **Conflito no Storyboard `clip-01`:** [`storyboard-clip-01-3x1.png`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/public/sobre-images/04-storyboards/storyboard-clip-01-3x1.png) termina no Painel C equivalente a `KF-02.png` (mascote já inclinado no ombro), e **não** em `KF-01.png` (mascote ereto à esquerda). **Não anexar** esse storyboard ao `clip-01` sem regenerar.
4. **Conformidade API (Pilar 6):** O JSON de 13:09 omitia `model_id: "veo-3.1-generate-001"`, `person_generation: "allow_adult"` e `kinetic_timeline` (`[00:00-00:03]`, `[00:03-00:06]`, `[00:06-00:08]`), além de usar caminhos relativos ambíguos (`"KF-00.png"`). Todos os 6 payloads abaixo corrigem integralmente esses pontos.

### Resumo Executivo de Prontidão

| Cena | Pares (`02-keyframes/`) | Coerência A↔B | Status Atual | Score | Risco Visual Drift | Principal Correção Aplicada |
| :---: | :--- | :---: | :---: | :---: | :---: | :--- |
| **`clip-01`** | `KF-00.png` → `KF-01.png` | ~95% | **AJUSTE NECESSÁRIO** | **82/100** | Baixo | Corrigido schema Vertex AI (`allow_adult`), removido `@danilo-character-sheet`, bloqueado uso do storyboard errado |
| **`clip-02`** | `KF-01.png` → `KF-02.png` | ~85% | **AJUSTE NECESSÁRIO** | **86/100** | Baixo | Adicionada `kinetic_timeline` 3 estágios + `person_generation: "allow_adult"` + caminho absoluto `02-keyframes/` |
| **`clip-03`** | `KF-02.png` → `KF-03.png` | ~75% | **AJUSTE NECESSÁRIO** | **78/100** | Médio | Removida redescrição residual da câmera + timeline focal de descida `35mm→65mm` |
| **`clip-04`** | `KF-03.png` → `KF-04.png` | ~68% | **AJUSTE NECESSÁRIO** | **74/100** | Médio | Removidos adjetivos estáticos (`flat`, `brushed-metal`) + controle rigoroso de travessia central em `[00:03-00:06]` |
| **`clip-05`** | `KF-04.png` → `KF-05.png` | ~62% | **AJUSTE NECESSÁRIO** | **68/100** | Médio | **Camera Path corrigido:** de *vertical pedestal-up* puro para *smooth ascending diagonal crane arc leftward* (casando com a geometria real de `KF-05`) |
| **`clip-06`** | `KF-05.png` → `KF-06.png` | ~82% | **AJUSTE NECESSÁRIO** | **84/100** | Baixo | Padronizado `veo-3.1-generate-001`, `allow_adult`, `kinetic_timeline` e remoção de handle com nome próprio |

---

### 📋 RELATÓRIO DE AUDITORIA: `clip-01` (`KF-00.png` → `KF-01.png`)
* **Status de Aprovação:** AJUSTE NECESSÁRIO
* **Pontuação de Prontidão (0 a 100):** 82/100
* **Risco de Visual Drift:** Baixo

#### Diagnóstico Técnico:
1. **Âncoras Visuais (Quadros A e B):** Compatibilidade excepcional (~95% de sobreposição geométrica e luminosa). Ambos em `1672×941` (`16:9`), mesma paleta azul elétrico/ciano/âmbar, mesma tatuagem geométrica no antebraço esquerdo e câmera vintage de costas à esquerda. A diferença física entre `KF-00` e `KF-01` é um avanço axial limpo de ~6–8%. **Alerta:** `03-clips/clip-01/` está desatualizado frente a `02-keyframes/` e `storyboard-clip-01-3x1.png` avança erroneamente até `KF-02`.
2. **Conformidade Motion-Lock:** Aprovado na física cinética, porém o handle `@danilo-character-sheet` no JSON atual introduz nome próprio + hífen com risco de filtro de política; substituído por referência cinética neutra (`seated subject`, `floating mascot`).
3. **Camera Path:** Vetor único `continuous slow axial dolly-in` é 100% fiel à diferença geométrica entre `KF-00` e `KF-01`, sem movimentos concorrentes.
4. **Handover Sequencial:** Inicia o arco contínuo em `0%` com momento linear `+Z` suave, preparando perfeitamente a transição de inércia para o arco orbital do `clip-02` (preservação >90% de contexto).
5. **Áudio & Parâmetros:** Pistas `SFX:` e `Ambient noise:` coerentes, sem diálogos, e tags negativas completas; faltavam `model_id: "veo-3.1-generate-001"`, `person_generation: "allow_adult"` e `kinetic_timeline` em 3 blocos.

#### 🛠️ PROMPT REFATORADO (JSON CANÔNICO OTIMIZADO):
```json
{
  "scene_id": "clip-01",
  "api_configuration": {
    "model_id": "veo-3.1-generate-001",
    "duration_seconds": 8,
    "aspect_ratio": "16:9",
    "resolution": "1080p",
    "person_generation": "allow_adult"
  },
  "visual_anchors": {
    "start_frame": "public/sobre-images/02-keyframes/KF-00.png",
    "end_frame": "public/sobre-images/02-keyframes/KF-01.png",
    "motion_lock_enforced": true
  },
  "cinematography": {
    "shot_type": "Medium-wide establishing frontal shot",
    "lens_and_optics": "35mm cinema prime, T2.0, steady medium-deep depth of field",
    "camera_path": "Continuous slow axial dolly-in along a motorized linear rail at constant speed connecting Start Frame to End Frame"
  },
  "physics_and_action": {
    "transition_mechanism": "Trajetória de Câmera (Continuous Axial Push-In & Specular Parallax)",
    "kinetic_timeline": [
      {
        "timestamp": "[00:00-00:03]",
        "motion": "Camera initiates a smooth constant-velocity axial dolly-in from the Start Frame; seated subject maintains calm breathing with subtle finger taps; floating mascot rises gently in slow vertical buoyancy oscillation with minimal hem ripple."
      },
      {
        "timestamp": "[00:03-00:06]",
        "motion": "Axial push-in continues steadily as foreground desk props expand with natural optical parallax and specular reflections glide smoothly across the reflective tabletop; mascot settles into gentle downward hover drift."
      },
      {
        "timestamp": "[00:06-00:08]",
        "motion": "Camera glides cleanly into End Frame framing with zero deceleration jolt; seated subject inclines slightly forward toward the screen while mascot stabilizes in calm buoyancy ready for rightward momentum."
      }
    ]
  },
  "audio_domain": {
    "sfx": "SFX: Soft tactile mechanical keystrokes and faint delicate fabric flutter in still air.",
    "ambient_noise": "Ambient noise: Quiet late-night studio room tone with subtle steady low-frequency electronics hum.",
    "dialogue": "None"
  },
  "quality_control": {
    "negative_prompt": "no subtitles, no text overlays, no captions, floating text, warped packaging, visual drift, cuts, jump cut, morphing, flickering lights, distorted hands, shaky camera"
  }
}
```

---

### 📋 RELATÓRIO DE AUDITORIA: `clip-02` (`KF-01.png` → `KF-02.png`)
* **Status de Aprovação:** AJUSTE NECESSÁRIO
* **Pontuação de Prontidão (0 a 100):** 86/100
* **Risco de Visual Drift:** Baixo

#### Diagnóstico Técnico:
1. **Âncoras Visuais (Quadros A e B):** Compatibilidade excelente (~85%). Iluminação motivada, props da mesa, painel tipográfico esquerdo e proporções faciais mantêm total coerência. O deslocamento do mascote do terço esquerdo até o ombro direito do sujeito com inclinação de ~25° é fisicamente limpo em 8s. `storyboard-clip-02-3x1.png` aprovado como referência intermediária.
2. **Conformidade Motion-Lock:** Excelente disciplina cinética; removido apenas o handle `@danilo-character-sheet` para eliminar qualquer gatilho nominal na API.
3. **Camera Path:** `Continuous smooth rightward orbital push-in arc` descreve com exatidão o avanço curvilíneo de `KF-01` para `KF-02` sem movimentos conflitantes.
4. **Handover Sequencial:** Herda perfeitamente o momento `+Z` do `clip-01` e entrega o enquadramento médio-próximo com o mascote inclinado no ombro, pronto para iniciar a descida de jib do `clip-03` (>85% de contexto preservado).
5. **Áudio & Parâmetros:** Áudio físico coerente com o deslocamento aéreo do mascote; ajustados os parâmetros obrigatórios do Pilar 6 (`veo-3.1-generate-001`, `allow_adult`, `kinetic_timeline`, caminhos completos).

#### 🛠️ PROMPT REFATORADO (JSON CANÔNICO OTIMIZADO):
```json
{
  "scene_id": "clip-02",
  "api_configuration": {
    "model_id": "veo-3.1-generate-001",
    "duration_seconds": 8,
    "aspect_ratio": "16:9",
    "resolution": "1080p",
    "person_generation": "allow_adult"
  },
  "visual_anchors": {
    "start_frame": "public/sobre-images/02-keyframes/KF-01.png",
    "end_frame": "public/sobre-images/02-keyframes/KF-02.png",
    "motion_lock_enforced": true
  },
  "cinematography": {
    "shot_type": "Medium shot progressing to medium-close",
    "lens_and_optics": "35mm to 45mm cinema prime feel, T1.8, progressive rack focus tightening on midground",
    "camera_path": "Continuous smooth rightward orbital arc along a motorized curved track at constant angular velocity connecting Start Frame to End Frame"
  },
  "physics_and_action": {
    "transition_mechanism": "Trajetória de Câmera (Continuous Orbital Parallax Glide)",
    "kinetic_timeline": [
      {
        "timestamp": "[00:00-00:03]",
        "motion": "Camera smoothly transitions into a rightward curved orbital arc; floating mascot accelerates gently rightward from left midground as subtle air drag trails its lower cloth folds behind the glide vector."
      },
      {
        "timestamp": "[00:03-00:06]",
        "motion": "Mid-arc orbital parallax shifts background wall planes smoothly; mascot glides across the midground toward the subject's shoulder while pitching gradually forward under smooth rotational inertia; seated subject stays calmly focused with steady breathing."
      },
      {
        "timestamp": "[00:06-00:08]",
        "motion": "Camera arrives cleanly into End Frame medium-close framing with foreground desk edge softening naturally; mascot decelerates into a poised forward-tilted hover beside the shoulder as screen reflections settle."
      }
    ]
  },
  "audio_domain": {
    "sfx": "SFX: Soft airy whoosh of slow airborne glide and delicate trailing cloth flutter.",
    "ambient_noise": "Ambient noise: Quiet dark studio room tone with subtle low-frequency electronics hum.",
    "dialogue": "None"
  },
  "quality_control": {
    "negative_prompt": "no subtitles, no text overlays, no captions, floating text, warped packaging, visual drift, cuts, jump cut, morphing, flickering lights, distorted hands, shaky camera"
  }
}
```

---

### 📋 RELATÓRIO DE AUDITORIA: `clip-03` (`KF-02.png` → `KF-03.png`)
* **Status de Aprovação:** AJUSTE NECESSÁRIO
* **Pontuação de Prontidão (0 a 100):** 78/100
* **Risco de Visual Drift:** Médio

#### Diagnóstico Técnico:
1. **Âncoras Visuais (Quadros A e B):** Coerência muito boa (~75%). A regeneração de `KF-03.png` resolveu 100% o erro crítico de orientação: o prop fotográfico analógico mantém rigorosamente o ângulo traseiro (visor voltado para o observador) tanto em `KF-02` quanto em `KF-03`, e `storyboard-clip-03-3x1.png` valida o ponto médio com precisão. Risco de drift moderado apenas pela ampla compressão de profundidade de campo (`35mm` → macro/close-up `65mm`) em 8s.
2. **Conformidade Motion-Lock:** Detectada leve redescrição residual no JSON de 13:09 (`"back-facing vintage camera body and stacked books"`, `"rigid camera casing"`). Refatorado para focar exclusivamente no rack focal e imobilidade rígida do plano frontal esquerdo, mantendo a proteção anti-rotação no `negative_prompt`.
3. **Camera Path:** `Continuous smooth descending jib arc` conecta exatamente a altura dos olhos (`KF-02`) ao plano macro da mesa esquerda (`KF-03`) em arco único sem movimentos conflitantes.
4. **Handover Sequencial:** Recebe o plano médio-próximo do `clip-02` e entrega a câmera exatamente na altura rasa da mesa esquerda, alinhada no eixo horizontal para o slider lateral do `clip-04` (preservação >80% de iluminação e geometria).
5. **Áudio & Parâmetros:** Pistas físicas coerentes com aproximação do tampo; padronizados `model_id`, `person_generation: "allow_adult"` e `kinetic_timeline` em 3 fases para evitar salto abrupto de foco.

#### 🛠️ PROMPT REFATORADO (JSON CANÔNICO OTIMIZADO):
```json
{
  "scene_id": "clip-03",
  "api_configuration": {
    "model_id": "veo-3.1-generate-001",
    "duration_seconds": 8,
    "aspect_ratio": "16:9",
    "resolution": "1080p",
    "person_generation": "allow_adult"
  },
  "visual_anchors": {
    "start_frame": "public/sobre-images/02-keyframes/KF-02.png",
    "end_frame": "public/sobre-images/02-keyframes/KF-03.png",
    "motion_lock_enforced": true
  },
  "cinematography": {
    "shot_type": "Medium-close descending into low-angle tabletop close-up",
    "lens_and_optics": "50mm to 65mm cinema prime, T1.5, smooth progressive optical rack focus into shallow depth of field",
    "camera_path": "Continuous smooth descending jib arc lowering steadily from eye level to the left tabletop plane at constant linear speed connecting Start Frame to End Frame"
  },
  "physics_and_action": {
    "transition_mechanism": "In-Object Zoom (Continuous Descending Jib Arc & Optical Macro Focal Rack)",
    "kinetic_timeline": [
      {
        "timestamp": "[00:00-00:03]",
        "motion": "Motorized jib initiates a smooth downward arc from eye level; floating mascot begins descending in synchronized vertical glide while upward air resistance softly ripples its lower hem."
      },
      {
        "timestamp": "[00:03-00:06]",
        "motion": "Camera sweeps through mid-descent as the left tabletop foreground grows smoothly in frame and optical focus racks forward off the background seated subject, melting the rear studio into soft optical bokeh."
      },
      {
        "timestamp": "[00:06-00:08]",
        "motion": "Jib settles cleanly at End Frame low tabletop height with razor-sharp focus locked on the immobile left foreground prop and specular underglow sliding smoothly across the tabletop; mascot stabilizes hovering directly behind."
      }
    ]
  },
  "audio_domain": {
    "sfx": "SFX: Gentle downward air displacement and soft fabric settle near the solid tabletop surface.",
    "ambient_noise": "Ambient noise: Soft muffled studio room tone deepening slightly with proximity to the desk.",
    "dialogue": "None"
  },
  "quality_control": {
    "negative_prompt": "no subtitles, no text overlays, no captions, floating text, warped packaging, visual drift, cuts, jump cut, morphing, flickering lights, rotated camera prop, front lens facing viewer, shaky camera"
  }
}
```

---

### 📋 RELATÓRIO DE AUDITORIA: `clip-04` (`KF-03.png` → `KF-04.png`)
* **Status de Aprovação:** AJUSTE NECESSÁRIO
* **Pontuação de Prontidão (0 a 100):** 74/100
* **Risco de Visual Drift:** Médio

#### Diagnóstico Técnico:
1. **Âncoras Visuais (Quadros A e B):** Coerência de ~68% (acima do piso mínimo de 60%, porém é o clipe com maior deslocamento lateral no espaço latente 3D). Todo o plano frontal muda (prop esquerdo sai, laptop cruza o centro em bokeh, conjunto direito entra em foco), e o mascote atravessa 100% da largura da mesa. A iluminação global e a linha de horizonte baixa são 100% consistentes entre `KF-03` e `KF-04`. **Nota sobre storyboard:** `storyboard-clip-04-3x1.png` valida perfeitamente a travessia central (Painel B), embora o Painel C tenha um leve desvio na posição do anel do fone; confie em `02-keyframes/KF-04.png` como End Frame soberano.
2. **Conformidade Motion-Lock:** Detectada redescrição estática leve no JSON de 13:09 (`"right-side mug, flat smartphone, and brushed-metal pen holder"`). Removidos todos os adjetivos materiais/estáticos na versão refatorada, mantendo apenas dinâmica de foco e reflexo especular sobre a zona direita.
3. **Camera Path:** `Continuous low-angle parallel tracking shot (truck right)` é o único movimento fisicamente capaz de manter a linha de horizonte travada sem deformação de perspectiva ao longo da mesa.
4. **Handover Sequencial:** Herda exatamente a altura rasa de `KF-03` e encerra no conjunto frontal direito em posição exata para a elevação de grua do `clip-05`.
5. **Áudio & Parâmetros:** Pistas estéreo coerentes com pan esquerda→direita; adicionados `veo-3.1-generate-001`, `person_generation: "allow_adult"` e `kinetic_timeline` explícita para governar a passagem pelo centro (`[00:03-00:06]`).

#### 🛠️ PROMPT REFATORADO (JSON CANÔNICO OTIMIZADO):
```json
{
  "scene_id": "clip-04",
  "api_configuration": {
    "model_id": "veo-3.1-generate-001",
    "duration_seconds": 8,
    "aspect_ratio": "16:9",
    "resolution": "1080p",
    "person_generation": "allow_adult"
  },
  "visual_anchors": {
    "start_frame": "public/sobre-images/02-keyframes/KF-03.png",
    "end_frame": "public/sobre-images/02-keyframes/KF-04.png",
    "motion_lock_enforced": true
  },
  "cinematography": {
    "shot_type": "Low-angle tabletop close-up lateral tracking shot",
    "lens_and_optics": "50mm cinema prime, T1.8, locked low horizon with continuous shallow foreground focal plane",
    "camera_path": "Continuous low-angle parallel tracking shot (truck right) along a motorized tabletop slider at constant linear velocity connecting Start Frame to End Frame"
  },
  "physics_and_action": {
    "transition_mechanism": "Trajetória de Câmera (Parallel Tabletop Tracking & Specular Reflection Sweep)",
    "kinetic_timeline": [
      {
        "timestamp": "[00:00-00:03]",
        "motion": "Motorized tabletop slider trucks smoothly rightward from the Start Frame; left foreground prop exits cleanly off the left edge while floating mascot accelerates gently into a smooth lateral glide rightward."
      },
      {
        "timestamp": "[00:03-00:06]",
        "motion": "Slider skims continuously past the center workstation in front of the softly blurred seated subject; elongated specular reflections sweep smoothly across the glossy tabletop while mascot glides steadily across midground bokeh from left to right with soft trailing cloth drag."
      },
      {
        "timestamp": "[00:06-00:08]",
        "motion": "Camera arrives cleanly into End Frame right-foreground composition, locking crisp optical focus onto the immobile right tabletop cluster as mascot decelerates smoothly into calm hover directly behind it."
      }
    ]
  },
  "audio_domain": {
    "sfx": "SFX: Smooth hushed airborne glide panning softly left to right with faint muted distant keystrokes.",
    "ambient_noise": "Ambient noise: Steady quiet dark studio room tone with subtle low-frequency hum.",
    "dialogue": "None"
  },
  "quality_control": {
    "negative_prompt": "no subtitles, no text overlays, no captions, floating text, warped packaging, visual drift, cuts, jump cut, morphing, flickering lights, distorted hands, shaky camera, rotated camera prop"
  }
}
```

---

### 📋 RELATÓRIO DE AUDITORIA: `clip-05` (`KF-04.png` → `KF-05.png`)
* **Status de Aprovação:** AJUSTE NECESSÁRIO
* **Pontuação de Prontidão (0 a 100):** 68/100
* **Risco de Visual Drift:** Médio

#### Diagnóstico Técnico:
1. **Âncoras Visuais (Quadros A e B):** Coerência de ~62% (ponto mais sensível da sequência, logo acima do limite mínimo de 60%). Entre `KF-04` e `KF-05`, o sujeito sai completamente pela esquerda, o plano frontal da mesa desaparece por baixo, e a câmera se eleva enquanto gira/desloca-se suavemente para enquadrar a bancada traseira + painel esquerdo ao fundo, com o mascote passando da direita para o centro-esquerda e girando em perfil 3/4 para a direita. `storyboard-clip-05-3x1.png` ajuda bastante a estabilizar o ponto médio.
2. **Conformidade Motion-Lock:** Detectada redescrição estática leve no JSON de 13:09 (`"glowing rear widescreen monitor"`, `"curved chrome figurine"`). Removida na versão refatorada, mantendo foco puro em elevação, rotação de guinada (*yaw*) do mascote e rolagem de reflexos especulares.
3. **Camera Path (FALHA CORRIGIDA):** O JSON anterior especificava `"vertical pedestal-up"` puro — porém a geometria real de `KF-04` → `KF-05` exige simultaneamente elevação + leve deslocamento diagonal/arco à esquerda para trazer a parede esquerda e o monitor traseiro ao eixo do quadro! Corrigido para um movimento contínuo único formal: **`Continuous smooth ascending diagonal crane arc`** (uma única curva contínua de grua, sem conflito de vetores).
4. **Handover Sequencial:** Sai diretamente da trava frontal direita do `clip-04` e entrega a câmera elevada na bancada traseira, perfeitamente posicionada para o pull-back amplo de fechamento do `clip-06`.
5. **Áudio & Parâmetros:** Pistas físicas coerentes; adicionados `veo-3.1-generate-001`, `person_generation: "allow_adult"` e `kinetic_timeline` em 3 estágios.

#### 🛠️ PROMPT REFATORADO (JSON CANÔNICO OTIMIZADO):
```json
{
  "scene_id": "clip-05",
  "api_configuration": {
    "model_id": "veo-3.1-generate-001",
    "duration_seconds": 8,
    "aspect_ratio": "16:9",
    "resolution": "1080p",
    "person_generation": "allow_adult"
  },
  "visual_anchors": {
    "start_frame": "public/sobre-images/02-keyframes/KF-04.png",
    "end_frame": "public/sobre-images/02-keyframes/KF-05.png",
    "motion_lock_enforced": true
  },
  "cinematography": {
    "shot_type": "Low-angle tabletop close-up ascending into medium rear-workstation shot",
    "lens_and_optics": "50mm cinema prime, T2.0, progressive rack focus releasing foreground into bokeh and locking on midground and rear plane",
    "camera_path": "Continuous smooth ascending diagonal crane arc rising steadily upward and slightly leftward at constant linear speed connecting Start Frame to End Frame"
  },
  "physics_and_action": {
    "transition_mechanism": "Trajetória de Câmera & Luz/Sombra (Ascending Crane Arc & Focal-Plane Lift)",
    "kinetic_timeline": [
      {
        "timestamp": "[00:00-00:03]",
        "motion": "Motorized crane begins a smooth ascending diagonal arc upward from the Start Frame; foreground desk cluster drops softly downward out of frame into bokeh as seated subject exits naturally off the left edge."
      },
      {
        "timestamp": "[00:03-00:06]",
        "motion": "Crane continues rising steadily as optical focus racks crisply onto the rear workstation plane; floating mascot ascends smoothly toward center-left midground while initiating a slow controlled yaw rotation toward the right display, hem rippling under gentle upward inertia."
      },
      {
        "timestamp": "[00:06-00:08]",
        "motion": "Camera arrives smoothly into End Frame elevation with sharp focus locked across the floating mascot and rear plane; liquid-smooth specular highlights roll gently across the rear desk surfaces before settling without flicker."
      }
    ]
  },
  "audio_domain": {
    "sfx": "SFX: Soft rising airy breeze of upward glide and delicate cloth flutter settling smoothly.",
    "ambient_noise": "Ambient noise: Clean subtle electronic hum near the rear workstation inside a quiet dark studio.",
    "dialogue": "None"
  },
  "quality_control": {
    "negative_prompt": "no subtitles, no text overlays, no captions, floating text, warped packaging, visual drift, cuts, jump cut, morphing, flickering lights, shaky camera, altered reflections"
  }
}
```

---

### 📋 RELATÓRIO DE AUDITORIA: `clip-06` (`KF-05.png` → `KF-06.png`)
* **Status de Aprovação:** AJUSTE NECESSÁRIO
* **Pontuação de Prontidão (0 a 100):** 84/100
* **Risco de Visual Drift:** Baixo

#### Diagnóstico Técnico:
1. **Âncoras Visuais (Quadros A e B):** Compatibilidade excelente (~82%). Em `KF-05`, o mascote está diante do monitor traseiro e do Bearbrick; em `KF-06`, o recuo amplo centraliza a sala inteira mantendo o mascote exatamente à frente do mesmo monitor (no terço direito ao lado do sujeito), com todos os props da mesa (incluindo câmera vintage de costas) e luminárias em posição idêntica. `storyboard-clip-06-3x1.png` validado.
2. **Conformidade Motion-Lock:** Disciplina cinética limpa; removido apenas `@danilo-character-sheet` para eliminar qualquer nome próprio na requisição.
3. **Camera Path:** `Continuous smooth wide diagonal pull-back` ao longo de trilho único linear conecta `KF-05` a `KF-06` sem mudança de eixo nem conflito de movimento.
4. **Handover Sequencial:** Fecha o arco contínuo de 48 segundos (`84%` → `100%`) em equilíbrio espacial completo com desaceleração natural de conforto visual no final do scroll.
5. **Áudio & Parâmetros:** Pistas físicas coerentes com abertura espacial do estúdio; padronizados `model_id: "veo-3.1-generate-001"`, `person_generation: "allow_adult"` e `kinetic_timeline`.

#### 🛠️ PROMPT REFATORADO (JSON CANÔNICO OTIMIZADO):
```json
{
  "scene_id": "clip-06",
  "api_configuration": {
    "model_id": "veo-3.1-generate-001",
    "duration_seconds": 8,
    "aspect_ratio": "16:9",
    "resolution": "1080p",
    "person_generation": "allow_adult"
  },
  "visual_anchors": {
    "start_frame": "public/sobre-images/02-keyframes/KF-05.png",
    "end_frame": "public/sobre-images/02-keyframes/KF-06.png",
    "motion_lock_enforced": true
  },
  "cinematography": {
    "shot_type": "Medium rear-workstation shot widening to full architectural establishing shot",
    "lens_and_optics": "35mm cinema prime feel, T2.4, smooth expansion into balanced deep focus",
    "camera_path": "Continuous smooth wide diagonal pull-back along a motorized dolly rail at constant linear velocity connecting Start Frame to End Frame"
  },
  "physics_and_action": {
    "transition_mechanism": "Trajetória de Câmera (Wide Spatial Resolution Pull-Back)",
    "kinetic_timeline": [
      {
        "timestamp": "[00:00-00:03]",
        "motion": "Motorized dolly begins a smooth diagonal pull-back from the Start Frame; floating mascot initiates a gentle counter-rotation back toward the front axis while maintaining calm weightless hover."
      },
      {
        "timestamp": "[00:03-00:06]",
        "motion": "Continuous pull-back widens the spatial field smoothly as the seated subject re-enters naturally from the left side working with calm breathing and subtle typing micro-motion; depth of field expands steadily across foreground and rear planes."
      },
      {
        "timestamp": "[00:06-00:08]",
        "motion": "Camera settles cleanly into the full architectural End Frame establishing shot; floating mascot damps softly into serene idle hover on the right midground while full-tabletop specular reflections stabilize in equilibrium."
      }
    ]
  },
  "audio_domain": {
    "sfx": "SFX: Soft expansive air glide settling gently into quiet stillness with delicate fabric damping.",
    "ambient_noise": "Ambient noise: Balanced spacious dark studio room tone opening subtly as the frame widens.",
    "dialogue": "None"
  },
  "quality_control": {
    "negative_prompt": "no subtitles, no text overlays, no captions, floating text, warped packaging, visual drift, cuts, jump cut, morphing, flickering lights, distorted hands, shaky camera, rotated camera prop"
  }
}
```
