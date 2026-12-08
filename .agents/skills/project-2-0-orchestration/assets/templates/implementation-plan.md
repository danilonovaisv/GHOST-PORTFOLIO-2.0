# Plano {{plan_id}} — revisão {{revision}}

- Estado: `REVIEW_REQUIRED`
- Objetivo: {{resultado_esperado}}
- Baseline: {{repo_branch_sha}}
- Entendimento confirmado: {{mensagem_real}}
- Aprovação da implementação: **PENDENTE**

## Escopo, exclusões e aceite

| Item | Resultado mensurável | Critério de aceite | Evidência planejada |
| --- | --- | --- | --- |
| {{item}} | {{resultado}} | {{critério}} | {{teste_ou_inspeção}} |

Exclusões e seções preservadas: {{paths_rotas_seções}}
Fontes lidas: {{paths_refs_e_conclusões}}
Conflitos resolvidos e pendências: {{decisão_fonte_e_dono}}

## Etapas e ownership

| Etapa | Agent path/ID | SKILL.md carregados | Arquivos permitidos | Depende de | Saída/check |
| --- | --- | --- | --- | --- | --- |
| {{step}} | {{agent}} | {{skills}} | {{paths}} | {{step_ids}} | {{evidência}} |

- Paralelismo permitido: {{etapas_independentes}}
- Arquivos com escrita serializada e integrador: {{locks_e_dono}}
- Ferramentas disponíveis/fallback: {{capacidade_real}}
- Branch/worktree planejada: {{destino_isolado}}

## Matriz de gates

| Gate | Aplicável? Por quê? | Comando/ação existente | Threshold | Responsável |
| --- | --- | --- | --- | --- |
| {{QG_ou_local}} | {{justificativa}} | {{comando_verificado_ou_ausente}} | {{limite}} | {{agent}} |

## Documentação e arquitetura

- Changelog/AGENTS/estado afetados: {{paths_e_motivo}}
- Mudança estrutural: {{sim_não_e_motivo}}
- Blueprint e ADR: {{path_id_convenção_ou_inaplicável}}

## Riscos, custos e reversão

{{riscos_mitigação_orçamento_explícito}}
Rollback: {{reversão_sem_perda_de_trabalho_alheio}}
Limite de tentativas: duas correções sem diagnóstico novo; depois reportar bloqueio.

## Solicitação de aprovação

Solicite aprovação desta revisão e destes limites. Identifique separadamente
qualquer operação destrutiva, deploy, merge, infraestrutura ou custo externo.
Não marque este plano aprovado antes de receber autorização real correspondente.
