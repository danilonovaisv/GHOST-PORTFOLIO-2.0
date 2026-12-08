# Verificação do GHOST-RM-01

- **Plano:** [GHOST-RM-01, revisão 1](plan.md) · [aprovação](approval.md).
- **Baseline:** `fcecd2f13c349ed3eddd84d5150b8cf97d793ab8`.
- **Código validado:** `447dbd6b3eb29ff397fde36c12c14ba7aa73e86b`, branch `codex/reduced-motion`.
- **Ambiente:** checkout de validação descartável, Node 26.8.1, pnpm 12.26.0, Next.js 16.4.6, React 19.3.1, Tailwind 4.3.5, ESLint 10.16.0, Vitest 5.1.2. Chromium via Playwright MCP e WebKit 27.2 via Playwright local. axe-core 4.14.1 para a comparação de acessibilidade.
- **Responsáveis:** AG-00 integrou e rodou a matriz; dois subagentes AG-07/08 implementaram Home e Sobre; um terceiro subagente revisou o diff nos papéis AG-16/13/17. O reteste cobriu as observações sobre foco feitas na revisão.

## Gates e checks executados

| Gate | Execução | Saída | Resultado |
| --- | --- | --- | --- |
| QG-01 · tipos | `pnpm run typecheck` | 0 | PASS |
| QG-02 · lint | `pnpm run lint` | 0 | FAIL no critério de zero avisos. ESLint encontrou 0 erros e 13 avisos de `@next/next/no-img-element`. A baseline tinha 14 avisos da mesma regra. |
| QG-03 · conteúdo e testes | `pnpm run test`, `pnpm run test:unit`, `pnpm run validate:content` | 0 em todos | PASS, sete testes da suíte de esquema. |
| QG-04 · integração | Manifesto atual | — | NOT VERIFIED. O checkout não oferece `test:integration`. |
| QG-05 · navegação | Playwright, seis rotas públicas vigentes, filtro, entrada em case e menu | 60 combinações HTTP 200 | Fluxo local exercitado. NOT VERIFIED para o gate integral de nove rotas previsto no blueprint. O manifesto não oferece `test:e2e`. |
| QG-06 · responsividade | Chromium em 375, 768, 1024, 1440 e 1920 px nos dois modos de movimento | 0 px de overflow nas 60 combinações | PASS para as rotas públicas verificadas. Capturas da Home e de Sobre nas cinco larguras. WebKit em 375 e 1440 px confirmou os estados principais. |
| QG-07 · acessibilidade | axe-core na Home e em Sobre, em ambos os modos; controles por teclado e troca de preferência | Home 2 falhas sérias de contraste; Sobre 1 | FAIL com ocorrências de contraste reproduzidas na baseline. O `aria-hidden-focus` da baseline de Sobre deixou de aparecer. |
| QG-11 · mídia | Chromium com fixture MP4 local na Home, mídia real versionada em Sobre e inspeção de rede | PASS para os cenários executados. | Mídia de Sobre e interação sob demanda confirmadas. NOT VERIFIED para reprodução real no CDN da Home e para o critério integral de pôster WebP. |
| QG-13 · reduced motion | Chromium e WebKit em `reduce` e `no-preference` | PASS no escopo implementado. | Ghost estático, rolagem nativa, conteúdo de Sobre em fluxo, controle de mídia, cancelamento do scrub e proteções de hover. |
| QG-15 · build | `node node_modules/next/dist/bin/next build --webpack`, equivalente ao script `build` | 0 | Build concluído, 33/33 páginas geradas. O orçamento separado de tamanho de bundle fica NOT VERIFIED. |

Os gates de release de SEO, Web Vitals, WebGL do portfólio e segurança de infraestrutura não fazem parte da certificação desta revisão local. Os componentes afetados da Home usam SVG e CSS.

## Evidência de comportamento

- **Home:** o Ghost ficou acima do título em cada largura sob `reduce`, com a transformação invariável ao ponteiro. Os dois vídeos iniciaram sem `src`, `autoplay` e `loop`, e com zero requisições de vídeo antes da ação. Com fixture local, o Manifesto aceitou Enter para reproduzir e Espaço para pausar. O segundo vídeo recuperou após erro de rede. A visita inicial em modo normal reproduziu os dois vídeos ao entrarem na viewport, igual à baseline. Após uso manual, a troca ao vivo preservou a pausa e manteve o controle disponível, com foco confirmado em teste direcionado.
- **Sobre:** desktop e mobile carregaram MP4 H.264 de 36,45 s. Os dois MP4 e o JPG responderam HTTP 206 à requisição por intervalo. A etapa permaneceu em `top: 0`. O vídeo avançou de 15,23 s a 23,40 s com a rolagem e recuou a 8,67 s com a rolagem inversa. Com mídia bloqueada, a posição e os textos continuaram disponíveis. Em `reduce`, seis títulos acessíveis, zero requisições de vídeo antes da ação e zero avanço por rolagem. O player manteve a reprodução e o foco ao redimensionar de 1440 para 375 px. `#about-origin`, `#o-que-eu-faco` e a posição após a etapa foram conferidos durante a navegação e a troca de preferência.
- **Navegação pública:** menu móvel abriu com Enter e fechou com Escape, mantendo foco no botão. O filtro de Portfólio selecionou a categoria, e Enter no card abriu o case Swift Week. Os controles novos foram conferidos em PT e EN nas telas principais.

Logs, métricas do navegador e capturas estão no artefato local `reduced-motion` vinculado na entrega. A política de teste bloqueou a origem externa do portfólio. A fixture substituiu somente os MP4 da Home para exercitar a integração de UI.

**Resultado do handoff:** `HANDOFF_WITH_BLOCKERS` para certificação global dos gates. O diff da revisão está pronto para inspeção local.
