# Verificação — {{task_id}}

- Plano/revisão: {{id_rev}}
- Branch/SHA e estado local: {{ref}}
- Ambiente/versões: {{versões_realmente_observadas}}
- Escopo validado: {{áreas}}
- Implementador e revisor: {{pessoas_ou_agentes_distintos_ou_limitação}}

| Gate | Aplicabilidade e motivo | Comando/ação | Exit code | Resultado | Evidência |
| --- | --- | --- | --- | --- | --- |
| {{id}} | {{sim_não_motivo}} | {{executado_ou_indisponível}} | {{código_ou_na}} | {{PASS_FAIL_NOT_VERIFIED}} | {{log_path}} |

## Comparação com baseline

| Área/viewport | Antes | Depois | Conclusão limitada à evidência |
| --- | --- | --- | --- |
| {{área}} | {{fonte}} | {{fonte}} | {{conclusão}} |

## Bloqueios e regressões

{{falhas_preexistentes_vs_introduzidas,_causa,_tentativas,_responsável}}

## Conclusão

{{todos_gates_aplicáveis_PASS_ou_HANDOFF_WITH_BLOCKERS}}

Nunca use `PASS` para comando proposto, teste histórico, gate inaplicável ou
check não executado. Uma ferramenta ausente não equivale a um teste bem-sucedido.
