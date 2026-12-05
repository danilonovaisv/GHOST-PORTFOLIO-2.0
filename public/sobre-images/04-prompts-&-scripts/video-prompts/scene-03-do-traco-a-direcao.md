# Cena 03 | Do traço à direção

Veo 3.1 · Image-to-Video · 8 s · 1080p · 16:9 · áudio nativo

- Frame A para anexar no Google Flow: [KF-03.png](../../02-keyframes/KF-03.png)
- Frame B para conferência do enquadramento final: [KF-04.png](../../02-keyframes/KF-04.png)

## 🔍 Diagnóstico Visual da Transição

- **Âncoras travadas.** Celular, caneca e porta-canetas permanecem apoiados na mesa. A pessoa continua no laptop.
- **Vetor de câmera identificado.** Travelling lateral à direita, rente à mesa. A câmera analógica sai à esquerda e a caneca assume o primeiro plano.
- **Dinâmica cinética.** Entre 0 e 8 s, o Ghost acompanha a travessia por trás dos objetos e termina atrás do porta-canetas. O foco termina na caneca, com o celular à frente.

## 🎬 Opção 1 · Prompt em Texto Direto (Google Flow / Web UI)

```text
Begin exactly at the supplied image and continue in one unbroken take. Keep the set rigid and preserve existing inscriptions on their surfaces. Over eight seconds, track right at desk height in one smooth move from the still camera to the mug. Settle with the phone in front, the pen holder on screen right and the laptop soft in the left background. The mascot glides behind the foreground props and steadies behind the pen holder. In the background, the person presses a single key. The Ghost mascot floats throughout the shot with no arms, hands, legs or feet in any frame. The book stack exits on screen left by parallax. The mascot's reflection follows its glide across the desk as the props stay anchored. Transfer focus once from the still camera to the mug and hold it there.

Audio: SFX: A soft fabric sweep during the glide and one muted keyboard click on contact. Ambient: Steady, low studio room tone throughout. No music or dialogue.
```

**Negative Prompt Mandatório**

```text
no subtitles, no captions, no on-screen text, morphing geometry, warped props, visual drift, jerky camera, no text overlays, floating text, warped geometry, morphing labels, deformed hands, hard cut, dissolve, digital zoom, flicker, duplicate mascot, missing headphones, sliding desk props, duplicated phone, pens intersecting the mascot, migrating mug lettering, arms on the Ghost mascot, hands on the Ghost mascot, legs on the Ghost mascot, feet on the Ghost mascot, fabric folds shaped like limbs
```
