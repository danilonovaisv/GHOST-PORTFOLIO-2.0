# Verificação do portfólio e do pacote

## Estados e aplicabilidade

`PASS` exige execução e evidência; `FAIL` registra uma execução reprovada;
`NOT VERIFIED` registra ausência de execução/capacidade. Use uma coluna separada
para aplicabilidade e justificativa. Não converta um gate não aplicável em teste
aprovado. Um gate aplicável em `FAIL` ou `NOT VERIFIED` impede conclusão plena.

Separe baseline preexistente de regressão introduzida. Não atribua ao diff uma
falha sem reproduzi-la ou demonstrar causalidade. Não certifique o site inteiro
com os testes de uma skill ou com um resultado histórico de `.context/active-state.md`.

## Sequência mínima por impacto

| Mudança | Checks direcionados | Especialistas |
| --- | --- | --- |
| Texto/conteúdo | Fonte factual, schema, links, idiomas, layout afetado e SEO pertinente | AG-05, AG-12, AG-16 |
| UI/seção/rota | Typecheck, lint, unit, build, fluxo afetado, viewports e teclado | AG-07, AG-13, AG-16, AG-17 |
| Motion/scroll/WebGL | Checks de UI + reduced motion, scroll reverso, resize, fallback, descarte/pausa | AG-08/09, AG-13/14/17 |
| Mídia | Poster, dimensões, carga de rede, lazy load, pausa fora da viewport | AG-11, AG-14 |
| Dados/integração | Contrato, fallback, erros, boundaries e segurança, além dos checks básicos | AG-06/10/15/16 |
| Docs/skill | Frontmatter, links, roteamento, scripts, cenários e adaptadores | AG-00/06/16 |

Typecheck/lint/build/testes de aplicação são obrigatórios quando a aplicação é
afetada. Mudança exclusivamente documental ou de tooling não executa runtime por
ritual: justifique escopo, valide o tooling e mantenha a saúde global não verificada.

## Comandos reais no baseline GHOST

Confirme `package.json`, lockfiles e pre/post scripts a cada execução. No SHA
`078f1ad56ac70e97fa4ead87cf7c73aa1a07ec2d`, os checks existentes são:

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm validate:content
pnpm build
```

`pnpm test` executa `vitest run`; a única suíte inventariada é
`tests/unit/content-schema.test.ts`. A mesma execução pode sustentar dois gates
quando cobrir integralmente seus critérios; cite o mesmo log e explique o vínculo.
Não duplique execução apenas para mudar o nome do comando.

`test:unit`, `test:integration`, `test:e2e` e `validate:seo` aparecem no blueprint,
mas não no manifesto desse SHA. `test:a11y` e `analyze:bundle` também aparecem em
perfis sem scripts. Registre lacuna; planeje infraestrutura se for necessária.
Não crie scripts/troque dependências silenciosamente para obter um resultado verde.

## Regressão visual, acessibilidade e performance

- Registre browser, ambiente, viewport e estado inicial. Compare mesmas rotas e
  conteúdo em `375`, `768`, `1024`, `1440` e `1920` px quando aplicável.
- Verifique overflow, menu, filtros, links de projeto, texto legível, foco visível,
  navegação por teclado e conteúdo que não dependa de hover para existir.
- Use os tokens/blueprints efetivamente aprovados. Não transforme divergência de
  documentação em licença para redesenhar seções `PRESERVE`.
- Confira `prefers-reduced-motion`, leitura do conteúdo sem animação, ausência de
  scroll-jacking, animações fora de viewport e limpeza dos recursos usados.
- Teste WebGL indisponível, poster de vídeo, scroll reverso e resize em motion complexo.
- Compare desempenho no mesmo ambiente. Registre mediana e condições quando houver
  múltiplas amostras; escolha quantidade antes da execução, com limite explícito.
- Metas do projeto: Lighthouse Performance ≥90 e demais categorias ≥95; LCP <2,5s,
  CLS <0,1 e INP <200ms. Lighthouse de laboratório não comprova INP de campo:
  use evidência RUM/CrUX disponível ou marque esse item `NOT VERIFIED`.
- Alvo de toque de 48×48px é requisito do projeto; não o descreva como limite
  universal da WCAG. Use os requisitos canônicos e ferramentas disponíveis.

## Evidência mínima

Para cada check: ID, critério, aplicabilidade, comando/ação, cwd/ambiente, SHA,
exit code quando houver, resultado, arquivo de evidência e diferença do baseline.
Log deve ter conteúdo útil e sem segredos. Uma lista de comandos propostos não é log.

Use o template de relatório e a revisão de domínio. Reexecute somente o necessário
após uma correção e registre o que ficou invalidado; não faça loops ilimitados.
