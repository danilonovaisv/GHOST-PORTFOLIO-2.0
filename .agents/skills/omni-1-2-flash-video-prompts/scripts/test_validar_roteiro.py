#!/usr/bin/env python3
"""Testa o contrato local com exemplos aceitos e rejeitados."""

import json
import unittest
from pathlib import Path

from validar_roteiro import validate

EXAMPLE = Path(__file__).resolve().parents[1] / "assets" / "exemplo-ghost.json"


class ManifestTests(unittest.TestCase):
    def setUp(self):
        self.document = json.loads(EXAMPLE.read_text(encoding="utf-8"))
        self.first, self.second = self.document["scenes"]

    def assert_rejected(self, message):
        self.assertTrue(any(message in error for error in validate(self.document)))

    def test_ghost_sequence(self):
        self.assertEqual(validate(self.document), [])

    def test_flow_duration_by_plan(self):
        self.first.update(duration_s=14, beats=[])
        self.assert_rejected("duração fora de 3–10 s")
        self.document["flow_plan"] = "paid"
        self.assertEqual(validate(self.document), [])

    def test_gemini_api_first_last_limit(self):
        self.document.update(surface="gemini_api", model="gemini-omni-1.2-flash")
        self.first.update(
            mode="first_last",
            duration_s=14,
            beats=[],
            references=[
                {"asset": "KF-01.png", "kind": "image", "role": "first_frame"},
                {"asset": "KF-02.png", "kind": "image", "role": "last_frame"},
            ],
        )
        self.assert_rejected("duração fora de 3–10 s")
        self.first["duration_s"] = 10
        self.assertEqual(validate(self.document), [])

    def test_flow_extend_requires_plan_and_video(self):
        self.first.update(mode="extend", references=[])
        self.assert_rejected("Extend no Flow exige assinatura")
        self.assert_rejected("papéis de quadro ou vídeo-base")
        self.document["flow_plan"] = "paid"
        self.first["references"] = [{"asset": "base.mp4", "kind": "video", "role": "source_video"}]
        self.assertEqual(validate(self.document), [])

    def test_gap_between_beats(self):
        self.first["beats"][1]["start"] = 3
        self.assert_rejected("intervalo descontínuo")

    def test_last_beat_must_cover_duration(self):
        self.first["beats"][1]["end"] = 5
        self.assert_rejected("último período deve terminar")

    def test_continuity_state_mismatch(self):
        self.second["start_state"] = "Outro enquadramento"
        self.assert_rejected("estado inicial diverge")

    def test_asset_handle_must_be_exact(self):
        self.first["prompt"] = self.first["prompt"].replace("@GhostMascot", "@GhostMascot2")
        self.assert_rejected("menção ausente no prompt: @GhostMascot")

    def test_missing_ending_frame(self):
        self.first.update(
            mode="first_last",
            references=[{"asset": "KF-01.png", "kind": "image", "role": "first_frame"}],
        )
        self.assert_rejected("papéis de quadro ou vídeo-base")

    def test_malformed_json_values_are_reported(self):
        self.document["surface"] = []
        self.first["mode"] = {}
        self.first["references"] = ["invalid"]
        self.second["duration_s"] = True
        for issue in ("surface inválido", "mode inválido", "inteiro positivo"):
            self.assert_rejected(issue)


if __name__ == "__main__":
    unittest.main()
