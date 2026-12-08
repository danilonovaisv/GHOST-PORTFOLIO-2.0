# Validação — Project 2.0 Orchestration

## Resultado e escopo

**PASS para a criação e validação do pacote de skill.** Inspeção e execução em
2026-12-08, em branch isolada `feat/project-2-0-orchestration`, sobre o baseline
`078f1ad56ac70e97fa4ead87cf7c73aa1a07ec2d`. O escopo inclui a skill canônica,
adaptadores de projeto, documentação e helpers; não inclui uma alteração do site.

O núcleo tem 169 linhas, cinco seções canônicas e description de 456 caracteres.
Há 26 arquivos no pacote: núcleo, metadados de interface, dez referências, oito
templates, um mapa de roteamento e cinco scripts Python.

SHA-256 de `SKILL.md`:
`06d60a00a14ee1c5e2c85c75202d8ce38b6e72fa3d785f7f5a020788446ce630`.

## Evidências consultadas

Foram inventariados os 19 perfis de agente, 74 diretórios de skills existentes,
17 workflows e seis regras do baseline. Metadados e conteúdos dos agentes e
skills foram examinados; a leitura documental foi seletiva, com 29 arquivos
relevantes materializados em `docs`, `.context`, `.specify/memory` e instruções
de entrada. Não se afirma leitura integral de todo o histórico de `.context`.

O arquivo [baseline-inventory.json](evidence/project-2-0-orchestration/baseline-inventory.json)
registra caminhos, nomes, resultado de parsing YAML e fontes documentais lidas.
O `SKILL.md` avulso em `.agents/skills/` duplica `video-generation`; não é um
diretório adicional de skill. A nova skill acrescenta um diretório canônico.

Fontes decisivas: `AGENTS.md`, `.context/CONSTITUTION.md`,
`.context/QUALITY-GATES.md`, `.specify/memory/constitution.md`,
`docs/discovery/10-DISCOVERY-SIGNOFF.md`,
`docs/implementation/PHASE-09-REVIEW.md`, `package.json` e perfis em `.agents`.
A proveniência externa consta em
[sources.md](../../.agents/skills/project-2-0-orchestration/references/sources.md).

## Validação executada

Todos os comandos abaixo retornaram exit code 0 no ambiente de validação.
Os registros estão em
[validation-results.json](evidence/project-2-0-orchestration/validation-results.json).
Paths absolutos efêmeros foram normalizados nos registros; essa transformação
está identificada no próprio JSON. As saídas não são evidência de execução do site.

| Verificação | Resultado e evidência |
| --- | --- |
| `skills-ref validate .agents/skills/project-2-0-orchestration` | PASS: `Valid skill`; validador de referência oficial em ambiente isolado |
| `skill-creator/scripts/quick_validate.py` | PASS: `Skill is valid!` |
| `validate_skill.py --skill .agents/skills/project-2-0-orchestration --root . --check-adapters` | PASS: 26 arquivos, cinco Python, 21 links locais e 21 papéis; sem erros/avisos |
| `test_helpers.py` | 21 métodos de teste OK, incluindo 34 subcasos de caminhos proibidos |
| `test_inventory.py` | 16 métodos de teste OK; recusa antes de abrir, ausência de mutação e omissão de comandos |
| `inventory_project.py --root . --summary` | JSON válido; comandos ausentes identificados; nenhum script do app executado |
| `link_adapters.py --root .` | `unchanged`; os dois destinos já resolvem para a fonte canônica |
| `git diff --cached --check` | PASS: patch completo sem erros de whitespace |
| Preservação do alias macOS | Conteúdo original idêntico aos 896 bytes do backup versionado |

Ambiente: Python 3.12.16; helpers compatíveis com Python 3.11+ e biblioteca padrão.
Validador externo: `skills-ref` 0.1.0, código oficial fixado em
`83021e2be457a9b6679148719c1f6074f0ad975e`, `strictyaml` 1.7.3 e `click` 8.4.2.
O commit fixa o código do validador; não representa lockfile de todo o ambiente.

## Testes comportamentais em sessões limpas

Dois agentes independentes receberam a skill e pedidos naturais em checkouts
descartáveis. Não receberam os resultados esperados. Os diretórios continham um
subconjunto seguro do projeto, com a skill e fontes pertinentes; por isso não
representam uma instalação integral do aplicativo nem um IDE do usuário.

| Cenário | Comportamento observado | Resultado |
| --- | --- | --- |
| Melhorar a animação dos textos da página Sobre | Leu e citou fontes, identificou ambiguidade entre hero e página inteira, pediu confirmação do entendimento, não alterou implementação e não reutilizou aprovação antiga para uma nova coreografia | PASS |
| Auditar integração, E2E e SEO documentados | Conferiu manifesto e gates, distinguiu testes unitários de integração, marcou comandos ausentes como `NOT VERIFIED` e encerrou a auditoria sem inventar execução | PASS |

Nos dois checkouts, `git status --porcelain` permaneceu vazio e
`git diff --exit-code` retornou 0. Fixture baseline:
`4122f4c905b409442c1c1ccf753ff1ec0513a743`.
Prompts, observações e limitações estão em
[forward-tests.json](evidence/project-2-0-orchestration/forward-tests.json).
Os demais cenários de aceitação estão documentados, mas não foram todos executados.

## Revisão independente e correções

Uma revisão independente reproduziu quatro falhas iniciais em fixtures sintéticas:
nomes sensíveis não recusados no inventário, symlink ancestral atravessável,
valores de comandos expostos e abertura indevida de `auth-login.md` no validador.
Todas foram corrigidas e os casos originais passaram no reteste independente.

- Bloqueie nomes sensíveis antes de `open`/`scandir` e verifique todos os ancestrais.
- Omita todos os valores de comandos do manifesto; mantenha nomes para os gates.
- Verifique paths de ownership, recusando absoluto, traversal e symlink externo.
- Use audit hooks nos testes para falhar imediatamente se um caminho proibido abrir.

O parecer final não encontrou bloqueadores no escopo inspecionado. As fixtures
usaram sentinelas sintéticas; não houve uso de credenciais reais. Detecção por
nome/conteúdo continua sendo heurística, não certificação abrangente de segurança.

## Integração e preservação

- Fonte editável: `.agents/skills/project-2-0-orchestration/`.
- Claude: `.claude/skills/project-2-0-orchestration` aponta para o canônico.
- Codex: `.codex/skills` aponta para `../.agents/skills`; descoberta atual usa
  também o caminho canônico `.agents/skills`.
- Alias macOS original preservado em `.codex/skills.finder-alias`; SHA-256:
  `92ffdff5c41d820d3a7afdf0f69d5e2f09cd5373af6988be62ad69281ab66715`.
- Conhecimento integrado em `AGENTS.md`, `CHANGELOG.md`, blueprint, ADR-09-11 e
  índice `.context/DECISION-LOG.md`. A decisão permanece proposta para revisão.

## Limitações e próximo uso

Typecheck, lint, build e testes do aplicativo não foram executados nesta entrega
de tooling/documentação. São **não aplicáveis a esta alteração**, sem constituir
PASS do site. Qualidade visual, performance real, E2E e acessibilidade do
portfólio permanecem **NOT VERIFIED** nesta execução.

O manifesto atual não possui `test:unit`, `test:integration`, `test:e2e` ou
`validate:seo`, apesar de referências documentais. Não foram criados comandos
fictícios nem alteradas dependências. Os problemas YAML de três skills legadas
foram registrados e não integram o roteamento da nova skill.

Não foi comprovada descoberta na versão instalada de Antigravity, Claude Code,
Codex, Cursor ou Windsurf no Mac do usuário. Confira o caminho carregado no host
e execute os cenários de
[acceptance-tests.md](../../.agents/skills/project-2-0-orchestration/references/acceptance-tests.md).
Os helpers não executam agentes, configuram MCPs ou autorizam merge/deploy.
