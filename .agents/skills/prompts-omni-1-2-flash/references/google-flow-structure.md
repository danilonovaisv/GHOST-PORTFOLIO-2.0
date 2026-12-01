---
name: google-flow-structure
description: Estrutura de prompts para Google Flow API e useapi.net — como organizar prompts de vídeo em múltiplas cenas, timecodes e continuity entre clipes.
---
# Estrutura Google Flow e useapi.net

## Visão Geral
O Google Flow (e useapi.net) usa um sistema de prompts estruturado em blocos para geração de vídeo contínuo. Cada prompt pode conter:

### Blocos Obrigatórios
1. **First Frame** — Define o quadro inicial do vídeo
2. **Last Frame** — Define o quadro final (para single-take contínuo)
3. **Ingredients** — Elementos que aparecem em múltiplas cenas (personagens, objetos consistentes)
4. **Scenes** — Lista de cenas individuais com timecodes

### Formato de Prompt
```json
{
  "first_frame": "DESCRIÇÃO DO QUADRO INICIAL",
  "last_frame": "DESCRIÇÃO DO QUADRO FINAL", 
  "ingredients": [
    {"name": "personagem", "desc": "descrição consistente"},
    {"name": "objeto", "desc": "descrição do objeto"}
  ],
  "scenes": [
    {
      "timecode": "0s-5s",
      "prompt": "PROMPT DA CENA 1",
      "camera": "MOVIMENTO",
      "audio": "MÚSICA/NARRACAO"
    },
    {
      "timecode": "5s-10s",
      "prompt": "PROMPT DA CENA 2",
      "camera": "MOVIMENTO",
      "audio": "MÚSICA/NARRACAO"
    }
  ]
}
```

### Tags Estruturais
- `<FIRST_FRAME>` — Must appear exactly once no prompt
- `<LAST_FRAME>` — Must appear exactly once no prompt
- `<IMAGE_REF_N>` — Pode aparecer múltiplas vezes para consistência
- `<TIMECODE_N>` — Marca de tempo para sequências (ex: `<TIMECODE_1>`, `<TIMECODE_2>`)

### Exemplo de Fluxo Completo
```json
{
  "first_frame": "Mulher de 30 anos, cabelo loxo, vestido branco, parado em estúdio",
  "last_frame": "Mesma pessoa sorridente, fundo gradualmente iluminado",
  "ingredients": [
    {"name": "mulher", "desc": "consistente em todas as cenas"}
  ],
  "scenes": [
    {
      "timecode": "0s-3s",
      "prompt": "Mulher andando pelo estúdio, câmera follow",
      "camera": "follow",
      "audio": "nenhum"
    },
    {
      "timecode": "3s-6s", 
      "prompt": "Mulher senta em cadeira, iluminação muda",
      "camera": "static",
      "audio": "voiceover: 'Bem-vindo ao nosso produto'"
    }
  ]
}
```