# Blueprint de tooling — Project 2.0 Orchestration

## Escopo e referência

Criar uma skill de projeto para orquestrar mudanças usando a arquitetura existente.
A solicitação do usuário autoriza criar, materializar e validar essa skill nos
escopos de projeto. O gate de plano da nova skill governa as futuras mudanças que
ela orquestrar; esta entrega não executa uma mudança visual ou funcional do site.

Baseline auditado: `078f1ad56ac70e97fa4ead87cf7c73aa1a07ec2d`.
Decisão relacionada: `ADR-09-11` em `docs/architecture/ARCHITECTURE-DECISIONS.md`.

## Arquitetura da solução

```text
.agents/skills/project-2-0-orchestration/
  SKILL.md                     # Contrato e sete etapas, cinco seções canônicas
  agents/openai.yaml           # Metadados de interface; não configura MCP
  references/                  # Fontes e procedimentos por necessidade
  assets/agent-routing.json    # 21 papéis associados aos 19 agentes existentes
  assets/templates/            # Descoberta, plano, aprovação, delegação e handoff
  scripts/                     # Inventário, validação, adaptadores e testes
.claude/skills/project-2-0-orchestration -> ../../.agents/skills/project-2-0-orchestration
.codex/skills -> ../.agents/skills
.codex/skills.finder-alias     # Arquivo original preservado, sem edição
```

`project-2.0-orchestration` foi normalizado para `project-2-0-orchestration` porque
o padrão aberto proíbe ponto em `name`. Título de interface: Project 2.0 Orchestration.
Não há três cópias independentes nem instalação global nos computadores dos usuários.

## Fluxo e contratos

1. **Entender:** explore em leitura; verifique fontes reais, dúvidas e continuidade;
   confirme entendimento e registre acessos/limitações.
2. **Planejar:** produza plano versionado com arquivos, papéis, skills e critérios;
   aguarde aprovação explícita vinculada ao escopo.
3. **Orquestrar:** atribua ownership e dependências; paralelize apenas tarefas
   independentes. Sem runtime multiagente, use papéis sequenciais declarados.
4. **Executar:** use branch isolada, passos pequenos e checks direcionados.
5. **Verificar/testar:** use `PASS`, `FAIL` e `NOT VERIFIED` com evidência; diferencie
   validação de tooling e qualidade do aplicativo.
6. **Documentar:** atualize conhecimento afetado; mudança estrutural exige blueprint
   e ADR na convenção existente.
7. **Fechar:** entregue handoff. Publicação e destruição dependem de autorização
   específica; aprovação de implementação não presume deploy ou merge.

Entendimento/aprovação já registrados continuam válidos para o mesmo escopo.
Um delta relevante exige revisão do delta, sem reiniciar a missão inteira.

## Roteamento

Orchestrator = AG-00; Architect = AG-06; Frontend = AG-07; Content = AG-05;
Tester = AG-16; Docs = AG-00 + dono técnico; Reviewer = AG-16 em sessão distinta,
com auditores de domínio quando pertinente. Os demais especialistas são ativados
sob demanda, sem duplicar os perfis existentes em `.agents/agents/`.

Os paths do JSON são candidatos de escopo, não autorização para escrever em toda
a árvore. O plano deve estreitá-los a arquivos. A leitura de um perfil Markdown
não constitui execução de um processo ou disponibilidade das ferramentas listadas.

## Validação e segurança

Os helpers usam Python 3.11+ e biblioteca padrão. Inventário e validação não
executam scripts do aplicativo. Adaptadores usam dry-run por padrão e recusam
colisões sem sobrescrever. Testes usam fixtures temporárias, sem rede.

O inventário omite os valores de comandos do manifesto, preservando somente os
nomes necessários para identificar gates disponíveis. Recuse caminhos sensíveis
antes da leitura e symlinks em qualquer componente da árvore inventariada.
Os padrões de ownership delimitam candidatos; faça preflight de cada arquivo
concreto antes de editar, inclusive quando o padrão contém glob.

O validador local aceita frontmatter restrito; `skills-ref` faz a validação YAML
de referência. Nenhum deles substitui avaliação funcional da orquestração.
Os comandos reproduzíveis estão em
`.agents/skills/project-2-0-orchestration/references/acceptance-tests.md`.
Resultados e limitações da entrega estão em
[PROJECT-2-0-ORCHESTRATION-VALIDATION.md](PROJECT-2-0-ORCHESTRATION-VALIDATION.md).

As ferramentas MCP são descobertas pelo host. Context7 é usado para documentação
técnica com versão; dados secretos, arquivos `.env*`, chaves e certificados estão
fora da leitura. Consulta a URL MCP não significa integração instalada.

## Limites e dívida observada

- O baseline tem 74 diretórios de skills e um `SKILL.md` avulso duplicado. Três
  skills antigas têm YAML inválido; essa entrega não altera essas dependências.
- `test:e2e`, `test:integration`, `test:unit` e `validate:seo` são previstos em
  documentação, mas não são scripts atuais de `package.json`.
- Aprovações registradas em signoff/review precisam ser reconciliadas com blueprints
  que ainda dizem “pending”. Status histórico não substitui execução atual.
- O alias macOS não era um diretório portável no Git. Seus 896 bytes foram preservados;
  o novo symlink resolve o mesmo destino lógico de forma versionável.
- Compatibilidade de arquivos não prova descoberta na versão de cada IDE instalada
  no Mac; esse teste continua sendo uma etapa de uso no host real.

## Reversão

Reverta o commit desta entrega por uma mudança revisável, preservando trabalho
posterior. A cópia `.codex/skills.finder-alias` contém os bytes originais para uma
reversão específica do adaptador, se necessária. Não use reset/clean ou deleções
automáticas para desinstalar. O site e seus dados permanecem fora desta alteração.
