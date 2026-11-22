# Hero + Video Manifesto — Documentação da Seção

**Componentes:** `HomeHero`, `HeroCopy`, `GhostSceneWrapper`, `VideoManifesto`  
**Configuração:** `src/config/content.ts` (`HOME_CONTENT.hero`), `src/config/brand.ts` (`BRAND.assets.video`)

---

## 1. Hero (`HomeHero`)

### Objetivo

Estabelecer a proposta editorial principal da HOME com impacto visual e assinatura Ghost: mensagem curta, ambiente imersivo 3D e direção para continuidade da jornada.

---

### Estrutura de Conteúdo

| Elemento               | Conteúdo                                             |
| ---------------------- | ---------------------------------------------------- |
| **Tag**                | `[BRAND AWARENESS]` (mono, 19px, opacity 60%)        |
| **Headline (Desktop)** | `Você não vê` / `o design.` (2 linhas)               |
| **Headline (Mobile)**  | `Você não` / `vê o` / `design.` (3 linhas)           |
| **Subheading**         | `Mas ele vê você.` (cor: `#d9dade`)                  |
| **CTA**                | `step inside →` (destino: `#sobre` ou próxima seção) |

---

### Identidade Visual

| Token                   | Valor     | Uso             |
| ----------------------- | --------- | --------------- |
| `--color-bluePrimary`   | `#0048ff` | CTA principal   |
| `--background`          | `#040013` | Fundo base      |
| `--color-text`          | `#fcffff` | Texto principal |
| `--color-textSecondary` | `#a1a3a3` | Tag, subheading |

---

### Animação de Entrada (Textos)

```tsx
// Framer Motion variants
initial: {
  opacity: 0,
  scale: 0.92,
  y: 60,
  filter: "blur(10px)"
}
animate: {
  opacity: 1,
  scale: [1.02, 1],
  y: 0,
  filter: "blur(0px)"
}
transition: {
  duration: 1.2,
  ease: [0.25, 0.46, 0.45, 0.94]
}
```

---

### Atmosfera Ghost (WebGL) — `GhostSceneWrapper`

**Tecnologia:** React Three Fiber + Three.js (Vanilla Three.js para performance)

#### Elementos da Cena

| Elemento        | Descrição                                                         |
| --------------- | ----------------------------------------------------------------- |
| **Fantasma 3D** | `SphereGeometry(2,40,40)` com vértices deformados (saia ondulada) |
| **Material**    | `MeshStandardMaterial` com alta emissividade (`#0080ff`)          |
| **Olhos**       | Esferas menores com glow transparente                             |
| **Fireflies**   | 20 vagalumes (esferas amarelas + `PointLight`)                    |
| **Partículas**  | Pool de formas pequenas (esfera/tetraedro) seguem movimento       |

#### Performance Adaptativa

| Dispositivo | Fireflies | Partículas | Post-Processing | Pixel Ratio |
| ----------- | --------- | ---------- | --------------- | ----------- |
| Desktop     | 20        | 50         | ✅              | 2x          |
| Tablet      | 10        | 25         | ❌              | 1x          |
| Mobile      | 5         | 10         | ❌              | 1x          |

#### Interação

- **Desktop:** Fantasma segue cursor suavemente (lerp)
- **Todos:** Flutuação constante via sin/cos
- **Touch:** Apenas flutuação (sem mouse tracking)

#### Fallbacks

| Condição                 | Fallback                        |
| ------------------------ | ------------------------------- |
| `prefers-reduced-motion` | Gradiente estático CSS radial   |
| WebGL indisponível       | Imagem SVG estática do fantasma |

#### Carregamento

```tsx
const GhostScene = dynamic(() => import('./GhostScene'), {
  ssr: false,
  loading: () => <div className="bg-[#040013]" />,
});
```

---

### Acessibilidade (Hero)

- Canvas: `role="presentation"` + `aria-hidden="true"`
- Descrição alternativa via `.sr-only`:
  ```
  Animação decorativa de um fantasma flutuante
  com partículas luminosas que seguem o movimento do cursor
  ```
- Contraste texto/fundo: 19.5:1 (WCAG AAA)
- `prefers-reduced-motion` desabilita WebGL + animações complexas

---

## 2. Video Manifesto (`VideoManifesto`)

### Objetivo

Apresentar resumo poético do trabalho através de vídeo fullscreen, posicionado logo após Hero.

---

### Layout

- Seção fullscreen (colada às paredes): `width: 100vw`, `aspect-ratio: 16/9`
- Sem padding lateral

---

### Comportamento do Vídeo

```html
<video
  autoplay
  loop
  muted
  playsinline
  preload="metadata"
  src="VIDEO-APRESENTACAO-PORTFOLIO.mp4"
  poster="poster.jpg"
/>
```

**Controles:**

- Botão de som sempre visível (desktop e mobile)
- Tap/click = toggle mute
- Ao sair da seção (IntersectionObserver) → muta automaticamente

---

### Overlay e Metadados

**Gradiente:**

```css
background: radial-gradient(
  120% 120% at 70% 30%,
  rgba(0, 0, 0, 0) 0%,
  rgba(0, 0, 0, 0.55) 70%,
  rgba(0, 0, 0, 0.75) 100%
);
```

**Texto (bottom-left):**

```
Showreel 2025
Strategy • Branding • Motion
```

---

### Animação de Entrada

```tsx
initial: { opacity: 0, scale: 0.95, y: 20 }
animate: { opacity: 1, scale: 1, y: 0 }
transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
```

---

### Otimização

**Lazy Loading:**

- IntersectionObserver com `rootMargin: "200px"`
- Carrega apenas quando próximo da viewport

**Qualidade Adaptativa:**

```js
if (effectiveType === '4g' || '5g') → HD (1080p)
else → SD (720p)
```

---

### Assets (Cloudflare R2 CDN)

| Asset              | Path R2                                                                   |
| ------------------ | ------------------------------------------------------------------------- |
| Video HD (Desktop) | `site-assets/home/video.manifesto.desk.mp4`                               |
| Video SD (Mobile)  | `site-assets/home/video.manifesto.mobile.mp4`                             |
| Poster Desktop     | `site-assets/home/video.manifesto.desk.poster.webp` (quando disponível)   |
| Poster Mobile      | `site-assets/home/video.manifesto.mobile.poster.webp` (quando disponível) |

**Configuração:** `src/config/brand.ts` → `BRAND.assets.video.manifesto` / `manifestoMobile`

---

### Responsividade

| Breakpoint | Comportamento                                                              |
| ---------- | -------------------------------------------------------------------------- |
| Desktop    | Fullscreen 16:9, controles visíveis                                        |
| Mobile     | Aspect ratio mantido, touch target 48×48px, padding `p-4`, texto `text-sm` |

---

## Estado Validado

- ✅ Hero: WebGL carrega condicionalmente (suporte + motion gate), fallback gracioso
- ✅ Video Manifesto: Lazy load via IntersectionObserver, mute automático ao sair da viewport
- ✅ Assets servidos via Cloudflare R2 CDN (`https://assets.portfoliodanilo.com`)
- ✅ Build check: 0 erros, 0 warnings
- ✅ Deploy Cloudflare Workers: HTTP/2 200 OK
