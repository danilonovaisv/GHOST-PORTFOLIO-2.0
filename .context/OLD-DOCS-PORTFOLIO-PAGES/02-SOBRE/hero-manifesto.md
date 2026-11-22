# Hero / Manifesto (SOBRE) — Documentação da Seção

**Componente:** `AboutHero` (`src/components/sobre/sections/AboutHero.tsx`)  
**Configuração:** `src/config/content.ts` (`ABOUT_CONTENT.hero`), `src/lib/video-assets.ts` (`RESPONSIVE_VIDEOS.aboutHero`)

---

## Objetivo

Estabelecer presença sem exposição. Primeiro contato silencioso — "Quem é o Danilo".

---

## Layout

### Desktop (≥1024px)

| Propriedade | Valor                                                          |
| ----------- | -------------------------------------------------------------- |
| Altura      | `100vh`                                                        |
| Vídeo       | `site-assets/about/hero/about.hero.desktop_video.mp4` (R2 CDN) |
| Overlay     | Gradiente `from-background/90 to-background/40` (horizontal)   |
| Grid        | 12 colunas (max-width 1680px)                                  |
| Composição  | Cols 1-6: espaço negativo + vídeo / Cols 7-12: bloco de texto  |

```tsx
<section className="relative h-screen w-full overflow-hidden">
  <video className="absolute inset-0 w-full h-full object-cover" />
  <div className="absolute inset-0 bg-gradient-to-r from-background/90 to-background/40" />
  <div className="relative h-full max-w-[1680px] mx-auto px-6 md:px-12 lg:px-16 xl:px-24">
    <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-4 md:gap-8 h-full items-center">
      <div className="hidden lg:block lg:col-span-6" /> {/* Espaço negativo */}
      <div className="col-span-4 md:col-span-8 lg:col-span-6 text-right">
        {' '}
        {/* Texto */}{' '}
      </div>
    </div>
  </div>
</section>
```

### Mobile (<768px)

| Propriedade  | Valor                                                         |
| ------------ | ------------------------------------------------------------- |
| Vídeo        | `site-assets/about/hero/about.hero.mobile_video.mp4` (R2 CDN) |
| Altura vídeo | 45–55vh (`object-fit: cover`, foco no rosto)                  |
| Overlay      | Gradiente `bg-gradient-to-b from-background/80 to-background` |
| Texto        | Abaixo do vídeo, centralizado, `min-height: 100vh`            |

---

## Conteúdo Textual

### H1

```
Sou Danilo Novais.
```

### Manifesto (H1 - linha a linha)

```
Você não vê tudo
o que eu faço. Mas
sente quando
funciona.
```

### Subtítulo (H3)

```
Crio design que observa, entende
e guia experiências com intenção,
estratégia e tecnologia — na medida certa.
```

**Destaques:** "Danilo Novais", "não vê tudo", "funciona" em `#0048ff`

---

## Animação (Framer Motion)

| Frame | Estado                     |
| ----- | -------------------------- |
| 0%    | `opacity: 0`, `blur: 10px` |
| 30%   | Linha 1 aparece            |
| 60%   | Linha 2 aparece            |
| 100%  | Texto completo             |

- Entrada linha a linha
- Delay entre linhas: 0.2–0.4s
- Duração total: 1.4s
- Easing: `cubic-bezier(0.22, 1, 0.36, 1)` (GHOST_EASE)

---

## Assets (Cloudflare R2 CDN)

| Asset         | Path R2                                               |
| ------------- | ----------------------------------------------------- |
| Video Desktop | `site-assets/about/hero/about.hero.desktop_video.mp4` |
| Video Mobile  | `site-assets/about/hero/about.hero.mobile_video.mp4`  |

**Configuração:** `src/lib/video-assets.ts` → `RESPONSIVE_VIDEOS.aboutHero`

---

## Acessibilidade

- `section` com `aria-labelledby="about-hero-title"`
- `h1#about-hero-title` (sr-only) com texto completo concatenado
- Contraste: 21:1 (`#fcffff` sobre `#040013`)
- `prefers-reduced-motion`: desabilita paralaxe/blur, mantém fade simples
- Semântica: `section` + `h1` único

---

## Performance

- Vídeo: `preload="metadata"`, lazy load via IntersectionObserver
- `object-fit: cover` (desktop) / `object-fit: cover` + `object-position: top` (mobile)
- Gradiente overlay garante legibilidade sobre qualquer frame
