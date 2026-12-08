# Contratos de ferramentas e pesquisa ativa

## Descoberta do host

Liste capacidades reais antes de usá-las; leia o schema publicado de cada operação.
`run_command`, `read_file`, `edit_file` e `write_file` são nomes de capacidade do
briefing, não assinaturas universais. Use a ferramenta equivalente exposta pelo host.
Registre ferramenta, finalidade, input público mínimo, resultado e limitação.
Não crie configuração MCP com credenciais, não declare conexão sem testá-la.

## Leitura de arquivos

**O que faz:** obtém evidência local. **Quando usar:** descoberta e inspeção dirigida.
**Quando não usar:** arquivos secretos, binários sem necessidade ou varredura ampla.
**Contrato:** caminho validado dentro do escopo, limite de leitura e referência Git;
saída é trecho/conteúdo com path. `rg --files` descobre nomes; listagem não prova leitura.

## Edição de arquivos

**O que faz:** aplica diff pequeno a arquivo conhecido. **Quando usar:** etapa aprovada.
**Quando não usar:** antes de ler a versão atual ou em arquivo pertencente a outro agente.
**Contrato:** path, conteúdo/diff e baseline conhecidos; saída é diff revisável.
Falha de contexto exige releitura, nunca overwrite cego.

## Escrita de arquivos

**O que faz:** materializa plano/template ou novo arquivo autorizado.
**Quando usar:** artefatos de planejamento e execução dentro do escopo.
**Quando não usar:** para substituir arquivo existente sem inspecioná-lo.
**Contrato:** path permitido, conteúdo completo, dono e propósito; valide pós-condição.

## Terminal

**O que faz:** executa inventário, checks e operações Git autorizadas.
**Quando usar:** scripts inspecionados e comandos reproduzíveis.
**Quando não usar:** credenciais, instalações globais ou destruição não autorizada.
**Contrato:** cwd, argv/comando seguro, timeout, saída e exit code. Não transforme
falha em sucesso com `|| true`; não publique logs potencialmente sensíveis.

## Context7 MCP

**O que faz:** localiza documentação e exemplos de bibliotecas/frameworks.
**Quando usar:** antes de introduzir ou alterar integração/API técnica de dependência.
**Quando não usar:** como armazenamento de assets, leitura do código privado ou prova de instalação.
**Contrato:** descubra a operação de resolução de biblioteca; resolva o ID exato,
depois consulte o tópico com a versão declarada/lockfile. Use somente nomes e
parâmetros que o schema do host expõe. Saída: fonte, versão atendida e implicação.
Se não cobrir a versão, diga isso e use documentação primária como fallback.
Sem acesso, marque a lacuna; não afirme pesquisa MCP executada.

## GitHub MCP

**O que faz:** verifica árvore, arquivos, branches, commits e PRs.
**Quando usar:** leitura remota ou persistência de mudança autorizada em branch isolada.
**Quando não usar:** para alterar produção/legado ou mover a branch principal sem autorização.
**Contrato:** resolva owner/repo, referência e SHA; leia paths exatos. Antes de escrever,
confira head esperado, diff e destino. Conflito exige nova leitura, nunca force-push.
Sem conector, use checkout autenticado autorizado e declare a referência verificada.

## Firecrawl ou pesquisa web disponível

**O que faz:** consulta fontes públicas e documentação primária não coberta.
**Quando usar:** descoberta de skills, especificação, documentação oficial ou referência aprovada.
**Quando não usar:** scraping indiscriminado, material secreto ou escrita no site consultado.
**Contrato:** consulta/URL pública e limite de escopo; registre URL, data e achado.
No Firecrawl, descubra a capacidade apropriada pelo catálogo e respeite seu contrato.
Não infira licença, autenticidade ou segurança a partir de ranking de buscas.

## Browser/Playwright/DevTools

**O que faz:** testa comportamento, layout, acessibilidade e performance observável.
**Quando usar:** regressões relevantes à mudança, em preview/local autorizado.
**Quando não usar:** para substituir testes de código ou declarar INP de campo via Lighthouse.
**Contrato:** URL/ambiente, viewport, estado de motion, interação e evidência antes/depois.
Descubra ferramenta/CLI e configuração existentes. Ausência gera `NOT VERIFIED`;
não invente scripts, navegador autenticado ou screenshots.

## Subagentes nativos

**O que faz:** executa um contrato especializado em contexto separado.
**Quando usar:** trabalho independente com ownership e dependências definidos.
**Quando não usar:** escritas concorrentes no mesmo arquivo ou simulação de ferramenta inexistente.
**Contrato:** perfil existente, skills lidas, input, escopo, saída, evidências e parada.
Sem capacidade nativa, faça os papéis sequencialmente e declare essa diferença.

## `create-skill`

**O que faz:** orienta desenho e autoria de skills. **Quando usar:** criar/alterar skill.
**Quando não usar:** como autorização para instalar globalmente ou mudar políticas do host.
**Contrato:** localize uma implementação existente, leia-a e registre origem/versão.
Adapte destinos e campos ao padrão aberto e ao pedido; não fabrique a skill ausente.

## `find-skill` / `find-skills`

**O que faz:** descobre capacidades reutilizáveis. **Quando usar:** antes de criar nova
skill ou quando o inventário não cobre a necessidade. **Quando não usar:** instalar
toda sugestão ou carregar todo o catálogo. **Contrato:** busque localmente e no Hub,
consulte catálogo público quando necessário, inspecione fonte/conteúdo e registre
seleção/dispensa. O nome instalado encontrado foi `find-skills`, no plural.
