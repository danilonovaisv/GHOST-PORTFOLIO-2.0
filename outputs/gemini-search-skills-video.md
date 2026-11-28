# Prompt para Gemini Pesquisar Skills para Geração de Video Google Flow / VEO3

## Tarefa
Pesquisar e identificar skills, plugins ou ferramentas para geração de vídeo no Google Flow e/ou VEO3, utilizando frames iniciais e finais de cada cena para manter consistência de personagem e transições fluidas sem cortes.

## Restrições Críticas
- **Personagem consistente:** Ghost (tecido branco translúcido, olhos ovais pretos, fones magenta #f501d3, luz âmbar) deve manter identidade exata em todas as cenas
- **Sem alteração de personagem:** Nenhum cambio de cor, acessórios ou aparência entre frames
- **Fluididade contínua:** Vídeo single-take, zero cortes entre frames consecutivos
- **Fidelidade de frame:** Frame inicial e frame final de cada cena devem ser respeitados sem distorção
- **Paleta de cores:** Manter void-black #040013, electric blue #0048ff, cyan #4fe6ff, amber/warm tones consistentes
- **Ambiente office:** Posições de Danilo, mesa refletiva, parede "DESIGN, NÃO É SÓ ESTÉTICA.", lumináriaâmbar, Bearbrick cromado, monitor widescreen azul

## Formato de Output Solicitado
Retornar APENAS uma lista estruturada de skills/plugins identificados, com:
1. Nome da skill/plugin
2. Ferramenta alvo (Google Flow, VEO3, ou outro)
3. Capacidades principais para geração de vídeo contínuo
4. Suporte a consistency de personagem entre frames
5. Formato de input esperado (frame inicial + frame final)
6. Link ou referência para a source da skill

## Critérios de Avaliação da Skill
- Deve suportar geração de vídeo a partir de frames referência
- Deve manter consistência de personagem across frame boundaries
- Deve suportar transições fluidas (cross-fade, orbital, dolly) sem cortes visíveis
- Otimizado para estilo photorrealistic/cinematography
- Compatível com paleta de cores do projeto (void-black, electric blue, cyan, amber)

## Instruções para Gemini
1. Pesquisar across skill directories, MCP plugins e documentação disponível
2. Identificar skills que específicamente suportam input de frame inicial + frame final
3. Filtrar apenas skills com comprovada capacidade de consistency de personagem
4. Excluir skills que exigem regeneração completa do vídeo (must support incremental frame generation)
5. Priorizar skills integradas com Google Flow ecosystem quando possível
6. Considerar VEO3 capabilities se disponíveis via API ou plugin

## Estrutura de Retorno Esperada
```
[SKILL SEARCH RESULTS]
- Tool/Platform: [Nome]
- Skill/Plugin: [Nome]
- Target: [Google Flow / VEO3 / Outro]
- Character Consistency: [Sim/Não - com evidência]
- Frame Continuity: [Como lida com transições]
- Input Format: [Frame inicial + Frame final]
- Notes: [Observações críticas]
```