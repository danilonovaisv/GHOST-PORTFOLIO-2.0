# Blueprints, ADRs e conhecimento

## Escolha o destino

| Informação | Destino | Evite |
| --- | --- | --- |
| Regra durável ou entrada de navegação | `AGENTS.md`, apontando à fonte canônica | Copiar relatório inteiro à entrada global |
| Estrutura, rotas, contratos ou fronteiras | Blueprint pertinente em `.context/` | Segundo blueprint concorrente |
| Decisão e trade-offs | ADR na convenção atual + índice | Reescrever o passado como se sempre fosse igual |
| Mudança entregue | Changelog ou equivalente | Declarar release sem publicação |
| Progresso/bloqueios da missão | Estado ou registro de tarefa existente | Alterar missões não relacionadas |
| Evidência da rodada | Relatório de verificação/handoff | Promover evidência histórica a teste atual |

## Quando exigir blueprint + ADR

Exija em mudanças de arquitetura de aplicação ou agentes, contratos/schema de dados,
rotas, dependências estruturantes, tokens globais, fronteira servidor/cliente,
estratégia de mídia/WebGL, renderização/cache, autenticação ou deploy.
Texto e espaçamento local normalmente exigem changelog/documento pertinente,
sem ADR artificial. Justifique a classificação no plano.

No GHOST, decisões detalhadas estão em `docs/architecture/ARCHITECTURE-DECISIONS.md`
com IDs `ADR-09-01` em diante. `.context/DECISION-LOG.md` contém também uma série
histórica `ADR-001`; não reinicie nem duplique IDs. Confira a sequência aplicável.

Blueprints incluem `.context/TECHNICAL-ARCHITECTURE.md`, `COMPONENT-ARCHITECTURE.md`,
`INFORMATION-ARCHITECTURE.md`, `DESIGN-SYSTEM.md` e `MEDIA-ARCHITECTURE.md`.
Localize blueprints de página; não presuma que um arquivo citado em conversa
anterior existe no checkout atual.

## Procedimento

1. Registre estado anterior, mudança, motivo, fontes e impacto no template de delta.
2. Atualize somente trechos afetados, preservando convenções e histórico.
3. Escreva ADR com status factual, alternativas, consequências, reversão e evidências.
4. Referencie decisões substituídas sem apagá-las; vincule ADR e blueprint.
5. Atualize índice/estado sem converter gates não executados em aprovações.
6. Confira links, nomes, comandos e correspondência com o diff real.

Sem changelog existente, crie um dentro do escopo documental aprovado; mantenha
`Unreleased` até release real. Em histórico raso ou divergente, não certifique
atualização de documento somente por sua data.

Registre conhecimento reutilizável e verificável. Não grave inferências como
preferências do usuário, resultados temporários como invariantes ou ferramentas
indisponíveis como configuradas. Um caminho no Mac não é acessível só porque está
em `AGENTS.md`; declare a limitação e a fonte alternativa consultada.
