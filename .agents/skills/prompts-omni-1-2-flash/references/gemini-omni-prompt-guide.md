---
name: gemini-omni-prompt-guide
description: Guia oficial de prompts para o modelo Gemini Omni (DeepMind). Contém estruturas recomendadas, tags suportadas e melhores práticas para text-to-video, image-to-video e first-last frame interpolation.
---
# Gemini Omni Prompt Guide (DeepMind)

## Estrutura de Prompt Canônica
Todo prompt para Gemini Omni deve seguir esta progresive disclosure:

### 1. Contexto Inicial
- Cenário geral
- Objetivo do vídeo
- Duração estimada
- Estilo visual

### 2. Personagens (opcional)
- Aparência física
- Roupas
- Expressões faciais
- Movimentos característicos
- **Tag**: `<IMAGE_REF_N>` para referências de frames específicos

### 3. Cenário
- Ambiente (interior/exterior)
- Iluminação (horário do dia, tipo de luz)
- Posicionamento da câmera
- Elementos de fundo

### 4. Ação e Movimento
- O que acontece frame a frame
- Movimentos de câmera (pan, tilt, zoom)
- Transições entre cenas
- **Tags**: `<FIRST_FRAME>`, `<LAST_FRAME>` para interpolação

### 5. Áudio e Som
- Narração ou diálogos
- Música de fundo
- Efeitos sonoros
- **Tag**: `<AUDIO_REF>` para áudio sincronizado

### 6. Finalização
- Como o vídeo termina
- Efeito de fade out ou corte abrupto
- Créditos ou logo final

## Tags Suportadas
- `<FIRST_FRAME>` — Define o quadro inicial para interpolação first-last
- `<LAST_FRAME>` — Define o quadro final para interpolação first-last
- `<IMAGE_REF_N>` — Referência a um frame específico (N=1,2,3...)
- `<AUDIO_REF>` — Referência a áudio de entrada
- `<STYLE>` — Estilo visual (cinematico, anime, realistico, motion-graphics)
- `<CAMERA>` — Movimento da câmera (push, pull, orbit, hand-held)
- `<MUSIC>` — Referência a pista de música
- `<SFX>` — Efeitos sonoros específicos

## Exemplo Completo
```markdown
# Prompt para Gemini Omni 1.2 Flash

## Contexto
Um vídeo de 8 segundos mostrando um café sendo preparado em uma cafeteria moderna, estilo time-lapse acelerado.

## Personagem
Barista com jaleco branco, cabelo preso, mãos habilidosas movendo a máquina de espresso.

## Cenário
Cafeteria minimalista, iluminação natural pela manhã, mostruário com grãos de café visíveis.

## Ação
1. Barista moe os grãos (close-up das mãos)
2. Water pump ativa (fluxo de água)
3. Expressão de café gets pullada (stream escorrendo)
4. Xícara preenchida (ângulo wide)
5. Barista entrega xícara ao cliente

## Finalização
Fade out na xícara sendo segurada, logo da cafeteria aparece no canto.

## Tags
<STYLE>cinematico</STYLE>
<CAMERA>orbit lento</CAMERA>
<MUSIC>jazz suave instrumental</MUSIC>
```