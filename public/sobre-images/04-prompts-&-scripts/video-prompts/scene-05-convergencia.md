# Cena 05 | Convergência

Veo 3.1 · Image-to-Video · 8 s · 1080p · 16:9 · áudio nativo

- Frame A para anexar no Google Flow: [KF-05.png](../../02-keyframes/KF-05.png)
- Frame B para conferência do enquadramento final: [KF-06.png](../../02-keyframes/KF-06.png)

## 🔍 Diagnóstico Visual da Transição

- **Âncoras travadas.** Bancada, luminária e objetos mantêm a geometria. A pessoa permanece sentada e volta ao centro do quadro.
- **Vetor de câmera identificado.** Recuo em arco raso até reabrir o plano geral frontal.
- **Dinâmica cinética.** Entre 0 e 8 s, o Ghost avança e vira para a câmera, terminando à direita da pessoa na imagem. O monitor volta à assinatura.

## 🎬 Opção 1 · Prompt em Texto Direto (Google Flow / Web UI)

```text
Begin exactly at the supplied image and continue in one unbroken take. Keep the set rigid and preserve existing inscriptions on their surfaces. Over eight seconds, pull back on a shallow arc into a level frontal wide shot. Settle with the seated person and laptop centered. The mascot glides forward from beside the monitor, turns toward camera and steadies above the desk on screen right of the person. The person stays focused on the laptop and presses one key as the desk returns to view. The Ghost mascot floats throughout the shot with no arms, hands, legs or feet in any frame. As the shot opens, the portfolio view on the monitor changes to its luminous signature within the bezel. Desk reflections shift with the retreat. Deepen focus gradually so the desk and rear workstation resolve in the final wide view.

Audio: SFX: A light fabric flutter as the mascot turns and a single key click at finger contact. Ambient: Steady, low studio room tone throughout. No music or dialogue.
```

**Negative Prompt Mandatório**

```text
no subtitles, no captions, no on-screen text, morphing geometry, warped props, visual drift, jerky camera, no text overlays, floating text, warped geometry, morphing labels, deformed hands, hard cut, dissolve, digital zoom, flicker, duplicate mascot, missing headphones, mirrored studio, mascot settling on screen left, person turning toward the viewer, props appearing out of thin air, arms on the Ghost mascot, hands on the Ghost mascot, legs on the Ghost mascot, feet on the Ghost mascot, fabric folds shaped like limbs
```
