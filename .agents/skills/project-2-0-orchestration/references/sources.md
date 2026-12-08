# Fontes e proveniência

## Baseline do projeto

Inspeção em 2026-12-08, referência
`danilonovaisv/GHOST-PORTFOLIO-2.0@078f1ad56ac70e97fa4ead87cf7c73aa1a07ec2d`.
O inventário é evidência datada, não verdade permanente; refaça-o ao executar.

| Fonte | Uso na skill |
| --- | --- |
| [AGENTS.md](https://github.com/danilonovaisv/GHOST-PORTFOLIO-2.0/blob/078f1ad56ac70e97fa4ead87cf7c73aa1a07ec2d/AGENTS.md) | Fonte única, PREVC, referência obrigatória a contexto e verificação |
| [.context](https://github.com/danilonovaisv/GHOST-PORTFOLIO-2.0/tree/078f1ad56ac70e97fa4ead87cf7c73aa1a07ec2d/.context) | Constituição, design, arquitetura, estado e quality gates |
| [Memória Spec Kit](https://github.com/danilonovaisv/GHOST-PORTFOLIO-2.0/blob/078f1ad56ac70e97fa4ead87cf7c73aa1a07ec2d/.specify/memory/constitution.md) | Especificação aprovada e conclusão com evidência |
| [Manifesto de agentes](https://github.com/danilonovaisv/GHOST-PORTFOLIO-2.0/blob/078f1ad56ac70e97fa4ead87cf7c73aa1a07ec2d/.agents/AGENTS_MANIFEST.md) | 19 perfis existentes; roteamento seletivo |
| [Agents/skills/workflows](https://github.com/danilonovaisv/GHOST-PORTFOLIO-2.0/tree/078f1ad56ac70e97fa4ead87cf7c73aa1a07ec2d/.agents) | Metadados e conteúdo dos 19 agentes e 74 skills em diretórios; 17 workflows, 6 regras |
| [Signoff](https://github.com/danilonovaisv/GHOST-PORTFOLIO-2.0/blob/078f1ad56ac70e97fa4ead87cf7c73aa1a07ec2d/docs/discovery/10-DISCOVERY-SIGNOFF.md) | Aprovações registradas versus propostas antigas |
| [Revisão da fase 09](https://github.com/danilonovaisv/GHOST-PORTFOLIO-2.0/blob/078f1ad56ac70e97fa4ead87cf7c73aa1a07ec2d/docs/implementation/PHASE-09-REVIEW.md) | Decisões reconciliadas e limites da implementação |
| [package.json](https://github.com/danilonovaisv/GHOST-PORTFOLIO-2.0/blob/078f1ad56ac70e97fa4ead87cf7c73aa1a07ec2d/package.json) | Scripts e dependências declarados, distintos dos planejados |

Há também `.agents/skills/SKILL.md` avulso, duplicando `video-generation`; não é
um 75º diretório de skill. A criação desta skill acrescenta um diretório canônico.
Não foram lidos arquivos de credenciais nem acessado o vault do Mac por suposição.

## Hub consultado e adaptação

Usei o baseline fixado
[Agent-Skills-Knowledge-Hub](https://github.com/danilonovaisv/Agent-Skills-Knowledge-Hub/tree/bb85514e2e1e1c67c4fe986b8112967929e91c47/contents).
Foram examinadas as árvores `agents`, `rules`, `scripts`, `skills`, `squads` e
`workflows`; os materiais pertinentes lidos foram
`contents/workflows/plano-ajuste-orchestration.md` e
`contents/agents/orchestrator-task.md`.

**Adaptado:** artefato de plano antes da execução, decomposição por dependência,
delegação especializada, Context7 e atualização de decisões. Nomes de agentes e
skills do Hub ausentes do GHOST não foram transportados como se existissem.
**Novo nesta entrega:** mapa verificável de paths, helpers sem dependências,
templates, tratamento de scripts ausentes e migração preservável do alias macOS.

## Skills de autoria e descoberta aplicadas

- **AUTOMATION GPT / instructions:** fonte primária GitHub, Context7, Hub e
  estrutura de capacidade/ativação/antiativação/contrato. Consultados
  `contexto_base.md` e trechos estruturais de `claude-fable-5.1.md`; este último
  foi tratado como referência de descrição, não como política do host.
- **skill-creator:** leitura integral, inicializador, metadados de UI,
  `quick_validate.py` e forward-test. Destino de projeto prevalece sobre instalação
  pessoal, porque o usuário solicitou explicitamente os escopos do repositório.
- **[create-skill](https://github.com/thedesignproject/agent-skills/blob/main/skills/create-skill/SKILL.md):**
  implementação pública de terceiros lida integralmente; não é skill oficial
  Cursor. Usada para requisitos, gatilhos, disclosure e verificação. Não foi
  instalada globalmente; campos específicos de Cursor não foram copiados.
- **find-skills:** skill disponível no ambiente, executada como fluxo de descoberta
  local/Hub e [catálogo público](https://www.skills.sh/). O nome solicitado
  `find-skill` foi resolvido para a implementação real no plural. Não houve
  instalação automática das sugestões do catálogo.

## Padrão e documentação primária

- [Endpoint de documentação MCP](https://agentskills.io/mcp): consultado como
  referência de acesso; não implica servidor instalado no projeto.
- [Especificação Agent Skills](https://agentskills.io/specification): YAML,
  nome/pasta, limites, recursos, disclosure e validação.
- [Validador oficial de referência](https://github.com/agentskills/agentskills/tree/83021e2be457a9b6679148719c1f6074f0ad975e/skills-ref):
  código/CLI inspecionados no commit fixado; biblioteca demonstrativa.
- [Claude Code](https://code.claude.com/docs/en/skills): descoberta e symlinks;
  confirmado também por Context7, biblioteca resolvida `/websites/code_claude`.
- [Antigravity](https://antigravity.google/docs/skills/): descoberta e limites.
- [Codex](https://developers.openai.com/codex/skills/): caminho `.agents/skills`;
  a URL oficial redireciona à documentação atual em `learn.chatgpt.com`.
- [Cursor](https://cursor.com/docs/context/skills) e
  [Windsurf](https://docs.windsurf.com/windsurf/cascade/skills): documentação
  consultada redirecionou a novos portais; não foi presumida versão instalada.

Pesquisa pública complementar usou Firecrawl e ferramentas de leitura web;
nenhuma consulta exigiu envio de credenciais, configuração privada ou código do site.
