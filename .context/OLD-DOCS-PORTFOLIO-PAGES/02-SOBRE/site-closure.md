# Site Closure (SOBRE) — Documentação Compartilhada

**Componente:** `SiteClosure` (`src/components/layout/SiteClosure.tsx`)  
**Uso:** Compartilhado entre **HOME**, **SOBRE**, **PORTFOLIO**

---

## Referência Canônica

Ver [`01-HOME-NEW/site-closure.md`](../01-HOME-NEW/site-closure.md) para documentação completa.

---

## Uso Específico em SOBRE

```tsx
// Em /app/sobre/page.tsx
import SiteClosure from '@/components/layout/SiteClosure';

export default function AboutPage() {
  return (
    <main>
      {/* ... seções anteriores ... */}
      <StickyContactCTA />
      <SiteClosure />
    </main>
  );
}
```

### Seções Incluídas

1. **ClientsBrandsSection** — Marcas (credibilidade)
2. **ContactSection** — Formulário + info direta (conversão)
3. **SiteFooter** — Copyright + navegação + social

---

## Diferenças vs HOME

| Aspecto    | HOME                  | SOBRE                          |
| ---------- | --------------------- | ------------------------------ |
| Posição    | Final da página       | Após `StickyContactCTA`        |
| Contexto   | Encerramento geral    | Encerramento narrativo da bio  |
| Sticky CTA | Não (usa CTA do Hero) | Sim (`StickyContactCTA` antes) |

---

## Assets Compartilhados

Todos os assets (client logos, fonts, social icons) servidos via R2 CDN — ver documentação canônica.
