# Prompt para Gemini Analisar Video Production Pack e Gerar Prompts Google Flow

## Contexto
Você irá analisar o arquivo `Sobre Video Production Pack.md` documentando produção single-take de 6 clipes (0-100%) para o projeto portfoliodanilo.com - portfolio de creative direction de Danilo Novais. O personagem principal é o Ghost (fantasma de tecido branco com características específicas).

## Tarefa
Analisar completamente o arquivo de referência e gerar, para cada um dos 6 clipes, um prompt estruturado para Google Flow que:
1. Utilize o frame inicial e frame final de cada cena (KF-00 a KF-01, KF-01 a KF-02, ..., KF-05 a KF-06)
2. Garanta vídeos contínuos, sem mudar, respeitando a fidelidade dos frames
3. Não inclua nenhum texto nas cenas
4. Não inclua nenhum som nas cenas
5. Mantenha consistência visual em todos os 6 clipes (Ghost, Danilo, ambiente, iluminação)
6. Use a paleta de cores coerente: void-black #040013, electric blue #0048ff, cyan #4fe6ff, amber/warm tones

## Personagem Ghost - Especificações Imediatas (OBRIGATÓRIAS)
- **Tipo:** Fantasma de tecido branco texturizado translúcido
- **Olhos:** Dois olhos ovais pretos verticais
- **Fones:** Over-ear pretos com anel neon magenta brilhante (#f501d3) na lateral externa
- **Luz:** Luz âmbar dourada quente emanando por baixo da barra ondulada do tecido
- **NUNCA:** Alterar cor para laranja translúcido, remover headphones

## Ambiente Office - Detalhes Críticos
- **Cenário:** Escritório escuro, mesa preta altamente reflexiva
- **Danilo:** Blazer azul-marinho, camiseta branca, óculos, diante de MacBook prata aberto
- **Parede esquerda:** Painel "DESIGN, NÃO É SÓ ESTÉTICA." com tags ESTRATÉGIA / IDEIAS / PESSOAS / TECNOLOGIA / RESULTADOS
- **Luminária:** Pendente âmbar
- **Monitor:** Widescreen azul
- **Bearbrick:** Cromado (fundo)

## Negative Prompt Global (OBRIGATÓRIO em todos clipes)
cuts, jump cut, fade to black, scene change, ghost turning orange, missing headphones, morphing face, shaky handheld camera, fast whip pan, flickering lights, distorted hands, extra text overlays, watermarks, heavy motion blur

## Estrutura de Output Por Clipe
Para cada um dos 6 clipes, gerar JSON com:
- clip: "clip-01" a "clip-06"
- start_frame: "KF-00" a "KF-05"
- end_frame: "KF-01" a "KF-06"
- duration_seconds: 5
- aspect_ratio: "16:9"
- main_prompt: [prompt principal calibrado para Google Flow]
- camera_movement_prompt: [prompt de movimento de câmera e ação do Ghost]
- negative_prompt: "cuts, jump cut, fade to black, scene change, ghost turning orange, missing headphones, morphing face, shaky handheld camera, fast whip pan, flickering lights, distorted hands, extra text overlays, watermarks, heavy motion blur"
- seed: opcional - para consistência entre clipes
- confidence: "alta - baseada em referências confirmadas"

## Critérios de Sucesso (OBRIGATÓRIOS)
- ✅ Todos os 6 clipes gerados com prompts consistentes
- ✅ Personagem Ghost idêntico em todos os frames (cor, acessórios, iluminação)
- ✅ Ambiente office mantido fiel (props, parede, móveis, iluminação)
- ✅ Paleta de cores coerente (void-black, electric blue, cyan, amber)
- ✅ Movimento de câmera fluido (single-take, zero cuts)
- ✅ Formato 16:9 otimizado para Google Flow
- ✅ Nenhum texto nas cenas
- ✅ Nenhum som nas cenas

## Pontos de Atenção Específicos
- NÃO permitir que o Ghost mude de cor (white/transparent → orange é proibido)
- Headphones magenta #f501d3 NUNCA devem desaparecer ou mudar
- Luz âmbar debaixo da barra do tecido deve permanecer visível
- A parede "DESIGN, NÃO É SÓ ESTÉTICA." deve ser legível em todos clipes
- Movimentos de câmera devem ser sempre suaves (gimbal, slider, orbital - nunca hand-held shaky)
- Videos devem ser contínuos, respeitando a fidelidade dos frames inicial e final
- Cada transição entre clipes deve ser imperceptível (single-take)

## Instruções Finais
Baseie sua análise exclusivamente no arquivo `Sobre Video Production Pack.md`. Se o arquivo não estiver disponível ou estiver incompleto, indique claramente quais informações estão faltando e quais suposições você está fazendo. Gere prompts otimizados especificamente para o Google Flow, considerando suas características de geração de vídeo contínuo e fidelidade de frame.

Retorne APENAS o JSON estruturado para os 6 clipes, sem introduções, explicações ou texto adicional fora do formato JSON solicitado.