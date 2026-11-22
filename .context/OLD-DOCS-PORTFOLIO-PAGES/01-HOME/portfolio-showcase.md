# Portfolio Showcase — Documentação da Seção

**Componentes:** `PortfolioShowcase`, `CategoryStripe`  
**Configuração:** `src/config/content.ts` (`HOME_CONTENT.showcase`)

---

## Objetivo

Atuar como hub de exploração do portfólio por categoria, com linguagem visual premium e caminho rápido para contato.

---

## Estrutura de Conteúdo

| Elemento           | Conteúdo                                                        |
| ------------------ | --------------------------------------------------------------- |
| **Headline**       | `portfólio showcase` (`portfólio` branco, `showcase` `#0048ff`) |
| **Floating Label** | `[what we love working on]` (azul, alinhado à esquerda)         |
| **CTA**            | `vamos trabalhar juntos →` (destino: `/#contact`)               |

### Categorias (Stripes)

| Categoria                      | Alinhamento | Thumbnail               | Slug/Filter                  |
| ------------------------------ | ----------- | ----------------------- | ---------------------------- |
| Brand & Campaigns              | Direita     | `Branding-Project.webp` | `brand-campaigns`            |
| Videos & Motions               | Centro      | `Key-Visual.webp`       | `videos-motions`             |
| Web Campaigns, Websites & Tech | Esquerda    | `webdesigner-2.gif`     | `websites-webcampaigns-tech` |

---

## Identidade Visual

| Token                 | Valor     | Uso                           |
| --------------------- | --------- | ----------------------------- |
| `--color-bluePrimary` | `#0048ff` | Headline parcial, CTA, ícones |
| `--color-blueAccent`  | `#4fe6ff` | Hover states, glow            |
| `--background`        | `#040013` | Fundo da seção                |
| `--color-text`        | `#fcffff` | Textos principais             |

---

## Layout Desktop (≥1024px)

- Headline centralizada
- Label flutuante à esquerda (próximo à primeira stripe)
- 3 faixas horizontais interativas (accordion-style)
- CTA centralizado abaixo das faixas

### Estrutura de Cada Stripe (`CategoryStripe`)

- Thumbnail: 288×162px (16:9), `object-contain object-center`, oculta por padrão
- Título: peso forte, estilo editorial, quebra forçada no mobile (`Brand\n& Campaigns`)
- Ícone de ação: badge circular azul com seta (`ArrowUpRight`)

---

## Interações (Desktop)

### Scroll Reveal (Entrada)

```tsx
opacity: 0 → 1
translateY: 24px → 0
duration: 0.8s
stagger: 120ms entre faixas
ease: GHOST_EASE [0.22, 1, 0.36, 1]
```

### Hover

1. **Thumbnail:**
   ```tsx
   width: 0 → 288px
   opacity: 0 → 1
   duration: 700ms
   easing: GHOST_EASE
   ```
2. **Espaçamento (gap):**
   ```tsx
   gap: gap-7 → gap-10
   duration: 300ms
   ```
3. **Ícone (seta):**
   ```tsx
   rotation: -45deg → 0deg
   duration: 500ms
   ```

### Click

Navega para `/portfolio?filter=[slug]` com sincronização de URL.

---

## Layout Mobile (<1024px)

- Cards verticais full-width
- Conteúdo alinhado à esquerda
- Títulos com quebra estratégica (`Videos\n& Motions`, `Web Campaigns, Websites\n& Tech`)
- Thumbnails **ocultas** (decisão de performance)
- CTA centralizado
- Títulos com escala maior e peso light para leitura editorial

---

## Responsividade

| Breakpoint        | Comportamento                                          |
| ----------------- | ------------------------------------------------------ |
| Desktop (≥1024px) | Stripes com thumbnails animadas, alinhamento variável  |
| Tablet            | Estrutura simplificada, mantém hover                   |
| Mobile (<768px)   | Compacto sem thumbnails, títulos quebrados em 2 linhas |

---

## Assets (Cloudflare R2 CDN)

| Asset            | Path R2                                           |
| ---------------- | ------------------------------------------------- |
| Branding-Project | `site-assets/home/showcase/Branding-Project.webp` |
| Key-Visual       | `site-assets/home/showcase/Key-Visual.webp`       |
| webdesigner-2    | `site-assets/home/showcase/webdesigner-2.gif`     |

**Configuração:** `src/config/content.ts` → `HOME_CONTENT.showcase.categories[].thumb`

---

## Acessibilidade

- `section` com `aria-labelledby` no título da seção
- Links navegáveis com foco natural
- `alt` derivado do título da categoria
- Contraste WCAG AA+ adequado
- `prefers-reduced-motion` mantém cards estáticos
- Keyboard navigation: Tab order natural, Enter/Space ativam navegação

---

## Performance

- Mobile: **Thumbnails removidas** — decisão consciente para evitar mídia pesada
- Tipografia maior no mobile substitui densidade visual
- Imagens com lazy loading + `sizes` apropriado
- `object-contain object-center` para imagens estáticas (evita corte)
- Vídeos mantêm `object-cover`

---

## Estado Validado (2026-03-08)

- `CategoryStripe` mantém thumb desktop em frame fixo 288×162 com wrapper arredondado
- Imagens estáticas usam `object-contain object-center` (não `object-cover`)
- Wrapper animado da mídia reduzido para `h-full` (elimina expansão vertical no hover)
- Vídeos continuam em `object-cover`
- Validação: build check + testes visuais 1440px/375px

---

## Débito Técnico

- Categorias hardcoded em `HOME_CONTENT.showcase` — podem divergir de taxonomia real do banco
- **Recomendação:** Fonte de verdade única para categorias (config/banco) para evitar drift
