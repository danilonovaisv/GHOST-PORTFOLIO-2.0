# Site Closure — Documentação Compartilhada

**Componente:** `SiteClosure` (`src/components/layout/SiteClosure.tsx`)  
**Sub-componentes:** `ClientsBrandsSection`, `ContactSection`, `SiteFooter`  
**Uso:** Compartilhado entre **HOME**, **SOBRE**, **PORTFOLIO** (e **PROJECTS/[slug]**)

---

## Objetivo

Unificar o encerramento do site com credibilidade (Clients), conversão (Contact) e informações legais/navegação (Footer) em um componente coeso e reutilizável.

---

## Arquitetura

```
SiteClosure
├── ClientsBrandsSection  → Marcas/Clientes (credibilidade)
├── ContactSection        → Formulário + Info direta (conversão)
└── SiteFooter            → Copyright + Navegação + Social (encerramento)
```

---

## 1. ClientsBrandsSection

### Objetivo

Construir credibilidade exibindo marcas reconhecíveis.

### Layout (Desktop & Mobile)

| Propriedade | Valor                                                                |
| ----------- | -------------------------------------------------------------------- |
| Background  | `bg-[#0048ff]` (full-width)                                          |
| Headline    | `marcas com as quais já trabalhei` (branco, bold, 2xl, centralizada) |
| Grid        | Responsivo: Mobile 2-3 col → Desktop 6+ col                          |
| Logos       | Brancos (`filter: brightness(0) invert(1)`)                          |

### Assets (Cloudflare R2 CDN)

- **Base URL:** `https://assets.portfoliodanilo.com/site-assets/clients/`
- **Logos:** `clients.strip.1.svg` até `clients.strip.12.svg` (12 total)

### Interações

- **Hover (Desktop):** `scale: 1.04`, `brightness: 1.1` (300ms)
- **Scroll Reveal:** Stagger children 0.03s, `opacity: 0→1`, `y: 12→0`, `scale: 0.9→1`
- **Reduced Motion:** Desabilita stagger

### Acessibilidade

- Alt text: `Logo da empresa [nome]`
- Keyboard navigable (se links)
- Respeita `prefers-reduced-motion`

---

## 2. ContactSection

### Objetivo

Fornecer informações claras de contato e habilitar envio de mensagem.

### Layout Desktop (≥1024px)

- **Duas colunas:**
  - Esquerda: Info de contato + redes sociais
  - Direita: Formulário

### Layout Mobile (<1024px)

- **Vertical:**
  1. Headline + Subheadline
  2. Informações de contato (lista)
  3. Formulário
  4. Links de redes sociais

### Conteúdo

| Campo                | Valor                                        |
| -------------------- | -------------------------------------------- |
| **Headline**         | `contato`                                    |
| **Subheadline**      | `Tem uma pergunta ou quer trabalhar junto?`  |
| **Telefone**         | `+55 (11) 98396-6838` (`tel:+5511983966838`) |
| **Email Principal**  | `danilo@portfoliodanilo.com`                 |
| **Email Secundário** | `dannovaisv@gmail.com`                       |

### Redes Sociais

| Plataforma | URL                                       |
| ---------- | ----------------------------------------- |
| Instagram  | `https://instagram.com/danilo_novais`     |
| Facebook   | `https://facebook.com/danilonovaisvilela` |
| LinkedIn   | `https://linkedin.com/in/danilonovais`    |
| Portfolio  | `https://portfoliodanilo.com`             |
| Twitter    | `https://twitter.com/danilo_novais`       |

### Formulário

| Campo    | Tipo     | Obrigatório |
| -------- | -------- | ----------- |
| Nome     | text     | Sim         |
| Email    | email    | Sim         |
| Mensagem | textarea | Sim         |

**Action:** `POST https://formsubmit.co/danilo@portfoliodanilo.com`
**Botão:** `Enviar Mensagem` | `bg-[#0048ff]` | Hover: `translateY(-1px) scale(1.02)`

### Animações

- **Scroll Reveal:** Section `opacity: 0→1, y: 24→0` (0.6s), fields stagger 60ms
- **Focus:** `ring-2 ring-blue-500 ring-offset-2`
- **Button Hover:** `scale(1.02) translateY(-1px)`
- **Button Tap:** `scale(0.98)`

### Acessibilidade

- Todos inputs com `<label>` associado
- Focus indicators (`focus-visible`)
- Error messages programaticamente associadas
- Touch target mínimo 48×48px (mobile)

---

## 3. SiteFooter

### Objetivo

Informações legais, navegação suplementar e links sociais.

### Layout Desktop (≥1024px)

- **Barra fixa bottom:** `position: fixed`, `bottom: 0`, `z-index: 10`
- **Horizontal:** Copyright (esquerda) | Navegação + Social (direita)
- **Altura:** 48-64px
- **Persistente** (sempre visível)

### Layout Mobile/Tablet (≤1023px)

- **Barra fixa bottom** com altura adaptada
- **Empilhado:** Copyright acima, navegação + social abaixo
- **Safe-area:** Respeita `env(safe-area-inset-bottom)`

### Conteúdo

| Seção         | Conteúdo                                              |
| ------------- | ----------------------------------------------------- |
| **Copyright** | `© 2025 Danilo Novais. Todos os direitos reservados.` |
| **Navegação** | Home, Sobre, Portfólio, Contato                       |
| **Social**    | Instagram, LinkedIn, Twitter (ícones)                 |
| **Legal**     | Privacidade (`/privacidade`)                          |

### Interações

- Links: Hover `underline + #0057FF`
- Social icons: Hover `scale(1.1) + #0057FF`
- Touch targets: 44×44px mínimo

---

## Reutilização entre Páginas

| Página             | Importação                                     |
| ------------------ | ---------------------------------------------- |
| `/` (Home)         | `<SiteClosure />` em `page.tsx`                |
| `/sobre`           | `<SiteClosure />` em `page.tsx`                |
| `/portfolio`       | `<SiteClosure />` em `PortfolioClient.tsx`     |
| `/projects/[slug]` | `<SiteFooter />` em `page.tsx` (apenas Footer) |

**Nota:** Em `/projects/[slug]` usa-se apenas `SiteFooter` (não o `SiteClosure` completo) pois a página de projeto já tem seu próprio contexto de contato/clients.

---

## Assets Compartilhados (R2 CDN)

| Asset        | Path                                             |
| ------------ | ------------------------------------------------ |
| Client Logos | `site-assets/clients/clients.strip.1-12.svg`     |
| Social Icons | Componentes inline (`lucide-react` / custom SVG) |
| Fonts        | `Manrope` / `PPSupplyMono` via `global/fonts/`   |

---

## Estado Validado

- ✅ Build check passa em todas as páginas que usam `SiteClosure`
- ✅ Responsividade consistente (1440px, 375px)
- ✅ Acessibilidade: WCAG AA+, focus management, reduced motion
- ✅ Zero layout shift entre páginas
