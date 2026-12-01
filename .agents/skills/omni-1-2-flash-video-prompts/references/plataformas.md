# Plataformas, verificação e limites

Referências verificadas em 30/11/2026. Confira novamente a combinação quando a entrega depender de disponibilidade, créditos, limite de referências ou novos modos.

| Superfície | Perímetro documentado |
| --- | --- |
| Google Flow, Omni Flash 1.2 | Texto, quadros, ingredientes e edição de vídeo. A matriz publica 3–10 s sem assinatura e 3–15 s com Google AI Plus, Pro ou Ultra para essas famílias de modos. Confirme na interface o comprimento oferecido para a combinação exata. Frames e Extend são documentados para o Flow na web. |
| Google Flow, Extend | A assinatura Plus, Pro ou Ultra habilita acréscimos de 3–10 s com até três imagens de referência. Confira a elegibilidade do clipe. |
| Google Flow, edição | Use o vídeo-base e delimite o trecho. A ajuda descreve até três turnos conversacionais dentro do contexto da edição. |
| Google Flow, resolução | Confira a configuração ativa, a disponibilidade de ampliação e o custo apresentado. A matriz documenta geração em 360p e 720p, com ampliação conforme o plano. |
| Gemini API, `gemini-omni-1.2-flash` | Até 15 s em rotas elegíveis. Primeiro e último quadro e extensões por turno aceitam 3–10 s. A extensão pode chegar a 30 s totais. Até seis imagens de referência. A partir de 11 s, até um vídeo de referência de até 3 s. Para 3–10 s, até três vídeos de referência sujeitos aos demais limites da API. |
| Google Cloud | Consulte a especificação do modelo e a operação selecionada. A matriz de entrada e os formatos de ampliação são próprios dessa superfície. |
| EvoLink | Consulte a rota da versão 1.2 para modo, entrada, duração e ampliação. Use a documentação da rota como fonte operacional. |

## Escolha do modo

- **Texto:** descreva enquadramento inicial, ação, câmera e luz.
- **Ingredientes:** use o seletor do Flow para os personagens disponíveis. Atribua ao cenário anexado o papel de ambiente. Associe voz apenas pelo recurso habilitado no modo correspondente. Uma imagem de referência oferece direção visual.
- **Quadro inicial ou primeiro e último quadros:** use os campos da interface e descreva a ação entre os estados. Se o pedido exigir também ingredientes, verifique a configuração conjunta. Se ela estiver indisponível, escolha o requisito prioritário e explicite a adaptação.
- **Edição:** prenda a mudança a um elemento, região ou período. Mantenha o vídeo-base na operação de edição, em vez de utilizá-lo como referência de movimento de uma nova geração.
- **Extensão:** descreva como a ação continua a partir do final observado, com duração de acréscimo.
- **Ampliação:** use os controles de resolução da superfície quando a tarefa for elevar a resolução de um clipe aprovado.
- **Veo:** encaminhe ao perfil Veo se o briefing pedir explicitamente Veo ou aprovar a mudança. Revalide a matriz antes de reutilizar interpolação ou extensão de exemplos antigos.

## Descoberta e verificação via MCP

1. Localize no host as funções de resolução de biblioteca e consulta de documentação do Context7. Considere os nomes e as assinaturas disponíveis naquela sessão.
2. Pesquise termos públicos como `Gemini API Gemini Omni 1.2 Flash first and last frame duration` ou `Google Flow Omni Flash 1.2 Extend`. Use o ID realmente retornado e confira a versão no conteúdo. Se a busca responder pela versão 1.1, trate o resultado como histórico.
3. Quando o índice não cobrir o Flow ou o contrato 1.2, use as referências oficiais abaixo. Quando o MCP de Agent Skills estiver configurado, descubra suas operações pelo catálogo do host. A página `/mcp` documenta o serviço e `/specification` define o formato.
4. Consulte apenas a documentação necessária para a combinação. Use o seletor atual da conta para resolver diferenças de disponibilidade. Registre condições pendentes com a ação exata de conferência.

## Fontes

- [Guia de prompts do Google DeepMind, seção de ação](https://deepmind.google/models/gemini-omni/prompt-guide/?tab=4-action)
- [Modelos e recursos do Google Flow](https://support.google.com/flow/answer/16352836)
- [Criação de vídeo, referências e quadros no Flow](https://support.google.com/flow/answer/16353334)
- [Edição e extensão no Flow](https://support.google.com/flow/answer/16935718)
- [Gemini API, Omni 1.2 Flash](https://aistudio.google.com/docs/omni)
- [Google Cloud, Omni 1.2 Flash](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/gemini/omni-1-2-flash)
- [EvoLink, página do modelo e rotas](https://evolink.ai/gemini-omni-1-2-flash)
- [Agent Skills MCP](https://agentskills.io/mcp)
- [Especificação Agent Skills](https://agentskills.io/specification)

O README em português fornecido é uma coleção da EvoLink com limites das próprias rotas, exemplos criativos e material histórico da família Omni. Use a coleção para explorar padrões de direção, substituição localizada e continuidade. Para capacidade atual, cite a superfície correspondente.
