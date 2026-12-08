# Mapa verificado do projeto

## O que faz, quando usar e contrato

- **O que faz:** localize fontes, comandos e divergências reais do GHOST-PORTFOLIO-2.0.
- **Quando usar:** abra durante exploração, planejamento, documentação e seleção de gates.
- **Quando não usar:** não trate este retrato como estado atual sem conferir o checkout; não o aplique como regra a outro projeto.
- **Contrato:** receba raiz e referência Git; confira os caminhos abaixo; devolva fontes lidas, deltas e comandos existentes. Use `scripts/inventory_project.py --root . --summary` para descoberta somente leitura, sem executar os comandos encontrados.

## Referência e alcance

Auditoria realizada em **2026-12-08**, sobre [`078f1ad56ac70e97fa4ead87cf7c73aa1a07ec2d`](https://github.com/danilonovaisv/GHOST-PORTFOLIO-2.0/tree/078f1ad56ac70e97fa4ead87cf7c73aa1a07ec2d). Inventariados 20 documentos em `docs/`, 148 Markdown em `.context/` (17 na raiz), uma constituição em `.specify/memory/`, 40 fontes em `src/` e um arquivo de testes. A exploração documental leu 29 arquivos selecionados; não significa leitura integral de todos os arquivos inventariados. Execute novo inventário quando a referência mudar. Os números são anteriores à adição desta skill.

## Ordem de consulta e autoridade

| Fonte no repositório | Uso e limite |
| --- | --- |
| `AGENTS.md`, `.agents/rules/global-rules.md`, `.agents/rules/security-rules.md` | Entrada universal, PREVC, fonte canônica e segurança. O pedido atual e as autorizações do usuário continuam governando a tarefa. |
| `.context/PROJECT-CONSTITUTION.md`, `.specify/memory/constitution.md` | Especificação antes do código; aprovação humana; evidência; integridade factual; isolamento da produção. |
| `docs/discovery/10-DISCOVERY-SIGNOFF.md`, `docs/implementation/PHASE-09-REVIEW.md` | Aprovação registrada em 2026-11-24. Consulte a decisão específica reconciliada, sem reabrir aprovações que ainda cobrem o escopo. |
| `docs/discovery/05-CONTINUITY-DECISIONS.md`, `08-PORTFOLIO-2.0-REQUIREMENTS.md`, `09-OPEN-QUESTIONS.md` | Matriz de preservação/evolução, requisitos aprovados e dependências de conteúdo. |
| `.context/active-state.md` | Estado relatado e resultados históricos; não comprova execução no checkout atual. |
| `package.json`, configurações, fontes e testes | Estado material. Não confunda existência de código com autorização nem dependência projetada com instalada. |

Consulte `graphify-out/GRAPH_REPORT.md` e o Graphify disponível antes de leitura massiva, conforme `AGENTS.md`. Use Mother Brain somente se o vault realmente estiver disponível. `/Users/danilonovais/OBSIDIAN` e links `file://` antigos dependem do Mac do usuário: registre indisponibilidade e continue com fontes verificadas; não invente acesso, não crie esses caminhos para simular integração.

## Divergências que precisam de reconciliação explícita

| Texto anterior | Evidência posterior / regra de tratamento |
| --- | --- |
| `docs/architecture/ARCHITECTURE-DECISIONS.md` chama os dez ADRs de recomendações pendentes. | `PHASE-09-REVIEW.md` registra aprovação reconciliada. Cite a decisão aprovada e seu escopo; não marque propostas divergentes como aprovadas por associação. |
| `INFORMATION-ARCHITECTURE.md` recomenda `/projetos/[slug]`, nove rotas e `/lab`. | Signoff e `next.config.ts` usam `/projects/[slug]`, `/projetos/:slug` como alias e navegação enxuta. `09-OPEN-QUESTIONS.md` resolve não criar `/lab`. |
| Roadmap e arquitetura adiam `/admin` para fase posterior. | Signoff aprova dez módulos desacoplados; `src/app/admin/` existe. Não remova/recrie o admin com base no texto antigo. |
| `DECISION-LOG.md` mantém `PROPOSED (Gate 09)` e blueprints mantêm cabeçalhos pendentes. | Registre a inconsistência; preserve histórico e acrescente decisão/delta com referência de aprovação. |
| `QUALITY-GATES.md` cita comandos e infraestrutura ausentes. | Descubra comandos em `package.json`; reporte lacunas como `NOT VERIFIED`, sem inventar execução. |

## Comandos e stack observados

| Comando existente | Valor no `package.json` |
| --- | --- |
| `pnpm typecheck` | `tsc --noEmit` |
| `pnpm lint` | `eslint src tests` |
| `pnpm test` | `vitest run` |
| `pnpm validate:content` | `vitest run tests/unit/content-schema.test.ts` |
| `pnpm build` | `next build --webpack` |

`tsconfig.json` ativa `strict` e `noUncheckedIndexedAccess`. O manifesto declara Next `^16.4.6`, React `^19.3.1`, Tailwind `^4.3.5`, TypeScript `^7.0.2`, GSAP `^3.15.1`, Lenis `^1.3.29`, Three `^0.187.0`, Zod `^4.6.7` e Vitest `^5.1.2`. Verifique o lockfile/ambiente antes de afirmar versão instalada. R3F, Motion, Supabase SDK, Playwright e axe aparecem em blueprints, mas não no manifesto dessa referência.

`test:unit`, `test:integration`, `test:e2e`, `validate:seo` e `content:sync` não existem no manifesto. Há somente `tests/unit/content-schema.test.ts`, com sete casos. Não foram encontrados `eslint.config.*`, `.eslintrc*`, configuração Playwright/Lighthouse nem `.github` na raiz. A ausência é uma constatação de inventário, não resultado de execução do lint. Há `pnpm-lock.yaml` e `package-lock.json`; `packageManager` não está fixado. Não troque o gerenciador ou regenere lockfiles silenciosamente.

`scripts/` contém `build-sobre-video.sh` e `veo3-pipeline/`; os scripts `audit-assets.ts` e `migrate-content.ts` citados no roadmap não foram encontrados. Nenhum comando do site foi executado nesta auditoria documental.

## Preservação criativa e gates

Consulte `.context/DESIGN-SYSTEM.md`, `.context/MEDIA-ARCHITECTURE.md` e a matriz de continuidade antes de tocar UI. Preserve Void Black `#040013`, Brand Blue `#0048FF`, Ghost Cyan `#4FE6FF`, Manrope/monospace, Ghost do Hero, tagline, sete pilares e seis filtros. Apenas Brand Strip tem fundo azul de seção; contato permanece escuro. Mantenha `pt-BR` padrão e PT/EN; não invente clientes, métricas ou resultados.

A especificação de motion limita revelações editoriais a `translateY ≤18px`, `blur ≤8px`, sem bounce ou scroll-jacking; reduced motion desliga parallax/blur/loops. Vídeos usam poster, carregamento controlado e pausa fora de viewport. WebGL precisa de fallback, isolamento e DPR limitado. Consuma tokens reais; não duplique valores em novo sistema paralelo.

`QUALITY-GATES.md` define 15 gates e estados `PASS`, `FAIL`, `NOT VERIFIED`: typecheck, lint, unit/schema, integração, E2E, responsividade, a11y, SEO, CWV, imagens, vídeo, WebGL, reduced motion, segurança e build. Cada evidência precisa de comando/inspeção, referência, data e resultado. Os viewports documentados são 375/768/1024/1440/1920. Preserve limiares aprovados; não afirme medição de INP de campo com base apenas em Lighthouse de laboratório. Build aprovado não comprova regressão visual. Diferencie validação desta skill e saúde do site.

## Documentação e caminhos de instalação

| Artefato | Caminho / condição |
| --- | --- |
| Agentes e catálogo | `.agents/agents/`, `.agents/AGENTS_MANIFEST.md` |
| Skills, regras e workflows | `.agents/skills/`, `.agents/rules/`, `.agents/workflows/` |
| Blueprints | `.context/INFORMATION-ARCHITECTURE.md`, `COMPONENT-ARCHITECTURE.md`, `TECHNICAL-ARCHITECTURE.md`, `DESIGN-SYSTEM.md`, `MEDIA-ARCHITECTURE.md`; `docs/prompt-about-origin.md` para Sobre |
| ADR consolidado e índice | `docs/architecture/ARCHITECTURE-DECISIONS.md`, `.context/DECISION-LOG.md` |
| Estado e instruções | `.context/active-state.md`, `AGENTS.md`; altere quando o aprendizado for durável e pertinente. |
| Changelog | Nenhum `CHANGELOG.md` nas raízes consultadas no baseline; descubra novamente e crie somente no escopo aprovado. |
| Caminho digitado `.gents` | Ausente no baseline; o diretório verificado é `.agents`. |
| `.codex/skills` | Arquivo regular no baseline, não diretório. Não sobrescreva ou converta sem migração explícita. |
| `.claude/skills` | Diretório existente; verifique links e colisões antes de adicionar adapter. |

Mantenha uma fonte canônica em `.agents/skills/project-2-0-orchestration`. Configure adapters/links conforme a plataforma real; não prometa descoberta automática de paths não suportados. Não crie três cópias divergentes.

A entrega desta skill preservou o alias macOS em `.codex/skills.finder-alias` e
materializou `.codex/skills` como symlink relativo. O baseline acima permanece
histórico; a migração e sua verificação estão na referência de portabilidade.

## Fontes primárias reproduzíveis

Use o prefixo `https://github.com/danilonovaisv/GHOST-PORTFOLIO-2.0/blob/078f1ad56ac70e97fa4ead87cf7c73aa1a07ec2d/` com os caminhos citados. Principais fontes: [AGENTS](https://github.com/danilonovaisv/GHOST-PORTFOLIO-2.0/blob/078f1ad56ac70e97fa4ead87cf7c73aa1a07ec2d/AGENTS.md), [signoff](https://github.com/danilonovaisv/GHOST-PORTFOLIO-2.0/blob/078f1ad56ac70e97fa4ead87cf7c73aa1a07ec2d/docs/discovery/10-DISCOVERY-SIGNOFF.md), [aprovação reconciliada](https://github.com/danilonovaisv/GHOST-PORTFOLIO-2.0/blob/078f1ad56ac70e97fa4ead87cf7c73aa1a07ec2d/docs/implementation/PHASE-09-REVIEW.md), [manifesto](https://github.com/danilonovaisv/GHOST-PORTFOLIO-2.0/blob/078f1ad56ac70e97fa4ead87cf7c73aa1a07ec2d/package.json), [gates](https://github.com/danilonovaisv/GHOST-PORTFOLIO-2.0/blob/078f1ad56ac70e97fa4ead87cf7c73aa1a07ec2d/.context/QUALITY-GATES.md) e [ADRs](https://github.com/danilonovaisv/GHOST-PORTFOLIO-2.0/blob/078f1ad56ac70e97fa4ead87cf7c73aa1a07ec2d/docs/architecture/ARCHITECTURE-DECISIONS.md).
