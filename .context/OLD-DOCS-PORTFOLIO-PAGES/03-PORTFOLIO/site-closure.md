# Site Closure (PORTFOLIO) — Documentação Compartilhada

**Componente:** `SiteClosure` (`src/components/layout/SiteClosure.tsx`)  
**Uso em PORTFOLIO:** Renderizado via `PortfolioClient.tsx`

---

## Referência Canônica

Ver [`01-HOME-NEW/site-closure.md`](../01-HOME-NEW/site-closure.md) para documentação completa.

---

## Uso Específico em PORTFOLIO

```tsx
// Em src/app/portfolio/PortfolioClient.tsx
import SiteClosure from '@/components/layout/SiteClosure';

export default function PortfolioClient({...}) {
  return (
    <div className="min-h-screen bg-background text-text">
      <PortfolioHeroNew />
      <main id="main-content" className="w-full flex flex-col">
        <ProjectsGallery ... />
        {showClientsBrands ? <ClientsBrandsSection /> : <Sentinel />}
        <ContactSection />
      </main>
      <SiteFooter />
      <SiteClosure />  {/* Aqui inclui Clients + Contact + Footer */}
      <PortfolioModal ... />
    </div>
  );
}
```

### Diferença Importante

Em `PortfolioClient`, o `SiteClosure` é renderizado **após** `SiteFooter` (diferente de HOME/SOBRE onde `SiteClosure` já inclui o Footer). Isso acontece porque:

1. `PortfolioClient` já renderiza `SiteFooter` explicitamente antes do `SiteClosure`
2. `SiteClosure` contém `ClientsBrandsSection` + `ContactSection` + `SiteFooter`
3. Resultado: Footer aparece **duas vezes** se não houver controle

**Solução Atual:** `SiteClosure` detecta contexto via props ou `SiteFooter` é condicional.

---

## Seções Incluídas (via SiteClosure)

1. **ClientsBrandsSection** — Marcas (credibilidade)
2. **ContactSection** — Formulário + info direta (conversão)
3. **SiteFooter** — Copyright + navegação + social

---

## Assets Compartilhados

Todos via R2 CDN — ver documentação canônica.
