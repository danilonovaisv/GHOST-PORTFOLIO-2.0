# Plano de reduced motion do portfólio

**GHOST-RM-01 · revisão 1 · `APPROVED`**

Baseline de código `main` em `fcecd2f13c349ed3eddd84d5150b8cf97d793ab8`. A captura e os testes de descoberta usaram `fb16802a291e`. O diff entre as duas referências está vazio para o código, a mídia pública, os manifestos e a documentação relevante.

Interpretação de `autorizado` na conversa de 08/12/2026: leitura direta dos arquivos e avanço para o plano do site público atual, com prioridade para Home e Sobre. A proposta confirmada prevê Ghost estático com título legível, narrativa em fluxo normal e reprodução sob demanda em `reduce`. A execução desta revisão foi [aprovada no chat](approval.md).

## Escopo e resultado

| Área | `reduce` | `no-preference` |
| --- | --- | --- |
| Home, abertura | Ghost estático, com o título e a segunda frase inteiramente legíveis ao carregar. Mouse, toque e foco mantêm a posição do mascote. | Ghost central responde a mouse e toque conforme a direção aprovada. |
| Home, dois vídeos | Estado inicial estático, com ação de reproduzir e pausar acessível em PT e EN. Sem autoplay, loop ou download do vídeo antes da ação. | Mantém o comportamento de reprodução silenciada nos vídeos, suas posições e o controle de áudio. |
| Sobre, abertura | Os seis momentos ficam em sequência no fluxo da página. Rolagem, toque e foco não alteram o tempo do vídeo. O filme pode ser iniciado por um controle explícito e pausado. | O painel permanece fixo durante os seis momentos e avançar ou voltar na rolagem controla o tempo do filme. Em erro de mídia, a narrativa permanece acessível com o pôster ou imagem estática existente. |
| Site público | Rolagem nativa. Mudanças de posição ou escala decorativas são desativadas onde reproduzíveis. Feedback por cor, foco e opacidade continua disponível. | Navegação, filtros, CTAs, cases e os padrões visuais atuais permanecem funcionais. |

Cobertura de regressão em `/`, `/sobre`, `/portfolio`, `/projects/[slug]`, `/contato` e `/privacidade`. Fora do escopo ficam Admin, rotas futuras do blueprint, redesign, refilmagem, novos efeitos 3D, mudanças em serviços, dependências, publicação e merge. A paleta Ghost, Manrope, a marca, a ordem das seções e o texto editorial são a referência visual.

## Evidência de código

| Fonte lida | Evidência |
| --- | --- |
| [HeroGhost3DStage.tsx](../src/components/home/HeroGhost3DStage.tsx#L23) e [i18n.ts](../src/config/i18n.ts#L85) | O ciclo de `requestAnimationFrame` e os eventos de mouse e toque não consultam a preferência. A camada que encobre o texto é um SVG. A descrição atual em PT/EN descreve o movimento interativo. |
| [HomeSections.tsx](../src/components/home/HomeSections.tsx#L61) e [profile.ts](../src/lib/data/profile.ts#L37) | Manifesto e segundo vídeo usam `autoPlay` e `loop` com fontes remotas. A seção chamada shader é uma composição CSS estática nesta implementação. |
| [SobreScrollytellingStage.tsx](../src/components/sobre/SobreScrollytellingStage.tsx#L101) e [sobreScrollytellingData.ts](../src/components/sobre/sobreScrollytellingData.ts#L45) | `reduce` troca a interpolação por atualização direta, mas mantém o ciclo, o ajuste de `currentTime`, o painel de `600vh` e a troca de textos por posição. O primeiro toque também pode chamar `play()`. O commit `cafa0be8` moveu os MP4 e o JPG para `99-archive` com renomes de conteúdo idêntico. |
| [globals.css](../src/styles/globals.css#L97) | `overflow-x: hidden` no `html` e no `body` impede a fixação observada. No navegador, `clip` restabeleceu `top: 0` a 900 px de rolagem. A regra de `reduce` reduz a duração de animações CSS, mas não interrompe os efeitos em JavaScript. |
| [SobrePageClient.tsx](../src/components/sobre/SobrePageClient.tsx#L41), [ProjectCardLink.tsx](../src/components/portfolio/ProjectCardLink.tsx#L36) e [GuidedCaseStudyClient.tsx](../src/components/projects/GuidedCaseStudyClient.tsx#L141) | O restante de Sobre tem navegação manual. Os cards aplicam deslocamento no hover. A mídia dos cases tem controles ou abertura por ação explícita. |
| [Design System](../.context/DESIGN-SYSTEM.md#L99), [continuidade aprovada](../docs/discovery/05-CONTINUITY-DECISIONS.md#L30) e [roteiro de Sobre](../public/sobre-images/sobre_scrollytelling_blueprint.md) | O design system define quais efeitos remover em `reduce`. As outras fontes fixam a interação normal da Home, a ordem editorial e o filme de seis momentos. |

## Execução após aprovação

| Ordem | Entrega e dependência | Arquivos previstos | Responsabilidade |
| --- | --- | --- | --- |
| 1 | Registrar o antes nos dois modos. Consultar Context7 para os padrões React 19, Next.js 16 e Tailwind v4 que forem aplicados. Definir uma leitura compartilhada da preferência com estado inicial sem movimento automático até a leitura do navegador, e reação à troca ao vivo. | Novo hook em `src/hooks/`, se a árvore atual não oferecer equivalente. | AG-06 arquitetura e integração com AG-04 para os estados visuais. |
| 2 | Recuperar os três caminhos de mídia de Sobre com os mesmos arquivos versionados. Corrigir o `sticky` no menor escopo possível. Validar desktop, mobile, âncoras e ausência de overflow horizontal antes de seguir. Pode começar em paralelo à etapa 1. | `src/components/sobre/sobreScrollytellingData.ts`, `src/styles/globals.css`, layout público se necessário para limitar o CSS. | AG-06 e AG-07. |
| 3 | Aplicar a preferência à Home. Interromper o movimento por ponteiro e os ciclos sob `reduce`. Reposicionar o SVG estático. Habilitar os dois controles de mídia com estado estático e tratamento de erro. Depende de 1. | `src/components/home/HeroGhost3DStage.tsx`, `src/components/home/HomeSections.tsx`, `src/config/i18n.ts`. | AG-07 e AG-08. AG-04 revisa a composição. |
| 4 | Usar os mesmos dados para renderizar os seis momentos de Sobre no fluxo, com ordem semântica e links `#about-origin` e `#o-que-eu-faco`. Fazer `reduce` desmontar o mecanismo de scrub e o desbloqueio por toque. Tratar perda de mídia em modo normal. Depende de 1 e 2. | `src/components/sobre/SobreScrollytellingStage.tsx`, `src/components/sobre/sobreScrollytellingData.ts` e as strings necessárias em `src/config/i18n.ts`. | AG-07 e AG-08. |
| 5 | Verificar as demais rotas e ajustar apenas movimento decorativo reproduzido em componentes públicos, mantendo controles e feedback do tema. | `src/components/portfolio/ProjectCardLink.tsx`, `src/components/layout/SiteClosure.tsx` e `src/styles/globals.css` conforme evidência de hover/foco. | AG-07 com revisão AG-04. |
| 6 | Executar a matriz, documentar evidências e entregar a revisão do diff. Depende da integração das etapas 2 a 5. | `CHANGELOG.md`, `.context/DESIGN-SYSTEM.md` §5.3 e `public/sobre-images/sobre_scrollytelling_blueprint.md` se a implementação exigir atualização do contrato. Se mudar arquitetura ou distribuição da mídia, atualizar também o blueprint afetado e registrar ADR. | AG-16, AG-13 e AG-17 validam. AG-00 integra e documenta. |

Etapas 3 e 4 podem andar em paralelo com proprietários distintos. AG-00 integra em sequência qualquer alteração compartilhada em `i18n.ts` ou CSS. Perfis planejados para execução e revisão, com as skills `component-engineering`, `ghost-design-system`, `motion-engineering`, `accessibility-audit`, `visual-regression` e `documentation-and-adrs` nas etapas pertinentes.

## Verificação e aceite

- Executar `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm test:unit`, `pnpm validate:content` e `pnpm build` em worktree isolada. Registrar baseline e resultado com código de saída. Usar Playwright MCP para cenários de navegador. `test:e2e` e `test:integration` não constam no manifesto e não serão declarados aprovados por inferência.
- **Layout e identidade.** Comparar capturas nos dois modos em 375, 768, 1024, 1440 e 1920 px, com PT/EN, menu, foco e links. Checar zero overflow no documento, título sem oclusão em `reduce` e fixação na área de scroll em modo normal. Confirmar em WebKit/Safari quando disponível. Cobre QG-06 e as verificações de teclado e semântica aplicáveis de QG-07.
- **Movimento.** Testar preferências definidas antes da navegação e alteração ao vivo. Medir a posição do Ghost antes e depois de mouse e toque, os seis momentos na árvore de acessibilidade, e `currentTime` antes e depois da rolagem. A troca para `reduce` deve cancelar ciclos automáticos imediatamente, manter a navegação utilizável e não criar controles duplicados. Cobre QG-13.
- **Mídia.** Confirmar resposta HTTP, carregamento, pôster e scrub desktop/mobile em Sobre. Simular erro de vídeo e pôster. Testar que vídeo reduzido só começa por mouse, toque ou teclado no controle explícito e pausa sob comando. Para a Home, a origem externa pode ser substituída por mídia local no Playwright para validar o comportamento com vídeo carregável. Registrar reprodução real do CDN como não verificada se não houver fonte de teste autorizada. Cobre o fluxo de mídia aplicável de QG-11.
- **Regressão.** Em `/portfolio`, testar filtro, cartão e entrada em um case com mídia. Em `/contato` e `/privacidade`, verificar renderização e navegação. Usar uma execução focada e reproduzível de Playwright para as regressões sem cobertura Vitest. O gate geral de WebGL exige um canvas funcional; no escopo inspecionado, o Ghost é SVG e a seção shader é CSS.

## Riscos e reversão

A troca do recorte horizontal pode afetar páginas ou o menu. Limitar o ajuste e comparar os dois modos nas larguras de QA. Evitar o reaparecimento do vídeo automático durante hidratação ou troca de preferência. Se mudar preferências no meio de Sobre, preservar a seção ou a âncora próxima e testar foco. Validar o seek real dos dois MP4 e manter um estado estático para falha de carga. Evitar duplicar binários e usar apenas assets existentes nesta revisão.

Criar `codex/reduced-motion` em worktree vinculada ao chat após aprovação. Entregar commits separados para recuperação da abertura, comportamento reduzido e documentação para permitir reversão pontual. Em caso de falha recorrente, parar após duas correções sem evidência nova e registrar o bloqueio. Sem custo externo previsto.

**Aprovação recebida:** `aprovado`, em resposta à apresentação do GHOST-RM-01, revisão 1. A aprovação cobre a execução local nos limites acima.
