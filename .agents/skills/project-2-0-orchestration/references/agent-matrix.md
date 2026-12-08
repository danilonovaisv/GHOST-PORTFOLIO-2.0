# Matriz de agentes e skills

## Fonte e interpretação

Use os perfis de `.agents/agents/`, o manifesto `.agents/AGENTS_MANIFEST.md` e as skills existentes. Esta matriz foi verificada no commit `078f1ad56ac70e97fa4ead87cf7c73aa1a07ec2d` do GHOST-PORTFOLIO-2.0; revalide caminhos e contratos no checkout atual antes de usá-los.

Consulte [agent-routing.json](../assets/agent-routing.json) para caminhos completos, IDs, skills e dependências. O inventário de referência contém 19 agentes, 74 diretórios com `SKILL.md`, 17 workflows e 6 regras. Não carregue esse catálogo inteiro em cada missão: leia apenas os contratos escolhidos para a etapa.

**O que faz:** roteie cada etapa para um perfil existente e as skills necessárias.
**Quando usar:** planeje delegações, atribua arquivos ou revise entregas.
**Quando não usar:** não trate a matriz como permissão de escrita, ferramenta MCP ou execução automática.
**Contrato:** receba plano aprovado, evidências e escopo; devolva tarefas com dono, arquivos, dependências, verificações e condição de parada.

## Roteamento por etapa

| Etapa | Responsável existente | Skills a carregar | Entrega e passagem |
|---|---|---|---|
| Entender | AG-00 `orchestrator`; AG-02 para UX, AG-06 para arquitetura | `portfolio-context`, `using-agent-skills`; `portfolio-ux-audit` quando necessário | Arquivos lidos, fatos, dúvidas e entendimento confirmado; somente leitura. |
| Planejar | AG-00 + dono do domínio | `planning-and-task-breakdown`; `nextjs-architecture` e `source-driven-development` se depender de APIs | Plano revisável, critérios e riscos; aguarde aprovação explícita registrada. |
| Orquestrar | AG-00 | `planning-and-task-breakdown`, `using-agent-skills` | Delegações com contratos e arquivos sem colisão; dependências satisfeitas. |
| Executar | AG-07 UI, AG-05 conteúdo, AG-08 motion, AG-09 WebGL, AG-10 dados, conforme escopo | `incremental-implementation` + skills do especialista na tabela abaixo; `git-workflow-and-versioning` para branch/commits | Incrementos pequenos em branch isolada; checks afetados por cada incremento. |
| Verificar e testar | AG-16 + auditores pertinentes | `test-driven-development` quando houver lógica/risco comportamental; `visual-regression`, `accessibility-audit`, `performance-audit`, `security-review` conforme impacto | Evidências reais; cada gate em `PASS`, `FAIL` ou `NOT VERIFIED`. |
| Revisar | AG-16 em sessão distinta do implementador; AG-15/17 nos respectivos domínios | `code-review-and-quality` + skill de auditoria pertinente | Parecer do diff, regressões, bloqueios e limites de cobertura. |
| Documentar | AG-00 como Docs; AG-06 revisa arquitetura; dono do domínio valida conteúdo | `documentation-and-adrs` | Changelog, contexto e instruções atualizados; mudança estrutural inclui blueprint + ADR. |
| Fechar | AG-00; AG-18 apenas se houver release no escopo | `documentation-and-adrs`; `deployment-validation` para release | Handoff com resultados, evidências, riscos e próxima ação; respeite aprovação de publicação/deploy. |

`Docs` e `Reviewer` são atribuições desta skill a perfis existentes. Não existe um agente genérico `docs` ou `reviewer` no manifesto consultado. Não crie personas duplicadas para preencher esses nomes.

## Especialistas sob demanda

| Papel / ID | Perfil em `.agents/agents/` | Skills existentes | Ativação |
|---|---|---|---|
| Orquestração / AG-00 | `orchestrator.md` | `portfolio-context`, `using-agent-skills`, `planning-and-task-breakdown` | Descoberta, dependências, aprovação e consolidação. |
| Estratégia / AG-01 | `creative-strategist.md` | `creative-strategy`, `portfolio-context` | Posicionamento e narrativa executiva. |
| UX / AG-02 | `ux-architect.md` | `portfolio-ux-audit`, `portfolio-context` | Navegação e jornadas. |
| Direção de arte / AG-03 | `art-director.md` | `art-direction`, `ghost-design-system` | Composição e hierarquia visual. |
| Design system / AG-04 | `design-system-architect.md` | `ghost-design-system`, `component-engineering` | Tokens, tipografia, grid e primitivas. |
| Conteúdo / AG-05 | `content-strategist.md` | `case-study-builder`, `creative-strategy` | Copy e cases com fontes verificadas. |
| Arquitetura / AG-06 | `frontend-architect.md` | `nextjs-architecture`, `planning-and-task-breakdown`, `source-driven-development` | Contratos, rotas e fronteiras técnicas. |
| Frontend / AG-07 | `ui-engineer.md` | `component-engineering`, `ghost-design-system`, `incremental-implementation` | Componentes e layout. |
| Motion / AG-08 | `motion-engineer.md` | `motion-engineering`, `ghost-design-system`; `scroll-craft` para scrollytelling | Scroll e coreografia; respeite reduced motion. |
| WebGL / AG-09 | `creative-tech-engineer.md` | `threejs-experience`, `motion-engineering` | Cenas 3D, GPU e fallback. |
| Backend / AG-10 | `backend-engineer.md` | `nextjs-architecture`, `security-review` | Dados, validação e APIs. |
| Mídia / AG-11 | `media-pipeline-engineer.md` | `media-optimization`, `performance-audit` | Formatos e ciclo de vida de imagens/vídeos. |
| SEO / AG-12 | `seo-engineer.md` | `seo-optimization`, `nextjs-architecture` | Metadados, URLs e redirects. |
| Acessibilidade / AG-13 | `accessibility-auditor.md` | `accessibility-audit`, `portfolio-ux-audit` | Semântica, foco, teclado e contraste. |
| Performance / AG-14 | `performance-auditor.md` | `performance-audit`, `media-optimization` | Medição de carregamento, interação e GPU. |
| Segurança / AG-15 | `security-auditor.md` | `security-review` | Dados, configuração e limites de confiança. |
| Testes / AG-16 | `qa-engineer.md` | `deployment-validation`, `test-driven-development`; `code-review-and-quality` na revisão | Checks executáveis e parecer independente. |
| Visual / AG-17 | `visual-qa-agent.md` | `visual-regression`, `portfolio-ux-audit` | Renderização em cinco larguras. |
| Release / AG-18 | `release-manager.md` | `deployment-validation`, `security-review` | Preparação e gates de release autorizado. |

## Contrato mínimo de delegação

Inclua em cada briefing: identificador da tarefa; objetivo e critérios de aceitação; referência Git; caminhos de fontes lidas; perfil e skills selecionados; arquivos exatos permitidos; dependências; ferramentas disponíveis; verificações; saída esperada; condições de parada.

Exija na resposta: arquivos consultados e alterados; decisões com evidência; comandos realmente executados e códigos de saída; resultados por gate; bloqueios e alterações fora do escopo identificadas. Não aceite “concluído” sem esses dados.

Leia o perfil e o `SKILL.md` de cada capacidade selecionada antes da delegação. Ler Markdown não inicia um subagente: descubra a ferramenta de delegação realmente exposta pelo host. Use apenas sua assinatura publicada. Registre quem executou e quem revisou.

## Paralelismo e fallback

- Use `depends_on` como ordem de contratos entre os papéis selecionados; uma dependência já satisfeita por evidência não exige nova execução. Não ative todos os papéis por transitividade.
- Trate `owns` como candidatos de escopo, nunca como autorização para editar toda uma árvore. Substitua-os por arquivos exatos no plano aprovado.
- Serialize edições que compartilhem arquivos. Um único responsável integra mudanças em `.context/active-state.md`, `.context/DECISION-LOG.md`, `AGENTS.md` e documentação comum.
- Execute em paralelo leituras/auditorias independentes e implementações com contratos definidos e arquivos distintos. Rode a integração depois.
- Se o host não oferecer subagentes, execute os papéis sequencialmente, registre a limitação e não alegue revisão independente por outro agente.
- Se o perfil/skill necessário não existir, busque no catálogo autorizado e no projeto. Registre a ausência; proponha um perfil equivalente existente ou delegação sequencial com contexto explícito. Não invente nomes nem instale pacotes silenciosamente.
- Se faltar evidência, comando, navegador ou MCP, marque `NOT VERIFIED`. Não converta leitura de código em aprovação visual/performance.

## Divergências verificadas no baseline

- `AGENTS.md` conserva contagens antigas de skills/workflows. Use inventário atual, não números memorizados.
- `package.json` não define `test:e2e`, `test:a11y` ou `analyze:bundle`, embora perfis os citem. Descubra os scripts reais antes de executar.
- `create-skill`, `find-skill` e `find-skills` não foram encontrados no catálogo do repositório consultado. Declare o nome de qualquer alternativa efetivamente disponível.
- Os frontmatters de `3d-scrollytelling-pack`, `prompts-omni-1-2-flash` e `veo3-cinematic-prompt-generator` falham no parser YAML. Não dependa de descoberta automática dessas skills sem correção autorizada.
- `.codex/skills` era arquivo regular no baseline. Esta entrega preserva o alias macOS e usa um symlink relativo; não repita essa migração em arquivos desconhecidos.
- Há destinos planejados nos perfis ainda ausentes no código. Verifique caminhos antes de atribuir arquivos.
- A recomendação legada de `git reset --hard` em `git-workflow-and-versioning` não autoriza descarte de trabalho. Restrições explícitas do usuário prevalecem.

Fonte: [manifesto e perfis no commit consultado](https://github.com/danilonovaisv/GHOST-PORTFOLIO-2.0/tree/078f1ad56ac70e97fa4ead87cf7c73aa1a07ec2d/.agents). A matriz reaproveita esses contratos; o mapeamento dos papéis Docs/Reviewer e as regras de fallback são adaptações desta skill.
