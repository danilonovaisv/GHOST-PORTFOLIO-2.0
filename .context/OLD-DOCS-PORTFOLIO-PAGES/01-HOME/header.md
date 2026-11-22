# Header — Documentação da Seção

**Componente:** `SiteHeader` (`src/components/layout/header/SiteHeader.tsx`)  
**Sub-componentes:** `DesktopFluidHeader`, `MobileStaggeredMenu`, `MobileHeaderBar`, `MobileMenuPanel`, `MobileMenuButton`  
**Configuração:** `src/config/navigation.ts` (`NAVIGATION.header`)

---

## Objetivo

Navegação global do portfólio com transição fluida entre rotas e âncoras, mantendo identidade visual Ghost e suporte completo a desktop/mobile.

---

## Estrutura de Conteúdo

| Item | Rota/Âncora  | Label     |
| ---- | ------------ | --------- |
| 1    | `/`          | home      |
| 2    | `/sobre`     | sobre     |
| 3    | `/portfolio` | portfólio |
| 4    | `#contact`   | contato   |

---

## Identidade Visual

| Token                 | Valor     | Uso                      |
| --------------------- | --------- | ------------------------ |
| `--color-bluePrimary` | `#0048ff` | Links ativos, hover      |
| `--color-blueAccent`  | `#4fe6ff` | Glow, estados espectrais |
| `--background`        | `#040013` | Fundo translúcido escuro |
| `--z-layer-header`    | `55`      | Header acima de conteúdo |

- **Desktop:** Header fixo, largura ampliada (`w-[calc(100%+5rem)]`), glassmorphism, links horizontais
- **Mobile:** Barra fixa com logo (esquerda) + hambúrguer (direita), menu fullscreen overlay
- **Estados:** `headerDark`/`headerLight` com troca de logo baseada em `isOnLightSection`

---

## Interatividade & Animações

### Desktop

- Underline animado nos links (Framer Motion)
- Hover: feedback visual sem deslocamento de layout
- Troca de logo suave baseada na seção observada (`isOnLightSection`)

### Mobile

- Menu panel com foco trap + fechamento por `Esc`
- Animação staggered dos itens (100ms delay)
- Ícones estáticos `Menu`/`X` com crossfade (sem rotação)
- `aria-controls="mobile-menu-panel"`, `aria-expanded` coerente
- Body lock via `useBodyLock`, painel com `data-lenis-prevent` + `overscroll-contain`

---

## Responsividade

| Breakpoint      | Comportamento                              |
| --------------- | ------------------------------------------ |
| `< lg` (1024px) | Mobile: hambúrguer + menu fullscreen       |
| `≥ lg`          | Desktop: links horizontais + glassmorphism |

**Switch principal:** `lg` (1024px)

---

## Acessibilidade

- `header` + `nav` semânticos
- `aria-label="Navegação principal"`, `aria-expanded`, `aria-hidden`
- Logo: `alt="Danilo"`
- Foco visível configurado; foco trap no menu mobile
- Skip link global aponta para `#main-content`

---

## Integrações

| Sistema   | Detalhes                                                                              |
| --------- | ------------------------------------------------------------------------------------- |
| Supabase  | Asset runtime para logo (`useSiteAssetUrl`, `SITE_ASSET_KEYS.logos.headerLight/Dark`) |
| R3F       | `HeaderGlassCanvas` carregado via `dynamic(..., { ssr: false })` no desktop           |
| Navegação | Config centralizada em `src/config/navigation.ts`                                     |

---

## Performance

- Canvas desktop: import dinâmico com `ssr: false` + fallback estático
- Bundle: Framer Motion + R3F elevam custo inicial — monitorar LCP
- Code splitting: Bom uso em `HeaderGlassCanvas`

---

## Estado Validado (2026-03-08)

- `SiteHeader` resolve explicitamente `SITE_ASSET_KEYS.logos.headerLight` e `headerDark`
- Troca de logo acompanha `isOnLightSection`, preservando contraste
- `DesktopFluidHeader` e `MobileHeaderBar` usam sizing estável com `img` nativa + `object-contain`
- Validação em build (`next start`): logo desktop visível, caixa estável ~150×47px
- Mobile menu: estado funcional controlado por `SiteHeader`; `useMobileMenuAnimation` não mantém segunda fonte de verdade
- Fechamento do menu em mudanças de `pathname` (navegação interna + histórico App Router)
- `siteViewport` com `viewportFit: 'cover'`; header e painel consomem safe-area insets
- Testes: unitário 8/8, Playwright Chromium/WebKit 6/6, typecheck, lint, build — **todos passam**

---

## Débito Técnico / Observações

- Duplicação de estados/efeitos entre componentes mobile — extrair contrato de acessibilidade (foco trap + ESC) para utilitário compartilhado
- Considerar fallback estático do header canvas em dispositivos com baixa capacidade gráfica
- Bundle size elevado por Framer Motion + canvas no header — avaliar code splitting adicional
