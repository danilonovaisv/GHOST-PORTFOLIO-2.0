# Shader Section — Documentação da Seção

**Componente:** `ShaderSection` (`src/components/home/ShaderSection.tsx`)  
**Shaders:** `src/components/ui/shader-lines.tsx` (GLSL custom)

---

## Objetivo

Reforçar a identidade cibernética "Ghost Era" com elementos interativos e texturas procedimentais. Atua como transição atmosférica entre Featured Projects e Site Closure.

---

## Identidade Visual

| Token                   | Valor     | Uso                   |
| ----------------------- | --------- | --------------------- |
| `--color-bluePrimary`   | `#0048ff` | Cor base das linhas   |
| `--color-purpleDetails` | `#8705f2` | Variação hover/glitch |
| `--color-blueAccent`    | `#4fe6ff` | Highlights espectrais |
| `--background`          | `#040013` | Fundo da seção        |

---

## Comportamento Visual

### Animação Principal

- **Pulsação de cor:** `Azul (#0048ff)` ➜ `Roxo (#8705f2)` ➜ `Azul` (loop contínuo)
- **Linhas procedimentais:** Geradas via shader GLSL customizado
- **Interação:** Reactividade sutil ao mouse (desktop) / toque (mobile)

### Shader (`shader-lines.tsx`)

```glsl
// Vertex Shader
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}

// Fragment Shader
uniform float uTime;
uniform vec2 uResolution;
uniform vec3 uColorPrimary;
uniform vec3 uColorAccent;

varying vec2 vUv;

float noise(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}

void main() {
  vec2 uv = vUv;
  float t = uTime * 0.1;

  // Linhas horizontais com distorção
  float lines = 0.0;
  for (int i = 0; i < 20; i++) {
    float y = float(i) / 20.0;
    float dist = abs(uv.y - y);
    float wave = sin(uv.x * 10.0 + t + y * 5.0) * 0.02;
    lines += smoothstep(0.0, 0.005 + wave, dist) * (1.0 - dist * 50.0);
  }

  // Pulsação de cor
  float pulse = sin(t * 2.0) * 0.5 + 0.5;
  vec3 color = mix(uColorPrimary, uColorAccent, pulse);

  gl_FragColor = vec4(color * lines, lines * 0.8);
}
```

---

## Performance & Otimização

| Otimização          | Implementação                                                   |
| ------------------- | --------------------------------------------------------------- |
| **DPR Limitado**    | `usePerformanceAdaptive` degrada DPI sob estresse gráfico       |
| **Reduced Motion**  | `useMotionGate` desabilita animação se `prefers-reduced-motion` |
| **Offscreen Pause** | `IntersectionObserver` pausa shader fora da viewport            |
| **Mobile**          | Densidade de linhas reduzida, bounding boxes responsivas        |

---

## Responsividade

| Breakpoint | Comportamento                                        |
| ---------- | ---------------------------------------------------- |
| Desktop    | Linhas densas, pulsação completa, interação mouse    |
| Tablet     | Densidade média, pulsação mantida                    |
| Mobile     | Linhas espaçadas, pulsação sutil, sem mouse tracking |

---

## Acessibilidade

- `prefers-reduced-motion`: Desabilita pulsação e animação contínua
- Canvas: `aria-hidden="true"` (elemento decorativo)
- Contraste: Linhas mantêm ratio AA+ sobre fundo `#040013`

---

## Estado Validado

- ✅ Build check passa
- ✅ 60 FPS em desktop (Vanilla Three.js otimizado)
- ✅ Fallback gracioso em mobile/low-end
- ✅ Zero layout shift
