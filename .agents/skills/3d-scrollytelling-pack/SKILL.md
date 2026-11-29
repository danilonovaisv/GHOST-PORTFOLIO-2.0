---
name: 3d-scrollytelling-website-builder
description: Arquitetura completa para criar sites 3D interativos e landing pages com scrollytelling cinematografico, combinando duas abordagens: (1) Three.js/WebGL real-time + MCP de midia generativa (Claude Code / Fable 5.2 + Higgsfield MCP) e (2) Pipeline de frame-scrubbing em WebP/MP4 + Scroll Binding nativo (Video flipbook).
---
# Construtor de Sites 3D Animados & Scrollytelling (Arquitetura Híbrida)

Esta skill orquestra a criação de experiências cinematográficas para web através de agentes de IDE (Claude Code, Cursor). Ela oferece duas vias arquitetônicas distintas dependendo do objetivo:

## Via 1: "Scroll Cinema" (Video Frame-Scrubbing)
**Ideal para:** Efeitos visuais hiper-realistas criados por IA de vídeo (Kling, Veo) amarrados ao scroll do mouse. O visitante "controla" a passagem do vídeo.

1. **Jornada Visual**: Defina o ponto A (ex: tênis desmontado) e Ponto B (tênis montado).
2. **Geração**:
   - Gere o Frame A.
   - Gere o Frame B usando A como referência estrita.
   - Gere a transição de vídeo (4 a 6 segundos).
3. **Pipeline FFmpeg (Obrigatório)**:
   O vídeo DEVE ter todos os frames transformados em keyframes (`keyint=1`), senão o scroll vai engasgar.
   ```bash
   ffmpeg -y -i raw.mp4 -vf "minterpolate=fps=60" -c:v libx264 -crf 16 interp.mp4
   ffmpeg -y -i interp.mp4 -vf "scale=1920:-2:flags=lanczos" -c:v libx264 -x264-params keyint=1:min-keyint=1:scenecut=0 -g 1 -crf 18 -pix_fmt yuv420p -movflags +faststart -an hero.mp4
   ```
4. **Binding de Scroll**:
   Mapeie a porcentagem de scroll do container na variável `video.currentTime = progresso * duracao`.

## Via 2: "Real 3D" (Three.js / React Three Fiber + IA Generativa)
**Ideal para:** Modelos que precisam ser orbitados, customizados (trocar cores) e mecanicamente interativos (ex: console jogável, relógio com hora real).

1. **Design Board**: Sempre comece pedindo um Design Board estático ("gpt_image_2_6") antes de codar. 
2. **Desenvolvimento 3D (Fable 5.2)**: 
   - Codifique os elementos em `three.js` ou `@react-three/fiber`. 
   - A física, iluminação e interações (onClick, rotação, zoom) acontecem no código webGL.
3. **Media Híbrida**: 
   - Complemente a página com assets 2D ou vídeos (gerados via Higgsfield) que seguem a mesma direção de arte do 3D codificado.

## Dicas para o Agente:
- Ao rodar a **Via 1**, nunca esqueça a tela de `loading` (preload obrigatório), ou o usuário verá tela preta.
- Ao rodar a **Via 2**, separe a lógica da cena 3D dos componentes de UI (Tailwind) para não perder o controle do layout de página.
