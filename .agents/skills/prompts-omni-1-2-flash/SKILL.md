---
name: prompts-omni-1-2-flash
description: Cria prompts otimizados para geração de vídeos utilizando o modelo Gemini Omni 1.2 Flash. Use quando o usuário solicitar criação de vídeos a partir de texto, imagens ou referência de personagem/cenário. Integra Progressive Disclosure para consumo eficiente de contexto e verificação via MCP. Trigger: "criar vídeo", "gerar vídeo", "prompt para vídeo", "video generation", "gemini omni video", "veo 3 video", "primeiro e último quadro", "frame interpolation", "consistencia de personagem video", "single take video", "transicao fluida video", "gerar prompt google flow".
---
# Prompts Omni 1.2 Flash

## 1. Propósito e Casos de Uso
Criação de prompts estruturados e otimizados para o modelo Gemini Omni 1.2 Flash (ou APIs compatíveis como useapi.net Google Flow). Suporta text-to-video, image-to-video, reference person/scene frames, first-last frame interpolation, continuous single-take video, video-to-video edits, e downloads de .mp4. Use quando o usuário pedir:
- "criar um vídeo sobre X"
- "gerar um vídeo a partir de esta imagem"
- "fazer um vídeo curto com esta descrição"
- "transformar esta referência de personagem em vídeo"
- "gerar prompt para Google Flow ou useapi.net"

Não usar para: tarefas de edição de vídeo tradicional, transcodificação, ou trabalho puramente de pós-produção.

## 2. Pré-requisitos e Ferramentas
- Chave API Google AI / GOOGLE_API_KEY ou USEAPI_TOKEN configurada
- Acesso ao Gemini Omni 1.2 Flash ou Google Flow API
- Conhecimento básico de estruturas de prompt para video (first/last frame, ingredients, scene descriptors)
- As skills `anthropic-skills:google-flow-scripting` e `anthropic-skills:google-flow-veo3-continuity` são recomendadas para fluxos avançados

## 3. Procedimento Passo a Passo (SOP)

### Etapa 1: Coleta de Requisitos
1. Identificar o tipo de geração: text-to-video, image-to-video, ou first-last frame interpolation
2. Coletar inputs obrigatórios:
   - Título/assunto do vídeo
   - Referência de personagem (se houver) — nome, características físicas, roupa
   - Referência de cenário — ambiente, iluminação, época
   - Duração alvo (em segundos)
   - Estilo visual — cinematico, anime, realistico, motion graphics
   - Áudio — narração desejada, música de fundo, vozes sintéticas
3. Verificar restrições: prefers-reduced-motion, conteúdo sensível, duração máxima

### Etapa 2: Estruturação do Prompt
1. Aplicar framework de Progressive Disclosure:
   - **Contexto inicial**: Cenário geral e objetivo do vídeo
   - **Personagens**: Descrição detalhada (apenas o necessário)
   - **Cenário**: Ambiente e iluminação
   - **Ação**: O que acontece no vídeo, movimentos de câmera
   - **Final**: Como o vídeo termina
2. Inserir tags estruturadas se necessário:
   - `<FIRST_FRAME>` / `<LAST_FRAME>` para interpolação
   - `<IMAGE_REF_N>` para referências de frames específicos
   - `<AUDIO_REF>` para áudio sincronizado

### Etapa 3: Chamada via MCP ou CLI
1. Usar a skill `anthropic-skills:google-flow-scripting` para planejar o projeto
2. Ou chamar diretamente a API:
   ```
   curl -X POST https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent \
     -H "Content-Type: application/json" \
     -d '{"contents":[{"role":"user","parts":[{"text": "<SEU_PROMPT_AQUI>"}]}]}'
   ```
3. Validar resposta: verificar se o retorno contém `video` ou `videoUri`

### Etapa 4: Pós-processamento (opcional)
1. Se usar useapi.net, baixar o .mp4 via endpoint fornecido
2. Se necessário, aplicar corte ou ajuste de duração com FFmpeg
3. Salvar metadados do prompt usado para referência futura

## 4. Regras Operacionais e Restrições (Guardrails)
- NUNCA armazenar ou exibir chaves API, tokens de acesso ou credenciais em outputs visíveis
- NUNCA gerar prompts para vídeos com conteúdo sexual explícito, violento gratuito ou que explore minors
- Sempre verificar `prefers-reduced-motion` antes de incluir animações complexas
- Limitador de duração: vídeos > 10s podem requerer modelos diferentes (Veo 3 em vez de Gemini Omni)
- Confirmar explicitamente com o usuário antes de gerar vídeos que contenham pessoas reais identificáveis
- O modelo pode retornar erros de "character consistency" — ter fallback de reescrever o prompt com descrições mais consistentes
- Não garantir fidelidade facial absoluta — o modelo gera interpretações artísticas, não réplicas exactas

## 5. Critérios de Conclusão (Definition of Done)
- Prompt gerado e salvo em arquivo .md com estrutura canônica
- Pelo menos 1 (um) teste de geração bem-sucedido registrado
- Estrutura de Progressive Disclosure aplicada corretamente
- Nenhuma credencial exposta nos outputs
- Usuário confirma visual/qualitativamente o resultado ou fornece feedback para iteração

## 6. Árvore de Diretórios Sugerida
```
.prompts-omni-1-2-flash/
├── SKILL.md (este arquivo)
├── references/
│   ├── gemini-omni-prompt-guide.md       # Referência oficial DeepMind
│   ├── google-flow-structure.md          # Estrutura de prompts Google Flow
│   └── video-prompt-templates.md         # Templates reutilizáveis
└── scripts/
    └── validate-prompt.js                # Validação básica de estrutura de prompt
```

## 7. Instruções Práticas de Teste e Validação
Teste invocando o agente com: "Crie um prompt para um vídeo de 10 segundos sobre um carro elétrico dirigindo em uma cidade futurista à noite, estilo cinematográfico com trilha sonora eletrônica".

Para validar:
1. O prompt gerado deve conter estrutura clara: contexto → personagem → cenário → ação → final
2. Deve incluir tags estruturadas quando houver referência de personagem/cenário
3. Must respeitar thema de reduced-motion se solicitado
4. O prompt deve ser compatível com Gemini Omni 1.2 Flash ou Google Flow API

### Exemplos de evals:
- **Eval 1**: "Vídeo de 5s de uma praia ao entardecer, estilo drone, sem áudio" → deve gerar prompt com tags de cenário e estilo
- **Eval 2**: "Personagem mulher, 30 anos, cabelo preto, vestido vermelho, caminhando em parque" → deve incluir descrição detalhada de personagem na estrutura
- **Eval 3**: "Prompt para vídeo com prefers-reduced-motion" → must não incluir animações complexas ou transições bruscas