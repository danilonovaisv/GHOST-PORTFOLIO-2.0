---
name: character-sheet-prompt
description: Character sheet generation prompt for GPT-Image / API
type: reference
---

# Prompt de Geração do Character Sheet (Para GPT-Image / API)

## Layout da Folha
- **Fundo:** Neutro/limpo ou transparente
- **Poses de corpo inteiro (3):** Frente, perfil e 3/4 - destacando claramente os braços e membros tatuados
- **Close-ups expressivos (2):** Focando nos óculos, corte mullet e rosto

## Assuntos e Seções

### [Subject]
- Danilo Novais, head shot reference, natural expression
- Maintaining exact visual characteristics from reference imagery

### [Layout]
- Three-body-turnaround layout: front view, profile view, 3/4 view
- Clean neutral background or transparent
- All poses at consistent scale
- Arms and tattooed limbs clearly visible in each pose

### [Details & Inks]
- **Cabelo mullet:** Corte preciso com volume, textura e degradê nas laterais - deve ser idêntico em todas as visões
- **Óculos de grau:** Formato de armação exato, ponte, lentes e detalhes técnicos - nunca alterar ou espelhar
- **Tatuagens:** Cada uma com localização, estilo e elementos consistentes:
  - Braços (mangas, antebraços interno/externo)
  - Pescoço
  - Mãos
  - Tronco
  - Pernas
- **Figurino:** Peças com caimento, textura e cores principais consistentes

### [Style & Lighting]
- **Estilo visual:** Ilustração digital 2D ou render 3D estilizado
- **Iluminação:** Estúdio neutro, shadows suaves, sem contraste agressivo
- **Cor:** Paleta coerente - pele, cabelo, óculos, vestuário, tinta das tatuagens
- **Qualidade:** high ou max quality settings

## Consistência Absoluta
- As tatuagens, óculos de grau, cabelo mullet e figurino devem permanecer perfeitamente idênticos e proporcionais em todas as visões (frente, perfil, 3/4)
- Nenhum elemento pode ser espelhado ou alterado entre poses
- Todas as características faciais e corporais devem manter as proporções originais

## Parâmetros recomendados da API
- **size:** "1536x1024" (ou qualidade máxima suportada)
- **quality:** "high" ou "max"
- **background:** "opaque" ou "transparent" (conforme preferência do projeto)
- **model:** GPT Image 2.5 (preferência máxima); Seedream 5.0 ou Nano Banana 2.1 como alternativas

## Instruções técnicas
- Generar dois corpos sem cabeça (frente e costas) com mesma roupa/proporções observadas
- Composição local em HTML com originais incorporados e PNG: 8:3, cinza #808080, zonas 29/39/32
- Fotos apenas posicionadas e escaladas proporcionalmente - nunca encaixar foto inteira como padrão
- Verificar hashes iniciais dos rostos contra arquivos de originals/ no resultado