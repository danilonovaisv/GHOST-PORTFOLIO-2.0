# Cena 02 | O olhar antes da técnica

Veo 3.1 · Image-to-Video · 8 s · 1080p · 16:9 · áudio nativo

- Frame A para anexar no Google Flow: [KF-02.png](../../02-keyframes/KF-02.png)
- Frame B para conferência do enquadramento final: [KF-03.png](../../02-keyframes/KF-03.png)

## 🔍 Diagnóstico Visual da Transição

- **Âncoras travadas.** A câmera analógica permanece sobre os dois livros. A pessoa e o laptop continuam no mesmo posto.
- **Vetor de câmera identificado.** Aproximação diagonal descendente até a altura da mesa. O foco passa da pessoa para o verso da câmera analógica.
- **Dinâmica cinética.** Entre 0 e 8 s, o Ghost desce o suficiente para pairar atrás da câmera analógica, enquanto a pessoa e o laptop recuam à direita em desfoque.

## 🎬 Opção 1 · Prompt em Texto Direto (Google Flow / Web UI)

```text
Begin exactly at the supplied image and continue in one unbroken take. Keep the set rigid and preserve existing inscriptions on their surfaces. Over eight seconds, descend diagonally toward the book stack. Settle at desk height with the back of the still camera dominating the left foreground and the laptop deeper on screen right. The mascot sinks into a low hover just behind the still camera and its hem ripples once as the motion settles. The person continues working in the background. The Ghost mascot floats throughout the shot with no arms, hands, legs or feet in any frame. Let highlights slide over the fixed camera body and desk as the viewpoint drops. Pull focus once from the person to the still camera's rear viewfinder, leaving the person and laptop soft.

Audio: SFX: A faint fabric flutter as the mascot settles. Keep background handling sounds subdued. Ambient: Steady, low studio room tone throughout. No music or dialogue.
```

**Negative Prompt Mandatório**

```text
no subtitles, no captions, no on-screen text, morphing geometry, warped props, visual drift, jerky camera, no text overlays, floating text, warped geometry, morphing labels, deformed hands, hard cut, dissolve, digital zoom, flicker, duplicate mascot, missing headphones, camera shutter release, lens turning toward viewer, changing book lettering, focus hunting, arms on the Ghost mascot, hands on the Ghost mascot, legs on the Ghost mascot, feet on the Ghost mascot, fabric folds shaped like limbs
```
