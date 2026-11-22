# Prova & Autoridade — Documentação da Seção

**Componente:** `AboutProof` (`src/components/sobre/sections/AboutProof.tsx`)  
**Configuração:** `src/config/content.ts` (`ABOUT_CONTENT.proof`)  
**Assets:** Reutiliza `ClientsBrandsSection` (logos de clientes via R2)

---

## Objetivo

Apresentar depoimentos, métricas reais e marcas parceiras de confiança — âncora de credibilidade antes do Fechamento.

---

## Layout

### Desktop

- Container: max-width 1680px, padding grid system
- Grid 2 colunas: Métricas (esquerda) + Depoimentos/Logos (direita)
- Background: `#040013`

### Mobile

- Stack vertical: Métricas → Depoimentos → Logos
- Padding: `px-6`

---

## Conteúdo

### Eyebrow

```
PROVA
```

- Cor: `#4fe6ff` (blueAccent), uppercase, tracking-wide, text-sm

### Título (2 linhas)

```
Marcas que
confiaram no processo.
```

- "Marcas que" → branco, "confiaram no processo." → `#0048ff` (bluePrimary)
- font-display, clamp 40-72px

---

## Métricas (3 cards)

| Métrica | Valor        | Label                 |
| ------- | ------------ | --------------------- |
| 1       | `12+ anos`   | de liderança criativa |
| 2       | `+14 marcas` | líderes atendidas     |
| 3       | `+3.500`     | peças e campanhas/ano |

### Estilo Card

- Background: `bg-white/5` (Glass) + `backdrop-blur-md`
- Border: `border-white/10`
- Padding: 24px
- Border-radius: 12px
- Valor: font-display, 48-64px, branco
- Label: text-body, `#a1a3a3` (textSecondary)

---

## Depoimentos (Testimonials)

> **Nota:** Slots vazios não renderizam (nada de números/depoimentos inventados). Logos vêm de `HOME_CONTENT.clients.logos` (reais, via Supabase/R2).

### Estrutura (quando houver dados)

```tsx
interface Testimonial {
  quote: string;
  author: string;
  role: string;
}
```

### Layout

- Carousel ou grid responsivo
- Quote em itálico, aspas estilizadas
- Author + role abaixo
- Avatar/Logo da empresa (se disponível)

---

## Marcas / Logos (Reutiliza ClientsBrandsSection)

- Barra full-width `bg-[#0048ff]`
- Headline: `marcas com as quais já trabalhei`
- Grid responsivo: `clients.strip.1-12.svg` via R2 CDN
- Ver `site-closure.md` → `ClientsBrandsSection` para detalhes completos

---

## Animações

### Scroll Reveal (Framer Motion)

```tsx
initial={{ opacity: 0, y: 24 }}
whileInView={{ opacity: 1, y: 0 }}
transition={{ duration: 0.6, ease: GHOST_EASE }}
viewport={{ once: true }}
```

### Stagger (Métricas)

```tsx
transition={{ staggerChildren: 0.08 }}
```

### Hover (Métricas)

```tsx
whileHover={{ scale: 1.02, y: -2 }}
```

---

## Acessibilidade

- Contraste: 21:1 (`#fcffff` sobre `#040013`)
- Semântica: `<section>` + heading hierarchy (H2 → H3)
- `prefers-reduced-motion`: fade simples sem stagger
- Keyboard navigable

---

## Assets (Cloudflare R2 CDN)

| Asset        | Path                                         |
| ------------ | -------------------------------------------- |
| Client Logos | `site-assets/clients/clients.strip.1-12.svg` |

---

## Estado Validado

- ✅ Métricas reais (sem dados inventados)
- ✅ Fallback gracioso quando depoimentos vazios
- ✅ Reutiliza `ClientsBrandsSection` (DRY)
- ✅ Build check passa
