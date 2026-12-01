#!/usr/bin/env python3
"""Valida o manifesto de roteiro local, sem acessar as mídias ou a rede."""

import argparse
import json
import re
import sys
from pathlib import Path

SURFACES = ("flow", "gemini_api", "google_cloud", "evolink")
MODES = ("text", "ingredients", "first_frame", "first_last", "edit", "extend")
KINDS = ("image", "video", "character", "voice")
ANCHORS = {"first_frame": "image", "last_frame": "image", "source_video": "video"}
REQUIRED_ANCHORS = {
    "first_frame": {"first_frame"},
    "first_last": {"first_frame", "last_frame"},
    "edit": {"source_video"},
    "extend": {"source_video"},
}
MODELS = {"flow": "Omni Flash 1.2", "gemini_api": "gemini-omni-1.2-flash"}


def filled(value):
    return isinstance(value, str) and bool(value.strip())


def validate_profile(surface, plan, mode, duration, references, add):
    if surface == "flow":
        limit = 15 if plan == "paid" and mode != "extend" else 10
        if not 3 <= duration <= limit:
            add(f"duração fora de 3–{limit} s para o perfil Flow informado")
        if mode == "extend":
            if plan != "paid":
                add("Extend no Flow exige assinatura confirmada")
            image_count = sum(ref.get("kind") == "image" for ref in references)
            if image_count > 3:
                add("Extend no Flow aceita até três imagens de referência")
    elif surface == "gemini_api":
        limit = 10 if mode in ("first_last", "extend") else 15
        if not 3 <= duration <= limit:
            add(f"duração fora de 3–{limit} s para o modo da Gemini API")
        if mode == "ingredients":
            images = sum(ref.get("kind") == "image" for ref in references)
            videos = sum(ref.get("kind") == "video" for ref in references)
            if images > 6 or videos > (1 if duration > 10 else 3):
                add("quantidade de referências excede os limites da Gemini API")


def validate_references(references, surface, mode, prompt, add):
    anchors = set()
    for index, ref in enumerate(references, 1):
        if not isinstance(ref, dict):
            add(f"referência {index} deve ser um objeto")
            continue
        asset, role, kind = (ref.get(key) for key in ("asset", "role", "kind"))
        if not filled(asset) or not filled(role) or kind not in KINDS:
            add(f"referência {index} exige asset, role e kind válidos")
            continue
        if role in ANCHORS:
            if role in anchors or kind != ANCHORS[role]:
                add(f"âncora duplicada ou com tipo incorreto: {role}")
            anchors.add(role)
        if surface == "flow" and kind == "voice" and mode != "ingredients":
            add("referência de voz do Flow exige Ingredients")
        if surface == "flow" and mode == "ingredients" and asset.startswith("@"):
            mention = rf"(?<![\w@]){re.escape(asset)}(?![\w@-])"
            if not re.search(mention, prompt):
                add(f"menção ausente no prompt: {asset}")
    if anchors != REQUIRED_ANCHORS.get(mode, set()):
        add("papéis de quadro ou vídeo-base incompatíveis com o modo")
    if mode == "ingredients" and not references:
        add("Ingredients exige pelo menos uma referência")


def validate_beats(beats, duration, add):
    if not isinstance(beats, list):
        add("beats deve ser uma lista")
        return
    cursor = 0
    for index, beat in enumerate(beats, 1):
        if not isinstance(beat, dict):
            add(f"período {index} deve ser um objeto")
            return
        start, end, action = (beat.get(key) for key in ("start", "end", "action"))
        if (
            type(start) not in (int, float)
            or type(end) not in (int, float)
            or not 0 <= start == cursor < end <= duration
            or not filled(action)
        ):
            add(f"período {index} tem intervalo descontínuo, inválido ou ação vazia")
            return
        cursor = end
    if beats and cursor != duration:
        add("o último período deve terminar em duration_s")


def validate(document):
    if not isinstance(document, dict):
        return ["O manifesto deve ser um objeto."]
    errors = []
    surface, model, plan = (document.get(key) for key in ("surface", "model", "flow_plan"))
    if surface not in SURFACES:
        errors.append("surface inválido.")
    expected_model = MODELS.get(surface) if isinstance(surface, str) else None
    if not filled(model) or (expected_model and model != expected_model):
        errors.append("model ausente ou incompatível com surface.")
    if surface == "flow" and plan not in ("unknown", "free", "paid"):
        errors.append("flow_plan deve ser unknown, free ou paid.")
    scenes = document.get("scenes")
    if not isinstance(scenes, list) or not scenes:
        return errors + ["scenes deve ser uma lista com pelo menos um clipe."]

    previous_end = None
    ids = set()
    for index, scene in enumerate(scenes, 1):
        prefix = f"Cena {index}"
        if not isinstance(scene, dict):
            errors.append(f"{prefix}: deve ser um objeto.")
            previous_end = None
            continue

        fields = ("id", "title", "start_state", "end_state", "audio", "text_policy", "prompt")
        for field in fields:
            if not filled(scene.get(field)):
                errors.append(f"{prefix}: campo obrigatório vazio ou inválido: {field}.")
        scene_id, mode, duration = (scene.get(key) for key in ("id", "mode", "duration_s"))
        if filled(scene_id):
            if scene_id in ids:
                errors.append(f"{prefix}: id repetido.")
            ids.add(scene_id)
        if mode not in MODES:
            errors.append(f"{prefix}: mode inválido.")
        if scene.get("ratio") not in ("16:9", "9:16"):
            errors.append(f"{prefix}: ratio inválido.")
        join = scene.get("join_from_previous")
        if join not in ("match", "cut") or (index == 1 and join != "cut"):
            errors.append(f"{prefix}: junção inválida.")
        if join == "match" and (not filled(previous_end) or scene.get("start_state") != previous_end):
            errors.append(f"{prefix}: estado inicial diverge do final anterior.")
        previous_end = scene.get("end_state")

        prompt = scene.get("prompt")
        prompt = prompt if filled(prompt) else ""
        if re.search(r"\{\{[^}]+\}\}|\[(?:INSERT|PLACEHOLDER)\b|^\s*```", prompt, re.I):
            errors.append(f"{prefix}: prompt contém marcador de template ou cerca Markdown.")
        refs = scene.get("references")
        if not isinstance(refs, list):
            errors.append(f"{prefix}: references deve ser uma lista.")
            refs = []
        if mode in MODES:
            validate_references(refs, surface, mode, prompt, lambda error: errors.append(f"{prefix}: {error}."))
        if type(duration) is not int or duration <= 0:
            errors.append(f"{prefix}: duration_s deve ser um inteiro positivo.")
            continue
        good_refs = [ref for ref in refs if isinstance(ref, dict)]
        validate_profile(surface, plan, mode, duration, good_refs, lambda error: errors.append(f"{prefix}: {error}."))
        if "beats" in scene:
            validate_beats(scene["beats"], duration, lambda error: errors.append(f"{prefix}: {error}."))
    return errors


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("manifest", type=Path, help="Caminho do manifesto .json")
    args = parser.parse_args()
    if args.manifest.suffix.lower() != ".json":
        parser.error("informe um manifesto .json")
    try:
        document = json.loads(args.manifest.read_text(encoding="utf-8"))
    except (OSError, ValueError) as error:
        print(f"Erro ao ler manifesto: {error}", file=sys.stderr)
        return 2
    errors = validate(document)
    if errors:
        print("\n".join(errors), file=sys.stderr)
        return 1
    print(f"Manifesto válido: {len(document['scenes'])} clipe(s).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
