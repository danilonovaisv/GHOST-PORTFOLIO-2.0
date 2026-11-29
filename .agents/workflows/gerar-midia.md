---
description: Fluxo guiado de geração de imagem (Imagen 4 / Nano Banana), vídeo Veo 3.1 com aprovação visual de keyframes e extração de frames via MCP google-flow-media
---

# Workflow: Gerar Mídia (`/gerar-midia`)

Este workflow orquestra a criação de ativos visuais (imagens estáticas, vídeos single-take no Veo 3.1 e sequências de frames para animações web) utilizando o servidor MCP `google-flow-media` e as regras da skill `.agents/skills/google-flow-veo3-continuity/SKILL.md`.

## Pré-requisitos
- Servidor MCP `google-flow-media` ativo e credencial configurada via variável de ambiente (`GEMINI_API_KEY` ou ADC Vertex AI via `GOOGLE_CLOUD_PROJECT`).
- Ler `.agents/skills/google-flow-veo3-continuity/SKILL.md` antes de redigir prompts.

---

## Etapa 1 — Briefing Visual e Definição de Escopo

Antes de chamar qualquer ferramenta paga, colete ou confirme com o usuário:
1. **Tipo de entrega:**
   - `imagem`: asset estático único (`generate_image`).
   - `video`: vídeo single-take Text-to-Video ou First+Last Frame (`generate_video_veo`).
   - `sequencia`: vídeo + extração de frames sequenciais `.webp`/`.jpg` para scroll-scrub / canvas (`extract_video_frames`).
2. **Especificação técnica:** `aspect_ratio` (`16:9`, `9:16`, `1:1`, etc.), `duration_seconds` (`4`, `6` ou `8`), modo (`fast_mode=true` para rascunho ou `false` para master), e `fps` de extração (se aplicável).
3. **Identidade & Paleta:** defina os handles canônicos (`@Personagem`, `@Cenario`, `@Produto`, ou `@GhostMascot` / `@CreativeLead` / `@GhostStudio`) e a paleta Ghost System (`#040013`, `#0048ff`, `#4fe6ff`, `#f501d3`).

---

## Etapa 2 — Geração de Keyframes Primeiro (`public/assets/keyframes/`)

> **Regra:** Para vídeos com continuidade controlada, gere e valide os stills **antes** de renderizar no Veo 3.1.

1. Gere o quadro inicial (`first_frame`) e o quadro final (`last_frame`) usando a tool MCP `generate_image`:
   - Salve em `public/assets/keyframes/<slug>-first.png` e `public/assets/keyframes/<slug>-last.png`.
   - Para sequências multi-cena, encadeie: `last_frame` da Cena `N` torna-se o `first_frame` da Cena `N+1`.
2. Se o usuário pediu apenas **imagem estática**, salve no destino acordado e encerre após inspeção.

---

## Etapa 3 — Gate Obrigatório de Aprovação Visual (Artifact)

> [!IMPORTANT]
> **PARE E SOLICITE APROVAÇÃO VISUAL** antes de executar qualquer chamada paga do Veo 3.1.

1. Apresente os caminhos/previews dos keyframes gerados em `public/assets/keyframes/` e o prompt de 5 partes + `negative_prompt` planejados (idealmente em um Artifact de revisão ou checklist visual).
2. Aguarde confirmação explícita do usuário para prosseguir com a renderização de vídeo (`generate_video_veo`).

---

## Etapa 4 — Renderização Veo 3.1 e Extração Opcional de Frames

Somente após a aprovação na Etapa 3:

1. **Renderizar Vídeo (`generate_video_veo`):**
   - Aplique a **Fórmula de 5 Partes** (Câmera + Ação + Continuidade de Luz/Paleta + Óptica/Fotorrealismo + `[Áudio/SFX]`) sem códigos hex literais ou nomes próprios reais.
   - Inclua o `negative_prompt` obrigatório bloqueando cortes, morphing, texto e tremor.
   - Passe `first_frame_path` e `last_frame_path` (quando interpolação) e salve em `public/assets/videos/<slug>.mp4`.
2. **Extrair Frames Web (Opcional, se solicitado no Briefing):**
   - Chame `extract_video_frames` apontando para `public/assets/videos/<slug>.mp4`.
   - Defina `fps` (ex.: `24` ou `15`), `format="webp"` e `output_dir="public/assets/frames/<slug>"`.
   - Resultado: `frame_001.webp`, `frame_002.webp`, ... prontos para consumo em canvas/scroll scrub.
3. **Checklist Final:**
   - Confirme existência do `.mp4` e dos frames no disco.
   - Lembre que arquivos em `public/assets/keyframes/`, `public/assets/videos/` e `public/assets/frames/` são ignorados por padrão no `.gitignore` para evitar bloat no repositório até upload para CDN/R2.
