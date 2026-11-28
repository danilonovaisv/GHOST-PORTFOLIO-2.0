---
name: dani-character-sheet-prompt
description: Complete prompt for generating Danilo Novais character sheet
type: reference
---

# Prompt de Geração do Character Sheet - Danilo Novais

## Contexto e Referências
- **Referência prioritária:** `PORTFOLIO-MULLETS.jpeg` (corte mullet, óculos, figurino)
- **Outras referências:** `danilo.HEIC`, `danilo-1.HEIC`, `danilo-2.HEIC`, `IMG_3948.heic` a `IMG_3952.heic` (anatomia facial, biotipo, tatuagens)
- **Personagem:** Danilo Novais, Head of Creation & Senior Creative Diretor

## Layout da Folha de Modelo

### Composição Principal (Widescreen Horizontal)
- **Resolução:** 1536x1024 (3:2 aspect ratio) ou similar horizontal
- **Fundo:** Cinza neutro #E5E5E5 ou branco limpo
- **Turnaround em 3 poses de corpo inteiro:**
  1. **Frente** - rosto virado para câmera, braços ligeiramente afastados do tronco
  2. **Perfil lateral** - vista de lado, mostrando a lateral do mullet e orelha/óculos
  3. **3/4 view** - ângulo diagonal, destacando a profundidade do corte e a trama das tatuagens

### Close-ups Expressivos (2 posições)
- **Close-up 1:** Foco nos óculos de grau - armação, ponte, lentes e como assentam no rosto
- **Close-up 2:** Foco no corte mullet - textura, volume, degradê nas laterais e finalização

### Elementos Destacados em Cada Pose
- **Braços e membros tatuados:** Deve-se ver claramente a localização, estilo e elementos das tatuagens em cada ângulo
- **Figurino:** Peças com caimento, textura e cores principais visíveis e consistentes
- **Óculos de grau:** Nunca devem ser alterados ou espelhados entre poses - formato e posição exatos

## Consistência Mandatória (Critical)
- O **corte mullet** deve ser estritamente idêntico em todas as poses (frente, perfil, 3/4) - volume, textura e degradê nas laterais
- A **armação dos óculos** deve manter o formato exato, cor/material, espessura e caimento no rosto em todas as visualizações
- As **tatuagens** em suas posições anatômicas exatas (braços, mãos, pescoço, etc.) devem ser consistentes em todos os ângulos
- O **figurino** deve manter as mesmas peças, caimento e paleta de cores em todas as poses
- Nenhum elemento pode ser espelhado, alterado de cor ou proportionalmente distorcido entre as diferentes views

## Paleta de Cores e Materiais
- **Pele:** Tom neutro, textura natural
- **Cabelo (mullet):** Tonalidade escura com degradê nas laterais, textura diferenciada
- **Armação dos óculos:** Cor/material específico da referência PORTFOLIO-MULLETS.jpeg
- **Vestuário:** Cores e tecidos da paleta do projeto (Void Black `#040013`, Deep Neutral `#0b0d3a`, Brand Blue `#0048ff`, Ghost Cyan `#4fe6ff`)
- **Tinta das tatuagens:** Preto sólido com sombreamento em degradê, possível toque de cinza/lavagem

## Parâmetros Técnicos da API
```json
{
  "model": "gpt-image-1",  // ou gpt-image-2 dependendo da disponibilidade
  "prompt": "[prompt completo abaixo]",
  "size": "1536x1024",
  "quality": "high",
  "background": "opaque",
  "style": "naturalistic"
}
```

## Prompt Exato para Geração

```
Character model sheet of Danilo Novais, creative director, turnaround sheet.

LAYOUT: Three full-body turns: front view, profile lateral view, 3/4 view angle. Clean neutral gray background #E5E5E5. All poses at consistent scale.

[SUBJECT] Danilo Novais, adult male, distinctive mullet haircut, wearing glasses, casual creative professional attire.

[HAIR] Mullet haircut with precise volume, textured layers, graduated shorter sides, longer back. Dark tone with natural gradient fade on sides. This haircut must be identical in all three poses.

[GLASSES] Glasses with exact frame design from reference. Frame style, bridge, lens shape and thickness must remain identical across all views. Never change or mirror the glasses between poses.

[BODY ART] Tattoos on neck, arms (both inner and outer forearms), hands, and torso. Style: [define based on reference - traditional/blackwork/fineline etc.]. Each tattoo in its exact anatomical position must be consistent in all poses.

[COSTUME] Casual creative professional outfit. Specific style, cut, texture and colors from reference. Must remain identical in all views.

[STYLE] Illustration digital 2D, concept art style, neutral studio lighting, no harsh contrasts. High detail, crisp lines.

[CONSISTENCY RULE] The mullet haircut, glasses frame, tattoo positions and body art, and costume must be strictly identical in all three body poses. No variations, no mirroring, no color shifts between views.

Technical specifications: widescreen horizontal format, 1536x1024 resolution, high quality output.
```

## Instruções de Execução

### Via API OpenAI (quando disponível)
```python
import openai
client = openai.OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

response = client.images.generate(
    model="gpt-image-1",
    prompt="""
    Character model sheet of Danilo Novais, creative director, turnaround sheet.
    THREE full-body turns: front view, profile lateral view, 3/4 view angle.
    Clean neutral gray background.
    Distinctive mullet haircut, wearing glasses, casual creative professional attire.
    Tattoos on neck, arms and hands.
    MUST be identical in all three poses: mullet, glasses, tattoos, costume.
    widescreen horizontal format, 1536x1024 resolution, high quality.
    """,
    size="1536x1024",
    quality="high",
    background="opaque"
)
image_url = response.data[0].url
```

### Via Script Python (download e salvamento)
```python
import requests
import os

response = requests.get(image_url)
os.makedirs("DAN-CHARACTER", exist_ok=True)
with open("DAN-CHARACTER/DAN_CHARACTER_SHEET.png", "wb") as f:
    f.write(response.content)
```

## Entrega Final
- **Arquivo gerado:** `DAN-CHARACTER/DAN_CHARACTER_SHEET.png`
- **Prompt usado:** Conforme acima, com todas as âncoras de identidade especificadas
- **Verificação:** Hashes dos rostos originais comparados contra o resultado; se diverirem, não entregar como íntegro