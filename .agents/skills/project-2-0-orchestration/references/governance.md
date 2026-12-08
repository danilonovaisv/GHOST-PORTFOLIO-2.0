# Governança, aprovação e paralelismo

## Estados e saídas

| Etapa | Estado PREVC | Saída exigida | Condição de avanço |
| --- | --- | --- | --- |
| Entender | `PLANNING` em explore | Fontes lidas, dúvidas, entendimento | Entendimento confirmado, inclusive confirmação equivalente anterior |
| Planejar | `PLANNING` | Plano identificado com revisão e critérios | Plano completo entregue para revisão |
| Aprovar | `REVIEW_REQUIRED` | Registro da aprovação do usuário | Aprovação correspondente ao plano e seus limites |
| Orquestrar/executar | `EXECUTION` | Delegações, branch, etapas e diff | Dependências satisfeitas e checks por etapa |
| Verificar/testar | `VALIDATION` | Gates com evidências | Todos os gates aplicáveis aprovados |
| Documentar/fechar | `HUMAN_CONFIRMATION` | Handoff, changelog, blueprint/ADR | Confirmação para a ação final que a exigir |

`REVIEW_REQUIRED` e `HUMAN_CONFIRMATION` são gates, não processos automáticos.
Conclusão da implementação não autoriza merge/deploy. Entregar um handoff não
equivale a afirmar que o usuário aprovou a publicação.

## Registro de aprovação

Registre plano, revisão, escopo, origem da mensagem e ações autorizadas. Use a
frase efetivamente recebida; não invente timestamp, message ID ou aceite.
Confirmação anterior vale enquanto escopo, destino, custo e risco forem os mesmos.
Com aprovação parcial, execute apenas o subconjunto aprovado.

Um pedido inicial de implementação autoriza descoberta e preparação do plano.
Não presume aprovação de um plano ainda não apresentado. Se o usuário já forneceu
um plano concreto e aprovou explicitamente sua execução, registre essa evidência
e não peça confirmações redundantes. Diante de mudança material, apresente o delta.

## Dependências e ownership

- Paralelize descoberta de design/conteúdo quando os inputs forem independentes.
- Aguarde tokens/contratos aprovados antes da implementação que os consome.
- Atribua arquivos exclusivos por rodada. Lockfiles, tokens e documentos centrais
  têm um único responsável. Integre e verifique sequencialmente.
- Com worktrees, valide resultados e integre commits conhecidos; inspecione
  conflitos antes de escolher versões. Não use restauração destrutiva automática.
- Separe implementador de revisor quando houver runtime multiagente. Sem isso,
  faça segunda passagem sequencial e declare a ausência de revisão independente.
- Não ative os 19 agentes para uma alteração pequena. Selecione o conjunto mínimo
  que cubra os riscos e carregue cada skill somente quando necessária.
- Não confunda o campo `tools` de um perfil com ferramentas habilitadas no host.

## Parada e retomada

Pare a etapa afetada quando faltar aprovação, houver conflito de escopo, recurso
essencial ausente ou falha sem diagnóstico novo após duas correções. Continue
somente atividades independentes já autorizadas.

Registre estado, último passo concluído, branch/SHA, comandos, arquivos alterados,
bloqueio e próximo passo. Retome dessas evidências; não repita mutações, instalações,
aprovações ou testes já suficientes sem uma mudança que os invalide.

## Precedência de evidências

Regras do host/usuário e constituições delimitam a operação. Decisões específicas
aprovadas prevalecem sobre propostas antigas sobre o mesmo assunto. Código e
manifestos demonstram o estado implementado, não uma aprovação. Status histórico
mostra o que foi relatado, não um teste atual. Se duas fontes aprovadas divergirem
e a precedência não for comprovada, exponha o conflito ao usuário.
