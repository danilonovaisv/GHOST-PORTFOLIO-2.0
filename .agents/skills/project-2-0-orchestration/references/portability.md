# Instalação, descoberta e portabilidade

## Arquitetura

Mantenha uma única fonte editável em `.agents/skills/project-2-0-orchestration/`.
O identificador foi normalizado: `project-2.0-orchestration` contém ponto, proibido
pelo padrão Agent Skills. O título humano continua **Project 2.0 Orchestration**.

| Host | Caminho/estratégia | Verificação necessária |
| --- | --- | --- |
| Antigravity | `.agents/skills/<name>/SKILL.md` na documentação atual | Confira versão e descoberta no IDE |
| Claude Code | `.claude/skills/<name>` como symlink relativo ao canônico | Confira que skill pessoal homônima não oculta a de projeto |
| Codex | `.agents/skills/<name>/SKILL.md` é o caminho atual documentado | Liste skills e confira o path carregado |
| Cursor | Núcleo Agent Skills; use descoberta documentada na versão instalada | Não presuma que UI/CLI se mantém entre versões |
| Windsurf | Núcleo Agent Skills; use descoberta documentada na versão instalada | Se necessário, adaptador de projeto suportado pelo host |

O destino `.codex/skills/` solicitado é compatibilidade adicional; não é necessário
à descoberta atual do Codex por `.agents/skills`. Não prometa validação em um IDE
que não foi executado.

## Colisão encontrada e migração preservável

No baseline, `.codex/skills` era um arquivo **MacOS Alias**, mode Git `100644`,
não uma pasta nem um symlink Git. Para materializar o destino solicitado, a entrega
preserva o arquivo original em `.codex/skills.finder-alias` e cria:

```text
.codex/skills -> ../.agents/skills
.claude/skills/project-2-0-orchestration -> ../../.agents/skills/project-2-0-orchestration
```

Assim, `.codex/skills/project-2-0-orchestration/` resolve ao mesmo pacote. A cópia
preservada permite revisão/reversão; não é uma instalação adicional. Não aplique
essa migração automaticamente a outros arquivos chamados `skills`.

## Adaptador idempotente

Execute da raiz do repositório, após inspecionar o script:

```bash
python3 .agents/skills/project-2-0-orchestration/scripts/link_adapters.py --root .
python3 .agents/skills/project-2-0-orchestration/scripts/link_adapters.py --root . --apply
```

O primeiro comando simula. `--apply` cria somente links ausentes, após verificar
todos os destinos. Colisão, symlink externo ou caminho inseguro interrompe sem
sobrescrever. O script não migra o alias histórico e não instala software.

## Uso em outro projeto

Copie o pacote canônico para `.agents/skills/`, releia as regras do novo projeto,
execute o inventário e adapte `assets/agent-routing.json`. Paths do GHOST não são
universais. Sem agents especializados existentes, declare a lacuna e proponha
papéis sequenciais com aprovação de escopo; não alegue que os perfis existem.

Em ambientes sem symlinks reais, mantenha o canônico e use a configuração de
descoberta oficialmente suportada pelo host. Se uma cópia física for necessária,
identifique-a como gerada, compare hashes e evite duas cópias editáveis divergentes.

## Teste no host

Invoque a skill explicitamente e pergunte qual `SKILL.md` foi carregado. Depois
teste um gatilho natural, como “faça ajuste no texto da seção Sobre”. No Claude Code,
o comando de projeto é `/project-2-0-orchestration`; no Codex, use
`$project-2-0-orchestration`. Nos demais hosts, use a invocação exposta na versão
instalada. Confirme leitura, plano, gate e fontes sem executar a mudança ainda.

Não configure modelos, chaves ou servidores por meio de `agents/openai.yaml`.
O arquivo nesta skill contém somente metadados de interface.
