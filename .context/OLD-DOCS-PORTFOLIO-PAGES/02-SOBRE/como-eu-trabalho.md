# Como Eu Trabalho — Documentação da Seção

**Componente:** `AboutMethod` (`src/components/sobre/sections/AboutMethod.tsx`)  
**Configuração:** `src/config/content.ts` (`ABOUT_CONTENT.method`), `src/lib/video-assets.ts` (`RESPONSIVE_VIDEOS.aboutMethod`)

---

## Objetivo

Gerar confiança racional através do método. Mostrar que criatividade é suportada por processo.

---

## Layout Desktop (≥1024px)

| Propriedade                | Valor                                                                                                       |
| -------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Altura                     | ~120vh                                                                                                      |
| Vídeo                      | `site-assets/about/method/about.method.desktop_video.mp4` (R2 CDN)                                          |
| Overlay                    | Gradiente linear horizontal: `from-[rgba(10,10,20,0.85)] via-[rgba(10,10,20,0.65)] to-[rgba(10,10,20,0.4)]` |
| Grid                       | 12 colunas (max-width 1680px)                                                                               |
| Coluna conteúdo (esquerda) | Colunas 2–7                                                                                                 |
| Área visual (direita)      | Colunas 8–12                                                                                                |

```tsx
<section className="relative w-full min-h-[120vh]">
  <video
    className="absolute inset-0 w-full h-full object-cover"
    autoPlay
    loop
    muted
    playsInline
  />
  <div className="absolute inset-0 bg-gradient-to-r from-[rgba(10,10,20,0.85)] via-[rgba(10,10,20,0.65)] to-[rgba(10,10,20,0.4)]" />
  <div className="relative max-w-[1680px] mx-auto px-6 md:px-12 lg:px-16 xl:px-24 py-24">
    <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-8">
      <div className="col-span-4 md:col-span-8 lg:col-span-7 flex flex-col justify-center">
        {/* Título, texto, lista */}
      </div>
      <div className="hidden lg:block lg:col-span-5" />
    </div>
  </div>
</section>
```

---

## Layout Mobile (<768px)

| Propriedade | Valor                                                   |
| ----------- | ------------------------------------------------------- |
| Vídeo       | Mesmo arquivo desktop (`object-position: right center`) |
| Gradiente   | Vertical no fim (sem overlay pesado)                    |
| Layout      | 1 coluna, padding `px-6`                                |
| Conteúdo    | Inicia no meio do vídeo para baixo                      |

---

## Conteúdo

### Título (font-h1, alinhado à esquerda no desktop / centralizado no mobile)

```
Criatividade com método.
Impacto sem ruído.
```

- Destaques: "criatividade", "método", "impacto", "ruído" em `#0048ff`
- Font-size: 44–52px (clamp desktop) / 32–36px (mobile)
- Line-height: 1.15
- Font-weight: 700

### Texto Introdutório (font-h3, branco)

```
Antes da estética, existe intenção.
Antes do layout, existe lógica.
Antes do impacto, existe silêncio.
```

- Font-size: 18–20px (desktop) / 16–17px (mobile)
- Line-height: 1.6
- Opacity: 0.9
- Max-width: 520px (desktop) / 100% (mobile)

### Lista de Processo (6 itens em cards verticais)

| #   | Conteúdo                                              |
| --- | ----------------------------------------------------- |
| 01  | Briefings bem construídos para decisões claras        |
| 02  | Estratégia como base de qualquer criação              |
| 03  | Design com propósito, não só beleza                   |
| 04  | Revisões inteligentes, sem ruído desnecessário        |
| 05  | IA e automações para escalar com qualidade            |
| 06  | Métricas criativas: engajamento, retenção e resultado |

#### Especificações do Card (Desktop)

- Fundo: `rgba(26, 26, 46, 0.7)` + `backdrop-filter: blur(12px)`
- Borda esquerda: 4px sólida `#0048ff`
- Padding: 20–24px
- Margin-bottom: 16–20px
- Border-radius: 6–8px
- Índice em `#0048ff` (01–06)
- Texto em branco

#### Mobile

- Fundo: `rgba(26, 26, 46, 0.85)` (mais sólido)
- Padding: 16–20px
- Margin-bottom: 14–16px

---

## Animações

### Título + Texto Introdutório (Framer Motion)

```tsx
<motion.h2
  initial={{ opacity: 0, filter: 'blur(8px)', y: 30 }}
  whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
  transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
  viewport={{ once: true }}
>
```

### Lista (Stagger)

```tsx
{processItems.map((item, index) => (
  <motion.div
    key={index}
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.5, delay: 0.4 + index * 0.12, ease: 'easeOut' }}
    viewport={{ once: true }}
  >
    {/* Card */}
  </motion.div>
));
```

### Hover (Desktop)

```tsx
<motion.div
  whileHover={{
    opacity: 1,
    x: 4,
    borderLeftWidth: '4px',
    transition: { duration: 0.3 },
  }}
  className="opacity-90"
>
```

---

## Assets (Cloudflare R2 CDN)

| Asset         | Path R2                                                   |
| ------------- | --------------------------------------------------------- |
| Video Desktop | `site-assets/about/method/about.method.desktop_video.mp4` |
| Video Mobile  | Mesmo arquivo (object-position: right center)             |

**Configuração:** `src/lib/video-assets.ts` → `RESPONSIVE_VIDEOS.aboutMethod`

---

## Acessibilidade

- `<h2>` para título da seção
- Cards semânticos com estrutura clara
- Contraste AA/AAA verificado
- `prefers-reduced-motion` respeitado (desabilita animações de entrada, mantém fade)
- Navegação por teclado funcional

---

## Performance

- Vídeo único para ambos breakpoints (otimizado)
- `object-position: right center` no mobile foca área relevante
- Gradiente CSS leve (sem overlay pesado no mobile)
- GPU `transform` para animações
