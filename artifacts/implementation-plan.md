# Implementation Plan — Scrollytelling `/sobre` (Hero + About / Origem)

**Status:** Phase 1 (Audit) complete. Phase 2 (Motion & Springs) in progress. Phase 3 (Video Prompts) ready. Phase 4 (Frontend Architecture) pending.

---

## 1. Architecture Recommendation

**Recommended: Pre-rendered Single-Take Video + Scroll Scrub**

- **Why:** Blueprint explicitly states: "Não introduza renderização 3D em tempo real caso a experiência cinematográfica possa ser implementada de maneira mais eficiente com frames pré-renderizados." The video doc confirms Google Flow Ingredients to Video + Omni Extend workflow for continuous single-take generation.
- **How:** 6 pre-rendered MP4 clips (30s total), each 5s, controlled by bidirectional scroll scrub (mouse wheel desktop, touch scroll mobile).
- **Fallback:** Static image sequence (WebP/AVIF) if video fails to load; HTML fallback without animation preserves editorial content.

**Not Recommended:** Real-time 3D / Three.js/WebGL — introduces latency, memory pressure, and breaks the cinematic single-take illusion.

---

## 2. Deliverables

### 2.1 Artifacts Created
- `artifacts/ghost_ds_audit.md` — 19 findings across 6 categories (Token, Motion, Typography, Material, Preload, Z-Index, UX Mobile)
- `artifacts/ghost_ds_action_plan.md` — 6 phased refactor plan with checkpoints and quality gates (QG-01 through QG-15)
- `artifacts/token-migration-map.md` — Old → new variable mapping for CSS token unification

### 2.2 Documents to Create
- `artifacts/video-prompts/scene-00-presenca.md` — Scene 01 prompt
- `artifacts/video-prompts/scene-01-manifesto-ghost.md` — Scene 02 prompt
- `artifacts/video-prompts/scene-02-o-olhar.md` — Scene 03 prompt
- `artifacts/video-prompts/scene-03-do-traco-a-direcao.md` — Scene 04 prompt
- `artifacts/video-prompts/scene-05-o-invisivel.md` — Scene 05 prompt
- `artifacts/video-prompts/scene-06-convergencia.md` — Scene 06 prompt
- `artifacts/global-visual-consistency-bible.md` — Canonical locks: Ghost identity, palette, environment
- `artifacts/global-camera-continuity-spec.md` — Camera trajectory, velocity, focal length continuity across scenes

### 2.3 Documents to Update
- `public/sobre-images/sobre_scrollytelling_blueprint.md` — Reconcile with video doc; update keyframe paths; mark divergences
- `public/sobre-images/new-storytelling-video-sobre-portfolio.md` — Verify continuity; add first/last frame paths

### 2.4 Code Changes (Phase 2 only)
- `src/config/motion.ts` — Added `GHOST_SPRING_DEFAULT` and `GHOST_SPRING_MOMENTUM` (complete)
- Remaining phases pending user approval

---

## 3. Quality Gates (Must PASS before deployment)

| Gate | Command | Evidence |
|------|---------|----------|
| QG-01 | `pnpm typecheck` | 0 TypeScript errors |
| QG-02 | `pnpm lint` | 0 errors, zero raw `z-[nnn]` |
| QG-07 | Lighthouse / Axe-core | WCAG AA ≥ 4.5:1 contrast |
| QG-13 | `pnpm test:e2e tests/reduced-motion.spec.ts` | Reduced motion disables all continuous animation |
| QG-15 | `pnpm build` | Success; First Load JS < 180KB delta |

---

## 4. Six Scenes — Scroll Intervals & Video Parameters

| Cena | Interval (%) | Scroll | Clip | Duration | Ratio |
|------|-------------|--------|------|----------|-------|
| 01 — Presença | 0–16% | Hero (`clip-01`) | clip-01 | 5s | 16:9 |
| 02 — Manifesto Ghost | 16–33% | Hero (`clip-02`) | clip-02 | 5s | 16:9 |
| 03 — O Olhar | 33–50% | About (`clip-03`) | clip-03 | 5s | 16:9 |
| 04 — Do Traço à Direção | 50–67% | About (`clip-04`) | clip-04 | 5s | 16:9 |
| 05 — A Descoberta | 67–84% | About (`clip-05`) | clip-05 | 5s | 16:9 |
| 06 — Expansão com Propósito | 84–100% | About → Ponte (`clip-06`) | clip-06 | 5s | 16:9 |

**Continuity Constraint:** Scene N `last_frame` MUST = Scene N+1 `first_frame` (incremental chain). Never regenerate from scratch.

---

## 5. Canonical Visual Locks (Global Consistency Bible)

| Element | Locked Value |
|---------|------------|
| **Ghost Identity** | Translucent white fabric, black oval eyes, black headphones, magenta neon ring `#f501d3`, amber underside glow |
| **Color Palette** | Void Black `#040013`, Deep Neutral `#0b0d3a`, Brand Blue `#0048ff`, Ghost Cyan `#4fe6ff`, Soft White `#fcffff`, Magenta Accent `#f501d3` |
| **Environment** | Office studio: palmeira/neon azul, parede `DESIGN, NÃO É SÓ ESTÉTICA.`, mesa preta espelhada, livros `BRAND`/`CREATIVE DIRECTION`, caneca `IDEAS / PEOPLE / IMPACT`, luminária âmbar, monitor widescreen traseiro arte digital azul-ciano, Bearbrick cromado |
| **Camera** | Fixed 35mm full-frame cinematic lens, motion-controlled robotic rig, 24fps, eye-level or low-angle depending on scene |
| **Lighting** | Dark editorial studio, MacBook screen facial light, deep navy shadows, amber practical lights, magenta glow, realistic desk reflections |
| **Audio** | Continuous studio ambience, faint electronic hum, natural breathing, subtle fabric movement |

---

## 6. Six Video Prompts (Google Flow / Veo 3.1 Format)

Each prompt follows the Five-Part Formula: Cinematography + Subject Action + Lighting/Palette Lock + Photorealism + Audio + Negative Prompt.

### Scene 01: Presença
**Target:** Google Flow / Veo 3.1 | **Duration:** 5s | **Ratio:** 16:9

**First Frame:** `public/sobre-images/clip-01/KF-02.PNG` (frame master, plano médio frontal 16:9)

**Last Frame:** Danilo centered, Ghost at left terço, camera at start of slow axial dolly-in

**Interpolation Prompt:**
Cinematography: Smooth continuous axial dolly-in from master framing, locked 35mm T2.0 focal length, stabilized robotic dolly, cinematic 24fps cadence, eye-level perspective, natural depth of field.
Subject Action: Danilo already seated behind MacBook, looking directly into camera with subtle confident smile. Ghost floats at left terço (height of face/shoulder), gentle vertical idle hover, tissue oscillating slightly, magenta headphone ring illuminated, amber glow reflecting on books below.
Lighting/Palette Lock: Dark editorial studio, MacBook screen as dominant facial light, deep navy shadows, subtle blue neon accents, restrained amber practical lighting, realistic glossy desk reflections. Ghost tissue reflects blue `#0048ff` / cyan `#4fe6ff`, magenta ring `#f501d3` remains nítido.
Photorealism: Photorealistic cinematic, subtle motion blur on ghost tissue, realistic glossy reflections, natural camera movement without micro-jitter.
Audio: Quiet room tone, faint electronic hum, natural breathing, subtle fabric movement. No dialogue or music.

**Negative Prompt:** cuts, jump cuts, morphing, color shift, altered accessories, distorted text, extra limbs, blurry, flicker, camera shake, exposure flicker, identity drift

**Continuity Check:** This frame serves as Scene 01's start and Scene 02's end reference for Ghost position (left terço) and camera initiation (dolly-in start).

---

### Scene 02: Manifesto Ghost
**Target:** Google Flow / Veo 3.1 | **Duration:** 5s | **Ratio:** 16:9

**First Frame:** Scene 01 last frame (Danilo + Ghost at left, camera mid-dolly-in)

**Last Frame:** Camera leftward orbit complete, manifesto wall in view, Ghost peeking over Danilo's shoulder

**Interpolation Prompt:**
Cinematography: From dolly-in, transition to smooth lateral orbit + pan left ~28°–35°, approximating Danilo's left side, bringing into focus the wall panel `DESIGN, NÃO É SÓ ESTÉTICA.` with list `ESTRATÉGIA / IDEIAS / PESSOAS / TECNOLOGIA / RESULTADOS`. Rack focus connects MacBook glow to wall.
Subject Action: Ghost slides gently by air from left to center-esquerda, inclining subtly over MacBook's right shoulder, spying screen alongside Danilo — the "invisible co-creator" gaze.
Lighting/Palette Lock: Preserve dark blue environment, MacBook illumination reflecting on Danilo's face, amber practical lights, magenta glow `#f501d3` on headphone, realistic reflections on wall panel and MacBook surface.
Photorealism: Same 35mm cinematic lens, motion-controlled rig, curved trajectory, continuous velocity, natural depth of field, stabilized horizon.
Audio: Uninterrupted room tone, faint electronic hum, subtle natural keyboard sounds. No dialogue or music.

**Negative Prompt:** cuts, fades, camera reset, camera shake, jitter, focus hunting, object relocation, identity drift, subtitles, text overlays

**Continuity Check:** Ghost position transitions from left terço (Scene 01) to center-esquerda peeking over shoulder (Scene 02). Camera moves from dolly-in to lateral orbit. Wall panel `DESIGN, NÃO É SÓ ESTÉTICA.` becomes visible — the visual realization of the copy "You don't see everything I do, but you feel when it works."

---

### Scene 03: O Olhar Antes da Técnica
**Target:** Google Flow / Veo 3.1 | **Duration:** 5s | **Ratio:** 16:9

**First Frame:** Scene 02 last frame (camera leftward orbit, Ghost peeking over shoulder, manifesto wall visible)

**Last Frame:** Vintage camera on desk, books BRAND/CRATIVE DIRECTION in foreground, Ghost riente to lens

**Interpolation Prompt:**
Cinematography: Continuous tilt-down + slow dolly-in descending in curved arc to first-plano esquerdo da mesa preta brilhante. Depth of field narrow (50mm T1.5), Danilo in soft bokeh background, surgical focus on vintage camera and books.
Subject Action: Ghost descends floating from shoulder level to rente à mesa no plano médio-esquerdo, atrás e levemente acima da câmera vintage. Inclina a cabeça para inspecionar a lente e as livros, banhando topo da câmera e lombada BRAND com brilho âmbar quente inferior e reflexo magenta `#f501d3` do fone.
Lighting/Palette Lock: Câmera analógica preta + lombadas BRAND e CRATIVE DIRECTION refletidas com nitidez na superfície escura da mesa sob luz azul `#0048ff`. Ghost's amber glow softly illuminates book edges; magenta ring reflects on glass.
Photorealism: Analog camera texture, lens subtle vignette, book spines visible, metallic Bearbrick reflection control, depth-of-field transition from background to foreground focus.
Audio: Continuous studio ambience and distant keyboard activity. No dialogue or music.

**Negative Prompt:** cuts, camera shake, micro-jitter, focus pumping, geometry warping, changing book titles, subtitles, text overlays, identity drift

**Continuity Check:** Camera transitions from leftward orbit (Scene 02) to tilt-down (Scene 03). Ghost moves from peeking over shoulder to descending to desk. Vintage camera and books BRAND/CRATIVE DIRECTION enter foreground — literal translation of "Before the technique, the gaze."

---

### Scene 04: Do Traço à Direção
**Target:** Google Flow / Veo 3.1 | **Duration:** 5s | **Ratio:** 16:9

**First Frame:** Scene 03 last frame (vintage camera + books foreground, Ghost riente to lens, low-angle tilt-down)

**Last Frame:** Black mug IDEAS/PEOPLE/IMPACT, smartphone, pen holder in foreground, camera low-angle truck right

**Interpolation Prompt:**
Cinematography: Maintaining low-angle camera rente à mesa espelhada, executa *low-angle lateral tracking shot (truck right)* contínuo da esquerda para a direita. Câmera desliza suavemente pela frente do MacBook prata aberto (mostrando as mãos de Danilo trabalhando e o reflexo frio na mesa) até enquadrar o primeiro plano direito: caneca preta `IDEAS / PEOPLE / IMPACT`, smartphone/bloco e porta-canetas preto com canetas/marcadores.
Subject Action: Ghost acompanha o *truck right* deslizando fluidamente pelo ar em paralelo ao movimento da câmera, atravessando por trás do MacBook e de Danilo até parar pairando logo acima e atrás do porta-canetas e da caneca `IDEAS PEOPLE IMPACT` — inclinando-se suavemente sobre as canetas como o impulso invisível que transforma rabisco em direção coletiva.
Lighting/Palette Lock: Caneca `IDEAS PEOPLE IMPACT`, porta-canetas com ferramentas de traço/esboço e bloco/smartphone sob luz mista âmbar + azul elétrico. Ghost's magenta ring reflects on Bearbrick below; amber glow projected on black mug surface.
Photorealism: Reflective black desk surface, smartphone and pen holder materials, metal pen tips, blurred macro background of Danilo's hands on MacBook, depth-of-field fall-off from caneca to background.
Audio: Uninterrupted studio ambience, quiet electronics and natural keyboard activity. No dialogue or music.

**Negative Prompt:** cuts, scene restart, camera shake, jitter, sudden stopping, unnatural hand movements, object deformation, brightness changes, subtitles, text overlays

**Continuity Check:** Camera transitions from tilt-down (Scene 03) to low-angle truck right (Scene 04). Ghost moves from desk position to central traversal. Canica `IDEAS PEOPLE IMPACT` and porta-canetas enter foreground — visual anchor for "From the sketch on paper to the direction of great brands."

---

### Scene 05: A Descoberta do Invisível
**Target:** Google Flow / Veo 3.1 | **Duration:** 5s | **Ratio:** 16:9

**First Frame:** Scene 04 last frame (caneca + porta-canetas + bloco foreground, camera rising, Ghost traversing)

**Last Frame:** Mural GOOD IDEAS BETTER RESULTS + monitor traseiro + luminária + Bearbrick, Ghost rising between them

**Interpolation Prompt:**
Cinematography: From first-plano direito, a câmera sobe em um *continuous pedestal-up + gentle push-in*, executando *rack focus* progressivo do porta-canetas (que sai por baixo em *bokeh*) para a parede de referências e a estação traseira à direita: o mural fotográfico com o pôster `GOOD IDEAS BETTER RESULTS`, a luminária pendente de luz âmbar, a estátua cromada Bearbrick e o monitor widescreen traseiro com a arte digital azul-ciano.
Subject Action: O Ghost sobe em voo diagonal suave acompanhando o *pedestal-up*, flutuando até o espaço entre a luminária pendente e o monitor widescreen traseiro. Gira levemente o corpo de frente para o mural e o monitor como um curador silencioso orquestrando o ritmo visual, enquanto seu anel magenta `#f501d3` reflete na superfície cromada do Bearbrick abaixo.
Lighting/Palette Lock: Mural `GOOD IDEAS BETTER RESULTS` + luminária de luz âmbar + reflexos cromados na estátua Bearbrick + monitor iluminado pela faixa LED azul `#0048ff`. Ghost's amber glow and magenta ring maintain exact hue and intensity.
Photorealism: Large-format wall poster detail, chrome Bearbrick reflectivity, monitor LED glow gradient, ambient occlusion on desk tools, subtle lens flare from overhead lights controlled.
Audio: Continuous studio ambience and distant keyboard activity. No dialogue or music.

**Negative Prompt:** cuts, camera reset, abrupt framing changes, shake, tremor, micro-jitter, lighting flicker, monitor redesign, geometry changes, subtitles, text overlays

**Continuity Check:** Camera transitions from truck right (Scene 04) to pedestal-up (Scene 05). Ghost moves from caneca position to rising between monitor and lamp. Mural `GOOD IDEAS BETTER RESULTS` and monitor with blue LED `#0048ff` appear — the architectural pivot from "tools/method" to "structure/inspiration."

---

### Scene 06: Expansão com Propósito
**Target:** Google Flow / Veo 3.1 | **Duration:** 5s | **Ratio:** 16:9

**First Frame:** Scene 05 last frame (mural + monitor + luminária + Bearbrick, Ghost between them, camera ascending)

**Last Frame:** Full wide studio composition — Danilo centered at MacBook, studio elements converged, Ghost returns to left side

**Interpolation Prompt:**
Cinematography: A partir do monitor traseiro e do mural do Momento 05, a câmera executa um *continuous diagonal pull-back + gentle orbit back to center*, recuando suavemente até restabelecer o plano amplo arquitetural do escritório inteiro — fechando o ciclo espacial sem nenhum corte. Todos os elementos visitados (parede manifesto, câmera vintage + livros, Danilo no MacBook, caneca + porta-canetas, mural + monitor traseiro de IA/motion) agora convivem em equilíbrio completo.
Subject Action: Enquanto a câmera recua em *pull-back*, o Ghost descreve um arco amplo e gracioso pelo ar a partir do monitor traseiro, retornando suavemente para flutuar ao lado esquerdo de Danilo (ligeiramente mais próximo dele do que no frame inicial, em gesto de unidade e sintonia). Seu brilho âmbar inferior e o anel magenta `#f501d3` estabilizam em *idle hover* sereno, fechando o arco e preparando a transição natural para a seção seguinte (`O Que Eu Faço`).
Lighting/Palette: Preserve dark editorial lighting, MacBook facial illumination, deep navy shadows, warm amber practical lights, subtle magenta accents and realistic desk reflections. All previously established lighting positions remain fixed.
Photorealism: Full studio composition, all 6 visited areas in frame, depth-of-field balanced to keep Danilo sharp while background elements have gentle fall-off. Ghost's subtle living movement through final frame.
Audio: Continuous studio room tone, keyboard sounds and electronic ambience. No audio fade or dramatic closing effect.

**Negative Prompt:** cuts, fades, freeze frame, camera shake, jitter, abrupt stopping, teleportation, artificial zoom, duplicated characters, scene reconstruction, subtitles, text overlays

**Continuity Check:** This is the convergence frame — Scene 06's last_frame becomes the reference for any follow-up section (`O Que Eu Faço`). Ghost returns to Danilo's left side (closer than initial frame). Full wide composition achieves the "perceptually indistinguishable from a single uninterrupted physical camera recording" goal.

---

## 7. Production Workflow

1. **Generate Scene 01** in Google Flow using first/last frame assets from `public/sobre-images/clip-01/KF-02.PNG`
2. **Validate Scene 01** against continuity checklist (ghost position, camera start, lighting)
3. **Extend with Scene 02 prompt** — inherit exact camera position/orientation/velocity from Scene 01 last frame
4. **Validate continuity** between Scene 01 last → Scene 02 first (no cuts, position continuity, velocity continuity)
5. **Repeat steps 3–4** for Scenes 03–06
6. **Export accumulated video** (30s total, no cuts, single-take perception)
7. **Implement scroll scrub** in frontend: bidirectional control of 6 video clips with JS/GSAP
8. **Test reduced motion** fallback — disable all animation per QG-13
9. **Final quality gate validation** (QG-01 through QG-15)

---

## 8. Pending Decisions (User Approval Needed)

- ✅ Phase 2 motion config (motion.ts) — complete, ready to proceed
- ⏳ Phase 3 video prompt generation — ready for user review
- ⏳ Phase 4 frontend architecture (scroll engine, video player, responsive art direction) — pending
- ⏳ Phase 5 media processing (FFmpeg commands for format conversion, compression, variants) — pending
- ⏳ Phase 6 documentation reconciliation — pending

**Next:** Please review the 6 video prompts above and confirm approval to proceed with Phase 3 (prompt finalization and artifact generation) and Phase 4 (frontend architecture design).