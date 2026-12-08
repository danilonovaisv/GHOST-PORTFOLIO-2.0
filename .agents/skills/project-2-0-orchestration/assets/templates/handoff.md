# Handoff — {{task_id}}

- Estado: {{READY_FOR_HUMAN_CONFIRMATION_ou_HANDOFF_WITH_BLOCKERS}}
- Resultado e efeito para o usuário: {{resumo}}
- Plano/revisão/aprovação: {{referências}}
- Branch/SHA/diff: {{links}}

## Mudanças

| Arquivo/área | O que mudou | Motivo |
| --- | --- | --- |
| {{path}} | {{mudança}} | {{razão}} |

## Validação

{{resumo_dos_gates_com_links_e_códigos_de_saída}}

## Documentação

{{changelog_AGENTS_blueprint_ADR_ou_justificativa}}

## Limitações, riscos e retomada

- Não verificado: {{itens_e_motivos}}
- Bloqueios: {{bloqueio_responsável_próximo_passo}}
- Rollback: {{procedimento_seguro}}
- Próxima ação: {{passo_exato}}
- Autorização pendente, se aplicável: {{ação_e_motivo_do_gate}}

Não declare merge, deploy ou instalação em IDE que não foi executado. Não peça
novamente aprovação já existente para a mesma ação. Relate somente fatos observados.
