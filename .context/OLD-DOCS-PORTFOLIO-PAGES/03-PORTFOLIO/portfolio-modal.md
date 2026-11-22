# Portfolio Modal — Documentação da Seção

**Componente:** `PortfolioModal` (`src/components/portfolio/PortfolioModal.tsx`)  
**Gerenciado por:** `PortfolioClient` (`src/app/portfolio/PortfolioClient.tsx`)  
**Tipos:** Tipo A (Zoom Viewer) + Tipo B (Página Interna Completa)

---

## Objetivo

Exibir detalhes do projeto em modal com timeline canônica de animação (0→1500ms abertura, reversa no fechamento), suporte a dois tipos de layout e focus management completo.

---

## Timeline Canônica de Animação

### Abertura (0 → 1500ms)

| Tempo  | Elemento             | Animação                                                        |
| ------ | -------------------- | --------------------------------------------------------------- |
| 0ms    | Backdrop             | `opacity: 0 → 1` (linear 180ms)                                 |
| 120ms  | Container            | `opacity: 0→1`, `scale: 0.98→1`, `y: 12→0` (cubic-bezier 260ms) |
| 380ms  | **Pausa Consciente** | Nenhuma animação (estabilização visual)                         |
| 520ms  | Mídia Principal      | `opacity: 0→1` (ease-out 240ms) — **sem translate/scale**       |
| 760ms  | Título               | `opacity: 0→1`, `y: 6→0` (200ms)                                |
| 960ms  | Meta (Cliente • Ano) | `opacity: 0→1`, `y: 4→0` (160ms)                                |
| 1120ms | Conteúdo Secundário  | `opacity: 0→1`, `y: 8→0`, stagger 80ms (200ms)                  |

### Fechamento (Reversa)

| Tempo | Elemento  | Animação                                                  |
| ----- | --------- | --------------------------------------------------------- |
| 0ms   | Container | `opacity: 1→0`, `scale: 1→0.98`, `y: 0→8` (ease-in 180ms) |
| 0ms   | Backdrop  | `opacity: 1→0` (linear 150ms)                             |

---

## Implementação (Framer Motion)

```tsx
<AnimatePresence>
  {selectedProject && (
    <PortfolioModal
      project={selectedProject}
      onClose={handleCloseModal}
    />
  )}
</AnimatePresence>

// PortfolioModal.tsx
<motion.div
  className="modal-backdrop"
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  exit={{ opacity: 0 }}
  transition={{ duration: 0.18, ease: 'linear' }}
>
  <motion.div
    className="modal-container"
    initial={{ opacity: 0, scale: 0.98, y: 12 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.98, y: 8 }}
    transition={{
      opacity: { duration: 0.26 },
      scale: { duration: 0.26, ease: GHOST_EASE },
      y: { duration: 0.26, ease: GHOST_EASE },
    }}
  >
    {/* Conteúdo com delays escalonados */}
    <motion.div className="main-media" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.52, duration: 0.24, ease: 'easeOut' }} />
    <motion.h2 initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.76, duration: 0.2 }} />
    <motion.div className="meta" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.96, duration: 0.16 }} />
    {/* Galeria/texto com stagger */}
    {project.gallery?.map((img, idx) => (
      <motion.img key={idx} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.12 + idx * 0.08, duration: 0.2 }} />
    ))}
  </motion.div>
</motion.div>
```

---

## Dois Tipos de Layout

### Tipo A — Zoom Viewer

**Quando usar:** Projeto visual simples, uma peça principal forte, foco em observação.

```
┌────────────────────────────────────┐
│  [X]                               │
│                                    │
│     ┌──────────────────────┐      │
│     │                      │      │
│     │   MÍDIA PRINCIPAL    │      │
│     │                      │      │
│     └──────────────────────┘      │
│                                    │
│  Título do Projeto                 │
│  Cliente • 2024 • tag tag          │
└────────────────────────────────────┘
```

### Tipo B — Página Interna Completa

**Quando usar:** Projeto complexo, múltiplas entregas, contexto necessário.

```
┌────────────────────────────────────┐
│  [X]                               │
│                                    │
│  ┌──────────┐  ┌─────────────┐    │
│  │  MÍDIA   │  │   Título    │    │
│  │  HERO    │  │   Cliente   │    │
│  │          │  │   Ano       │    │
│  └──────────┘  │   Tags      │    │
│                │   Descrição │    │
│                └─────────────┘    │
│                                    │
│  ┌────────────────────────────┐   │
│  │  Galeria / Texto / Lista   │   │
│  └────────────────────────────┘   │
└────────────────────────────────────┘
```

**Decisão:** Baseada em `project.destination` ou presença de `project.gallery`/`project.description`.

---

## Roteamento & Destinos (via `PortfolioClient`)

```tsx
const destination =
  project.destination ??
  (project.landingPageSlug
    ? { type: 'internal_landing', landingSlug: project.landingPageSlug }
    : project.link && project.category === 'Landing Page'
      ? { type: 'external_url', href: project.link, url: project.link }
      : { type: 'modal' });
```

| Tipo                    | Comportamento                                                                         |
| ----------------------- | ------------------------------------------------------------------------------------- |
| `internal_landing`      | `router.push(/projects/[slug]?from=portfolio&originCard=[slug])` — **não abre modal** |
| `external_url` / `page` | `window.open(url, target)` ou `router.push(/path)` — **não abre modal**               |
| `modal`                 | Abre `PortfolioModal`                                                                 |

---

## Focus Management (Acessibilidade Crítica)

### Abertura

- `lastFocusedRef.current = document.activeElement` (salva foco anterior)
- Foco move para modal (primeiro elemento focável)

### Fechamento (`handleCloseModal`)

```tsx
const handleCloseModal = useCallback(() => {
  setIsModalOpen(false);
  setTimeout(() => {
    setSelectedProject(null);
    // 1. Tentar restaurar foco anterior
    if (
      lastFocusedRef.current &&
      document.body.contains(lastFocusedRef.current)
    ) {
      lastFocusedRef.current.focus();
    }
    // 2. Fallback: focar card original via ID
    else if (activeProject) {
      const cardId = `portfolio-card-${slug}-${index}`;
      document.getElementById(cardId)?.focus();
    }
    // 3. Último recurso: gallery ou main-content
    else {
      document.getElementById('portfolio-gallery')?.focus();
    }
  }, 220); // Após animação de saída
}, [projects, selectedProject]);
```

### Gatilhos de Fechamento

- Click no backdrop (`e.target === e.currentTarget`)
- Click no botão `[X]`
- Tecla `Escape` (global listener)
- Navegação via `router.push()` (tipo internal_landing/external)

---

## Body Lock

```tsx
useEffect(() => {
  if (selectedProject) {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }
}, [selectedProject]);
```

---

## Assets & Media

### Mídia Principal

- Resolvida via `resolveProjectMedia` / `resolveProjectHoverMedia`
- Suporta: imagem, vídeo (MP4), HTML (iframe YouTube)
- `object-fit: cover`, `object-position` configurável

### Galeria (Tipo B)

- Array `project.gallery[]` de URLs
- Renderizada com stagger 80ms após 1120ms

---

## Estado Validado

- ✅ Timeline canônica 0→1500ms respeitada
- ✅ Focus restoration: card original → gallery → main-content (fallback chain)
- ✅ Escape key + backdrop click + close button
- ✅ Body lock/unlock sincronizado
- ✅ Reduced motion: timeline comprimida (fade apenas)
- ✅ Zero layout shift
- ✅ Build check passa
