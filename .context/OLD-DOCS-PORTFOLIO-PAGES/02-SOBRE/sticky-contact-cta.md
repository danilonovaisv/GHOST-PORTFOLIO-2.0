# Sticky Contact CTA — Documentação da Seção

**Componente:** `StickyContactCTA` (`src/components/sobre/sections/StickyContactCTA.tsx`)  
**CTA:** `AntigravityCTA` (reuso global)

---

## Objetivo

Facilitar conversão fluida durante a leitura da página Sobre — CTA persistente visível em telas grandes e mobile.

---

## Comportamento

### Desktop (≥1024px)

- **Posição:** Fixed, bottom-right (safe-area)
- **Z-index:** `--z-layer-cta` (40)
- **Sempre visível** durante scroll da página
- **Oculto** quando seção Contato (`#contact`) entra na viewport (IntersectionObserver)

### Mobile (<768px)

- **Posição:** Fixed, bottom-center, full-width (menos padding)
- **Z-index:** `--z-layer-cta` (40)
- **Sempre visível** (sem auto-hide por viewport menor)

---

## Conteúdo

| Propriedade  | Valor                                                      |
| ------------ | ---------------------------------------------------------- |
| **Label**    | `fale comigo`                                              |
| **Destino**  | `#contact` (anchor scroll suave)                           |
| **Variante** | `AntigravityCTA` (pill azul + círculo com seta)            |
| **Tamanho**  | Mobile: 181px / Tablet: 201px / Desktop: 241px (min-width) |

---

## Animação (AntigravityCTA)

### Idle

- Pill: `#0048ff` + Circle: `#0048ff`

### Hover

- Pill: `#0048ff` (estático)
- Circle: `#8705f2` (purpleDetails)
- Icon: rotate `-45deg` → `0deg`
- Circle separa 8px

---

## Lógica de Visibilidade (Desktop)

```tsx
const contactRef = useRef<HTMLDivElement>(null);
const [hide, setHide] = useState(false);

useEffect(() => {
  const observer = new IntersectionObserver(
    ([entry]) => setHide(entry.isIntersecting),
    { rootMargin: '-100px 0px 0px 0px' }
  );
  if (contactRef.current) observer.observe(contactRef.current);
  return () => observer.disconnect();
}, []);
```

- Quando `#contact` entra na viewport (com 100px margem), CTA some
- Animação de saída: `opacity: 1 → 0`, `scale: 1 → 0.95` (300ms)

---

## Acessibilidade

- `role="button"` + `tabIndex={0}` (componente `AntigravityCTA`)
- Focus visible: `ring-2 ring-blueAccent ring-offset-2 ring-offset-background`
- Keyboard: Enter/Space scroll suave para `#contact`
- Touch target: 48×48px mínimo

---

## Assets

- Nenhum asset externo
- Reutiliza `AntigravityCTA` global (`src/components/ui/AntigravityCTA.tsx`)

---

## Estado Validado

- ✅ Desktop: aparece/desaparece corretamente ao chegar em `#contact`
- ✅ Mobile: sempre visível, não atrapalha leitura
- ✅ Scroll suave para `#contact` (Lenis)
- ✅ Build check passa
