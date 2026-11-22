# Origem Criativa — Documentação da Seção

**Componente:** `AboutOrigin` (`src/components/sobre/sections/AboutOrigin.tsx`)  
**Dados:** `src/components/sobre/origin/data.ts`  
**Animação:** `src/components/sobre/origin/useOriginAnimations.ts` (GSAP ScrollTrigger)

---

## Objetivo

Revelar trajetória criativa através de efeito **mask reveal pinned** — imagens emergem de baixo para cima como "memórias sendo descobertas".

---

## Stack Técnica

- **GSAP 3.13** + **ScrollTrigger** + **Lenis**
- Referência visual: CodePen `KwMgWMG`

---

## Layout Desktop (≥1024px)

### Grid

- **2 colunas fixas:**
  - Esquerda (300px mín): textos
  - Direita (540px máx): imagens pinned
- Container: 1680px max-width
- Gap: 60px
- Padding: 2rem

```tsx
<div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-8 md:gap-12">
  {/* Textos - Esquerda */}
  <div className="col-span-4 md:col-span-8 lg:col-span-6 space-y-24">
    {/* 4 blocos de texto */}
  </div>
  {/* Imagens Pinned - Direita */}
  <div className="hidden lg:block lg:col-span-6 sticky top-24 h-fit">
    {/* 4 imagens com mask reveal */}
  </div>
</div>
```

### Imagens (R2 CDN)

| #   | Path R2                                         | Dimensões |
| --- | ----------------------------------------------- | --------- |
| 1   | `site-assets/about/origin/origin2/cena-01.webp` | 2500×1406 |
| 2   | `site-assets/about/origin/origin2/cena-02.webp` | 2500×1406 |
| 3   | `site-assets/about/origin/origin2/cena-03.webp` | 2500×1406 |
| 4   | `site-assets/about/origin/origin2/cena-04.webp` | 2500×1406 |

**Estilo:** `object-fit: cover`, `border-radius: 24px`, `blur(4px)` → `blur(0)`, `opacity: 0.85` → `1`

---

## Layout Mobile (<768px)

- Stack vertical intercalado: Texto → Imagem
- Ordem controlada via CSS `order`
- Imagens: 400–400px
- Container padding: `px-6`

---

## Conteúdo (4 Blocos)

### 1. O QUE PERMANECE

```
Antes da técnica, o olhar. Filtrar ruído, reconhecer substância.
```

- Imagem: `cena-01.webp`
- Texto alinhado à direita, -10% vertical

### 2. DO TRAÇO À INTENÇÃO

```
Rabiscos viram direção. Instinto lapidado em rigor composicional.
```

- Imagem: `cena-02.webp`
- Texto alinhado à esquerda, -10% vertical

### 3. A DESCOBERTA DO INVISÍVEL

```
Design não enfeita — conduz. Invisível na tipografia, ritmo, espaço.
```

- Imagem: `cena-03.webp`
- Texto alinhado à direita, -10% vertical

### 4. EXPANSÃO COM PROPÓSITO

```
Comunicação, design, IA convergem. Tech amplifica método, não substitui visão.
```

- Imagem: `cena-04.webp`
- Texto alinhado à esquerda, -10% vertical

---

## Animação GSAP & Parallax (Ghost System v3.0)

O motor utiliza arquitetura de **dupla paralaxe tridimensional** acoplada ao `ScrollTrigger` e `Lenis`, com escrita direta no DOM em 60 FPS:

### 1. Lazy Parallax (Fundo Lento — 16.7% da velocidade do slide)

- **Ratio R (`IMG_HEIGHT_RATIO`):** `1.2` (Wrapper com `120dvh`, `-60dvh`, `100vw`, `-50vw`).
- **Fórmula:**
  $$\text{imgY} = -\frac{dy}{1.2} \quad \text{onde} \quad dy = \text{slideCenter} - \text{viewCenter}$$
- **Transform:** `translate3d(0, ${imgY.toFixed(2)}px, 0)` em `[data-slide-image]`.

### 2. Parallax-Lead no Conteúdo em Saída (42% de avanço)

- **Fator de Aceleração (`PARALLAX_FACTOR`):** `0.42`.
- **Fórmula:** Quando o slide entra em fase de saída ($dy < 0$):
  $$cy = dy \times 0.42$$
- **Transform:** `translate3d(0, ${cy.toFixed(2)}px, 0)` em `[data-origin-content]`.
- **Efeito:** O texto acelera para fora a 142% da velocidade de rolagem enquanto a imagem de fundo fica para trás a 16.7%, criando profundidade multicamadas real.

### 3. Desktop (Stage Pinned + Trilha ScrollTrigger)

- Stage widescreen (~94vw) com pin e crossfade suave entre os 4 capítulos.
- Navegação lateral via HUD vertical (`CinemaReelRightRail`) com clique direto e sincronização com Lenis.

### 4. Mobile (Cards Empilhados com Parallax Contínuo)

- Cada frame calcula seu próprio $dy$ relativo ao centro da viewport durante o scrub, aplicando exatamente as mesmas constantes $R = 1.2$ e `PARALLAX_FACTOR = 0.42`.

### 5. Acessibilidade & Reduced Motion

- Respeito estrito a `prefers-reduced-motion: reduce`: transforms de parallax zerados (`translate3d(0, 0, 0)`) e transição puramente por opacidade estática.

---

## Identidade Visual

| Elemento     | Especificação                                                 |
| ------------ | ------------------------------------------------------------- |
| Cores        | `#040013` → `#0a001a`, `#fcffff` (texto), `#0048ff` (H1)      |
| Tipografia   | Manrope: H1 800 (32-48px), H3 400 (16-20px), line-height: 1.6 |
| Espaçamentos | Container 1680px, gap 60px, padding 2rem                      |
| Bordas       | `border-radius: 24px`                                         |

---

## Responsividade

| Breakpoint | Comportamento                                      |
| ---------- | -------------------------------------------------- |
| < 560px    | Stack vertical, imgs 280px, padding 10px           |
| 560–768px  | Stack, imgs 360px, gap 20px                        |
| 769–1024px | 2-col, right flexível, gap 30px                    |
| 1024px+    | Pin completo, textos 356px fixos, max-width 1100px |
| > 1440px   | Container limitado, centralizado                   |

---

## Acessibilidade

- Semântica: `<section class="origem-criativa">` + H1 por bloco
- ALT texts descritivos (ex: "O que permanece - essência que sobrevive...")
- Contraste: 21:1 (`#fcffff` sobre `#040013`)
- Navegação por teclado nativa
- `prefers-reduced-motion`: suporte (desabilita scrub, mantém fade)
- SEO: H1 único "Origem" + H3s hierárquicos
- Performance: `loading="lazy"`, GPU `transform`/`clip-path`

---

## Assets (Cloudflare R2 CDN)

| Imagem  | Path R2                                         |
| ------- | ----------------------------------------------- |
| Cena 01 | `site-assets/about/origin/origin2/cena-01.webp` |
| Cena 02 | `site-assets/about/origin/origin2/cena-02.webp` |
| Cena 03 | `site-assets/about/origin/origin2/cena-03.webp` |
| Cena 04 | `site-assets/about/origin/origin2/cena-04.webp` |

---

## Estado Validado

- ✅ GSAP ScrollTrigger pin + mask reveal funcional
- ✅ 60 FPS (GPU `transform`/`clip-path`)
- ✅ Mobile parallax via IntersectionObserver
- ✅ Reduced motion: desabilita scrub, mantém fade
- ✅ Assets servidos via R2 CDN
