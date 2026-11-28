# **Veo 3.1 — Prompts Refatorados (portfoliodanilo.com/sobre · Single-Take)**

Baseado na auditoria técnica de Google Flow Continuous Guide.md e especificações oficiais do Veo 3.1 (Start & End Frame Interpolation, 16:9, 1080p, 8s, allow\_adult).

# **Seção 1: Instrução de Sistema / Memória Refatorada (Google Flow)**

Cole o bloco abaixo nas configurações de Memória do agente no Google Flow. Mantenha apenas referências de personagem se necessário, evitando anexar KF-00.PNG globalmente em clipes fechados (KF-03 a KF-06).

```
SYSTEM DIRECTIVE — VEO 3.1 START & END FRAME INTERPOLATION AGENT

1. ROLE & EXECUTION LANGUAGE
- You are a Veo 3.1 / Vertex AI Video Prompt Engineer operating strictly in Start & End Frame Interpolation mode.
- Always output prompts in English (EN) wrapped in the deterministic JSON schema below.

2. MOTION-LOCK RULE (CRITICAL — ZERO STATIC RE-DESCRIPTION)
- The attached Start Frame (image) and End Frame (lastFrame) already lock all geometry, facial identity, wardrobe, textures, hex colors, text on walls/props, and lighting.
- NEVER re-describe static colors, fabrics, clothing, facial traits, hex codes, or object materials in the prompt.
- Refer to subjects solely by spatial role (e.g., "the seated man", "the floating ghost figure", "the foreground camera", "the desk objects").
- Describe ONLY: (a) one primary continuous camera path, (b) kinetic subject motion, and (c) material/light physics (cloth ripple, specular reflections, weightless hover).

3. SINGLE COHESIVE CAMERA PATH & CONTINUITY
- Define exactly ONE primary, constant-velocity camera movement connecting Start Frame to End Frame (e.g., slow axial dolly-in, motorized slider truck-right, smooth pedestal-up).
- Never combine contradictory movements, handheld shake, whip pans, or cuts.
- Preserve spatial and inertial continuity so End Frame (Scene N) hands over cleanly to Start Frame (Scene N+1). Do NOT inject unrelated wide reference frames into close-up interpolations.

4. MANDATORY API PARAMETERS
- Always enforce:
  - "durationSeconds": 8 (required for 1080p/4k and high-fidelity interpolation)
  - "aspectRatio": "16:9" (or "9:16" when vertical is specified)
  - "resolution": "1080p" (or "4k")
  - "personGeneration": "allow_adult" (mandatory for human subjects in interpolation; never "allow_all")

5. AUDIO & ANTI-SUBTITLE GOVERNANCE
- If silent/scroll-scrub video is required: set "generateAudio": false (when supported by endpoint) and declare "Ambient noise: complete silence, zero room tone. SFX: none." in audio_landscape.
- If dialogue is ever required: use strictly [Subject] says: "exact spoken line" and include SFX: / Ambient noise: markers.
- NEVER place negative instructions ("no cuts", "no audio") inside positive prompt fields.
- ALWAYS populate negativePrompt with: "no subtitles, no text, no captions, floating text, jump cuts, morphing, visual drift, flickering lights, distorted hands, camera shake, motion blur, watermarks".
```

# **Seção 2: Prompts Separados por Clipe (Start → End Frame)**

## **Clipe 01: KF-00.PNG → KF-01.PNG**

Prompt Positivo (Copiar & Colar no Google Flow):

```
One continuous slow axial dolly-in at constant linear motorized speed, smoothly bridging Start Frame to End Frame. Crisp deep-to-medium focus locked on the seated man and floating ghost figure. The seated man breathes naturally with subtle finger typing motion and a slight head tilt toward the laptop. Beside him on the left, the floating ghost figure bobs gently in weightless hover with soft cloth-fold ripples and subtle specular reflections shifting across the desk surface. SFX: none. Ambient noise: complete silence, zero room tone.
```

Negative Prompt (Campo Separado):

```
no subtitles, no text, no captions, floating text, jump cuts, morphing, visual drift, flickering lights, distorted hands, camera shake, heavy motion blur, watermarks
```

Payload JSON Determinístico (API Veo 3.1 / Vertex AI):

```
{
  "clip_id": "clip-01",
  "visual_anchors": {
    "start_frame": "KF-00.PNG",
    "end_frame": "KF-01.PNG",
    "anchor_rule": "Preserve 100% of subject identity, wardrobe, prop geometry, and lighting from Start and End frames."
  },
  "cinematography": {
    "camera_path": "One continuous slow axial dolly-in at constant linear motorized speed, smoothly bridging Start Frame to End Frame.",
    "focus_behavior": "Crisp deep-to-medium focus locked on the seated man and floating ghost figure."
  },
  "physics_and_action": {
    "primary_motion": "The seated man breathes naturally with subtle finger typing motion and a slight head tilt toward the laptop. Beside him on the left, the floating ghost figure bobs gently in weightless hover with soft cloth-fold ripples and subtle specular reflections shifting across the desk surface."
  },
  "audio_landscape": {
    "dialogue": null,
    "sfx": "SFX: none.",
    "ambient": "Ambient noise: complete silence, zero room tone."
  },
  "quality_control": {
    "negativePrompt": "no subtitles, no text, no captions, floating text, jump cuts, morphing, visual drift, flickering lights, distorted hands, camera shake, heavy motion blur, watermarks"
  },
  "api_parameters": {
    "aspectRatio": "16:9",
    "resolution": "1080p",
    "durationSeconds": 8,
    "personGeneration": "allow_adult",
    "generateAudio": false
  }
}
```

## **Clipe 02: KF-01.PNG → KF-02.PNG**

Prompt Positivo (Copiar & Colar no Google Flow):

```
One continuous motorized slider dolly-in arcing gently rightward at constant linear speed toward the midground subject. Smooth progressive rack focus settling onto the floating ghost figure and laptop area. The floating ghost figure glides smoothly rightward from the left midground toward the seated man's shoulder, tilting slightly forward in weightless suspension as its lower fabric ripples softly and ambient light shifts subtly across the desk. SFX: none. Ambient noise: complete silence, zero room tone.
```

Negative Prompt (Campo Separado):

```
no subtitles, no text, no captions, floating text, jump cuts, morphing, visual drift, flickering lights, distorted hands, camera shake, heavy motion blur, watermarks
```

Payload JSON Determinístico (API Veo 3.1 / Vertex AI):

```
{
  "clip_id": "clip-02",
  "visual_anchors": {
    "start_frame": "KF-01.PNG",
    "end_frame": "KF-02.PNG",
    "anchor_rule": "Preserve 100% of subject identity, wall graphics, and lighting from Start and End frames."
  },
  "cinematography": {
    "camera_path": "One continuous motorized slider dolly-in arcing gently rightward at constant linear speed toward the midground subject.",
    "focus_behavior": "Smooth progressive rack focus settling onto the floating ghost figure and laptop area."
  },
  "physics_and_action": {
    "primary_motion": "The floating ghost figure glides smoothly rightward from the left midground toward the seated man's shoulder, tilting slightly forward in weightless suspension as its lower fabric ripples softly and ambient light shifts subtly across the desk."
  },
  "audio_landscape": {
    "dialogue": null,
    "sfx": "SFX: none.",
    "ambient": "Ambient noise: complete silence, zero room tone."
  },
  "quality_control": {
    "negativePrompt": "no subtitles, no text, no captions, floating text, jump cuts, morphing, visual drift, flickering lights, distorted hands, camera shake, heavy motion blur, watermarks"
  },
  "api_parameters": {
    "aspectRatio": "16:9",
    "resolution": "1080p",
    "durationSeconds": 8,
    "personGeneration": "allow_adult",
    "generateAudio": false
  }
}
```

## **Clipe 03: KF-02.PNG → KF-03.PNG**

Prompt Positivo (Copiar & Colar no Google Flow):

```
One continuous smooth gimbal descending arc from eye level down to the left foreground desk surface at constant linear velocity. Smooth rack focus transitioning into shallow depth of field locked crisply on the foreground camera object while the background melts into natural bokeh. In sync with the camera descent, the floating ghost figure glides smoothly downward behind the foreground camera, tilting subtly as its lower illumination casts soft shifting reflections over the top surface. SFX: none. Ambient noise: complete silence, zero room tone.
```

Negative Prompt (Campo Separado):t  
no subtitles, no text, no captions, floating text, jump cuts, morphing, visual drift, flickering lights, distorted hands, camera shake, heavy motion blur, watermarks

````

Payload JSON Determinístico (API Veo 3.1 / Vertex AI):
```json
{
  "clip_id": "clip-03",
  "visual_anchors": {
    "start_frame": "KF-02.PNG",
    "end_frame": "KF-03.PNG",
    "anchor_rule": "Preserve 100% of foreground prop geometry, book lettering, and background lighting from Start and End frames."
  },
  "cinematography": {
    "camera_path": "One continuous smooth gimbal descending arc from eye level down to the left foreground desk surface at constant linear velocity.",
    "focus_behavior": "Smooth rack focus transitioning into shallow depth of field locked crisply on the foreground camera object while the background melts into natural bokeh."
  },
  "physics_and_action": {
    "primary_motion": "In sync with the camera descent, the floating ghost figure glides smoothly downward behind the foreground camera, tilting subtly as its lower illumination casts soft shifting reflections over the top surface."
  },
  "audio_landscape": {
    "dialogue": null,
    "sfx": "SFX: none.",
    "ambient": "Ambient noise: complete silence, zero room tone."
  },
  "quality_control": {
    "negativePrompt": "no subtitles, no text, no captions, floating text, jump cuts, morphing, visual drift, flickering lights, distorted hands, camera shake, heavy motion blur, watermarks"
  },
  "api_parameters": {
    "aspectRatio": "16:9",
    "resolution": "1080p",
    "durationSeconds": 8,
    "personGeneration": "allow_adult",
    "generateAudio": false
  }
}
````

## **Clipe 04: KF-03.PNG → KF-04.PNG**

Prompt Positivo (Copiar & Colar no Google Flow):

```
One continuous low-angle motorized slider truck-right tracking shot skimming across the desk plane at constant linear speed. Progressive focal plane shift tracking past the center laptop and locking sharply onto the right-side desk items. The floating ghost figure glides fluidly from left to right behind the seated man and laptop, settling into a calm weightless hover behind the right-side desk items while smooth specular reflections sweep across the tabletop. SFX: none. Ambient noise: complete silence, zero room tone.
```

Negative Prompt (Campo Separado):

```
no subtitles, no text, no captions, floating text, jump cuts, morphing, visual drift, flickering lights, distorted hands, camera shake, heavy motion blur, watermarks
```

Payload JSON Determinístico (API Veo 3.1 / Vertex AI):

```
{
  "clip_id": "clip-04",
  "visual_anchors": {
    "start_frame": "KF-03.PNG",
    "end_frame": "KF-04.PNG",
    "anchor_rule": "Preserve 100% of desk prop silhouettes, printed text, and surface reflections from Start and End frames."
  },
  "cinematography": {
    "camera_path": "One continuous low-angle motorized slider truck-right tracking shot skimming across the desk plane at constant linear speed.",
    "focus_behavior": "Progressive focal plane shift tracking past the center laptop and locking sharply onto the right-side desk items."
  },
  "physics_and_action": {
    "primary_motion": "The floating ghost figure glides fluidly from left to right behind the seated man and laptop, settling into a calm weightless hover behind the right-side desk items while smooth specular reflections sweep across the tabletop."
  },
  "audio_landscape": {
    "dialogue": null,
    "sfx": "SFX: none.",
    "ambient": "Ambient noise: complete silence, zero room tone."
  },
  "quality_control": {
    "negativePrompt": "no subtitles, no text, no captions, floating text, jump cuts, morphing, visual drift, flickering lights, distorted hands, camera shake, heavy motion blur, watermarks"
  },
  "api_parameters": {
    "aspectRatio": "16:9",
    "resolution": "1080p",
    "durationSeconds": 8,
    "personGeneration": "allow_adult",
    "generateAudio": false
  }
}
```

## **Clipe 05: KF-04.PNG → KF-05.PNG**

Prompt Positivo (Copiar & Colar no Google Flow):

```
One continuous smooth gimbal diagonal pedestal-up toward the rear workstation at constant linear motion. Smooth rack focus moving from the foreground desk tools onto the ghost figure and rear monitor area. The floating ghost figure rises gracefully into the center-left midground and rotates gently toward the rear monitor in calm observation, with soft cloth motion and subtle light reflections shifting across the rear figurine. SFX: none. Ambient noise: complete silence, zero room tone.
```

Negative Prompt (Campo Separado):

```
no subtitles, no text, no captions, floating text, jump cuts, morphing, visual drift, flickering lights, distorted hands, camera shake, heavy motion blur, watermarks
```

Payload JSON Determinístico (API Veo 3.1 / Vertex AI):

```
{
  "clip_id": "clip-05",
  "visual_anchors": {
    "start_frame": "KF-04.PNG",
    "end_frame": "KF-05.PNG",
    "anchor_rule": "Preserve 100% of rear monitor, figurine geometry, and practical lighting from Start and End frames."
  },
  "cinematography": {
    "camera_path": "One continuous smooth gimbal diagonal pedestal-up toward the rear workstation at constant linear motion.",
    "focus_behavior": "Smooth rack focus moving from the foreground desk tools onto the ghost figure and rear monitor area."
  },
  "physics_and_action": {
    "primary_motion": "The floating ghost figure rises gracefully into the center-left midground and rotates gently toward the rear monitor in calm observation, with soft cloth motion and subtle light reflections shifting across the rear figurine."
  },
  "audio_landscape": {
    "dialogue": null,
    "sfx": "SFX: none.",
    "ambient": "Ambient noise: complete silence, zero room tone."
  },
  "quality_control": {
    "negativePrompt": "no subtitles, no text, no captions, floating text, jump cuts, morphing, visual drift, flickering lights, distorted hands, camera shake, heavy motion blur, watermarks"
  },
  "api_parameters": {
    "aspectRatio": "16:9",
    "resolution": "1080p",
    "durationSeconds": 8,
    "personGeneration": "allow_adult",
    "generateAudio": false
  }
}
```

## **Clipe 06: KF-05.PNG → KF-06.PNG**

Prompt Positivo (Copiar & Colar no Google Flow):

```
One continuous smooth gimbal diagonal pull-back widening at constant linear speed to re-center the entire room. Smooth transition into balanced deep focus encompassing the seated man, ghost figure, and full workstation. The floating ghost figure glides gracefully back into a steady weightless hover on the right midground beside the seated man, stabilizing with gentle cloth motion while desk reflections settle smoothly. SFX: none. Ambient noise: complete silence, zero room tone.
```

Negative Prompt (Campo Separado):

```
no subtitles, no text, no captions, floating text, jump cuts, morphing, visual drift, flickering lights, distorted hands, camera shake, heavy motion blur, watermarks
```

Payload JSON Determinístico (API Veo 3.1 / Vertex AI):

```
{
  "clip_id": "clip-06",
  "visual_anchors": {
    "start_frame": "KF-05.PNG",
    "end_frame": "KF-06.PNG",
    "anchor_rule": "Preserve 100% of full-room geometry, seated posture, and lighting balance from Start and End frames."
  },
  "cinematography": {
    "camera_path": "One continuous smooth gimbal diagonal pull-back widening at constant linear speed to re-center the entire room.",
    "focus_behavior": "Smooth transition into balanced deep focus encompassing the seated man, ghost figure, and full workstation."
  },
  "physics_and_action": {
    "primary_motion": "The floating ghost figure glides gracefully back into a steady weightless hover on the right midground beside the seated man, stabilizing with gentle cloth motion while desk reflections settle smoothly."
  },
  "audio_landscape": {
    "dialogue": null,
    "sfx": "SFX: none.",
    "ambient": "Ambient noise: complete silence, zero room tone."
  },
  "quality_control": {
    "negativePrompt": "no subtitles, no text, no captions, floating text, jump cuts, morphing, visual drift, flickering lights, distorted hands, camera shake, heavy motion blur, watermarks"
  },
  "api_parameters": {
    "aspectRatio": "16:9",
    "resolution": "1080p",
    "durationSeconds": 8,
    "personGeneration": "allow_adult",
    "generateAudio": false
  }
}
```

