# Gallery — Documentação da Seção

**Componente:** `ProjectsGallery` (`src/components/portfolio/ProjectsGallery.tsx`)  
**Configuração:** `src/config/portfolio.ts` (`PORTFOLIO_PAGE_SIZE`, `PORTFOLIO_FILTERS`, `ENABLE_SERVER_PAGINATION`)

---

## Objetivo

Grid editorial com **LERP scroll** (suavização), filtros sincronizados via URL, paginação server/client, e cards com hover media lazy-load.

---

## LERP Scroll (Suavização)

### Ativação

```tsx
const useLerp =
  !prefersReducedMotion && !isMobile && filteredProjects.length > 6;
```

### Hook: `useLERPScroll`

- `trackRef`: Referência ao container do grid (movido via transform)
- `galleryWrapperRef`: Referência ao wrapper (para cálculos de posição)
- Estados: `'pre'` | `'fixed'` | `'post'` (classes CSS condicionais)

### Comportamento

- **Desktop + >6 projetos:** LERP ativo (suavização 60 FPS)
- **Mobile / Reduced Motion / ≤6 projetos:** Scroll nativo (sem transform)
- **Resize:** `lenis.resize()` disparado em mudança de página/filtro

---

## Grid Editorial Variável

### Size Pattern (Programático)

```tsx
const sizePattern: ProjectCardSize[] = [
  'lg',
  'sm',
  'sm',
  'sm',
  'sm',
  'sm',
  'lg',
  'wide',
];
// Repete a cada 8 cards
```

### Breakpoints & Colunas

| Breakpoint          | Colunas      | Gap               |
| ------------------- | ------------ | ----------------- |
| Desktop (≥1024px)   | 12           | 3 (lg:gap-3)      |
| Tablet (640-1023px) | 8            | 10px (gap-[10px]) |
| Mobile (<640px)     | 1 (flex-col) | auto              |

### Aspect Ratios por Size

| Size   | Aspect Ratio | Colunas (Desktop) |
| ------ | ------------ | ----------------- |
| `sm`   | 4:5          | 4                 |
| `lg`   | 8:5          | 8                 |
| `wide` | 16:9 / 16:7  | 12                |
| `tall` | 3:5          | 4                 |

---

## Filtros (Sincronizados via URL)

### Categorias (PORTFOLIO_FILTERS)

| ID         | Label                | Categorias Mapeadas |
| ---------- | -------------------- | ------------------- |
| `all`      | All Cases            | (todas)             |
| `branding` | Brand & Campaigns    | `branding`          |
| `creative` | Creative Development | `creative`          |
| `motion`   | Videos & Motions     | `motion`            |
| `web`      | Websites & Tech      | `web`               |

### Sincronização URL

- `?category=branding` → Filtro ativo + paginação reseta para página 1
- `?page=2` → Página específica (mantém filtro atual)
- `All Cases` remove parâmetro `category` (URL canônica `/portfolio`)
- `router.push()` com `URLSearchParams` (Next.js App Router)

### Acessibilidade (Filtros)

- `role="tablist"` + `role="tab"` + `aria-selected`
- Keyboard: ArrowLeft/Right, Home, End navegam entre filtros
- Focus visible: `ring-2 ring-blueAccent/70`

---

## Paginação

### Configuração

- `PORTFOLIO_PAGE_SIZE = 15` (centralizado em `src/config/portfolio.ts`)
- `ENABLE_SERVER_PAGINATION` (boolean) — controla server vs client pagination

### Server Pagination (D1)

- Query: `listProjectsPagedFromD1(db, { page, pageSize, projectTypes })`
- Retorna: `{ items, total }`
- Total pages calculado no cliente

### Client Pagination (Fallback)

- `filteredProjects.slice((page-1)*size, page*size)`
- Total pages = `Math.ceil(filtered.length / size)`

### Controles

- Botões: "Voltar" / "Avançar" com `aria-label`, `aria-disabled`
- Display: `currentPage / totalPages` (font-mono)
- `aria-live="polite"` anuncia mudança de página

---

## Project Cards (Renderizados pela Gallery)

Ver [`project-card.md`](project-card.md) para anatomia completa do `ProjectCard`.

### Props Recebidas da Gallery

```tsx
<ProjectCard
  project={item.project}
  index={index}
  size={item.size} // do sizePattern
  onClick={handleOpenProject}
  priority={index < 4} // preload primeiros 4
/>
```

---

## Estados de Vazio

```tsx
{items.length === 0 ? (
  <div className="rounded-2xl border border-white/10 bg-neutral/40 p-8 text-center">
    <h3>Nenhum projeto nesta categoria</h3>
    <p>Selecione outro filtro para visualizar os trabalhos disponíveis.</p>
  </div>
) : (
  <div ref={trackRef} className={gridClasses}>
    {items.map(...)}
  </div>
)}
```

---

## CTA + Paginação (Rodapé da Gallery)

### CTA

```tsx
<AntigravityCTA
  text="vamos trabalhar juntos"
  href="#contact"
  className="static"
/>
```

- Posicionado centralizado, `pt-12 pb-4` (desktop)

### Paginação (se totalPages > 1)

- Botões "Voltar" / "Avançar" com ícones SVG
- Display: `currentPage / totalPages`
- `aria-controls="portfolio-filter-panel"`

---

## Performance

| Otimização               | Implementação                                      |
| ------------------------ | -------------------------------------------------- |
| **LERP Desabilitado**    | Mobile, Reduced Motion, ≤6 itens                   |
| **Preload**              | `priority={index < 4}` nos primeiros 4 cards       |
| **Lenis Resize**         | Disparado em mudança de página/filtro              |
| **IntersectionObserver** | `brandsSentinelRef` para lazy-load Clients section |

---

## Acessibilidade

- `section[aria-labelledby="portfolio-gallery-heading"]`
- `h2#portfolio-gallery-heading` (sr-only): "Portfolio Showcase"
- `aria-live="polite"` anuncia página + contagem
- Filtros: `role="tablist"`, `aria-selected`, keyboard nav
- Cards: `aria-labelledby` no título, `focus-visible` ring
- Paginação: `aria-label`, `aria-disabled`, `aria-controls`

---

## Estado Validado

- ✅ LERP 60 FPS desktop, desabilitado mobile/reduced-motion
- ✅ Filtros URL sincronizados (SSR + CSR)
- ✅ Paginação server/client funcional
- ✅ Size pattern programático (não hardcoded por card)
- ✅ Build check passa
