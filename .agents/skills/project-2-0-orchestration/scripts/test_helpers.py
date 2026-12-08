#!/usr/bin/env python3
"""Exercise the real helper CLIs with isolated, disposable fixtures.

Run with Python 3.11+. Uses only unittest and other standard-library modules;
no network, real credentials, project mutations or installation are needed.
"""

from __future__ import annotations

import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest


SCRIPTS = Path(__file__).resolve().parent
VALIDATOR = SCRIPTS / "validate_skill.py"
ADAPTER = SCRIPTS / "link_adapters.py"
SKILL_NAME = "project-2-0-orchestration"
PROHIBITED_PATHS = (
    ".env", ".env.local", ".env-backup.json", ".ENV-PROD",
    "service-account.json", "service_account.yaml", "serviceAccount.toml",
    "google-service-account.json", "credentials.json", ".credentials",
    "credentials.local.ini", "credentials/private.data", "secrets.yaml",
    "secrets.prod.toml", "secrets/private.data", "mcp.json", ".mcp.json",
    "mcp.yaml", "mcp.yml", "mcp.toml", "mcp.ini", "mcp_config.json",
    "mcp-config.yaml", ".mcp/config.json", ".mcp/config.yaml",
    ".mcp/config.toml", ".mcp/config.ini", "local/mcp.servers.json",
    "config/mcp_servers.ini", "mcp.jsonc",
    "references/auth-login.md", "references/login-credentials.md",
    "references/authLogin.md", "references/login.md",
)

READ_GUARD = """
import json
import os
from pathlib import Path
import runpy
import sys

sys.dont_write_bytecode = True
validator, skill, root, encoded = sys.argv[1:]
denied = {Path(value).resolve() for value in json.loads(encoded)}

def guard(event, arguments):
    if event == 'open' and isinstance(arguments[0], (str, bytes, os.PathLike)):
        if Path(os.fsdecode(arguments[0])).resolve() in denied:
            raise RuntimeError('PROHIBITED_FIXTURE_READ')

sys.addaudithook(guard)
sys.argv = [validator, '--skill', skill, '--root', root]
runpy.run_path(validator, run_name='__main__')
"""

MINIMAL_SKILL = """---
name: project-2-0-orchestration
description: >-
  Orquestra ajustes de portfólio com plano, agentes, testes e documentação.
---

# Orquestração

## 1. Propósito e Casos de Uso

## 2. Pré-requisitos e Ferramentas

## 3. Procedimento Passo a Passo (SOP)

## 4. Regras Operacionais e Restrições (Guardrails)

## 5. Critérios de Conclusão (Definition of Done)

[Referência](references/check.md)
"""


class HelperTests(unittest.TestCase):
    """Verify observable CLI behavior, without importing their implementation."""

    def setUp(self) -> None:
        temporary = tempfile.TemporaryDirectory(prefix="project-orchestration-test-")
        self.addCleanup(temporary.cleanup)
        self.container = Path(temporary.name).resolve()
        self.root = self.container / "repo"
        self.skill = self.root / ".agents" / "skills" / SKILL_NAME
        for directory in ("references", "assets", "scripts"):
            (self.skill / directory).mkdir(parents=True)
        (self.root / ".agents/agents").mkdir()
        (self.root / ".agents/agents/architect.md").write_text("# Architect\n", encoding="utf-8")
        legacy = self.root / ".agents/skills/existing"
        legacy.mkdir()
        # Deliberately not a valid skill: checking this legacy body is out of scope.
        (legacy / "SKILL.md").write_text("Legacy body without frontmatter.\n", encoding="utf-8")
        (self.skill / "SKILL.md").write_text(MINIMAL_SKILL, encoding="utf-8")
        (self.skill / "references/check.md").write_text("[Mapa](../assets/agent-routing.json)\n", encoding="utf-8")
        (self.skill / "scripts/check.py").write_text('print("example")\n', encoding="utf-8")
        self.routing = self.skill / "assets/agent-routing.json"
        self.write_routing({
            "schema_version": 1,
            "roles": [{
                "role": "Architect",
                "agent": ".agents/agents/architect.md",
                "agent_id": "AG-01",
                "skills": [".agents/skills/existing"],
                "when": "Mudança estrutural",
                "owns": ["docs/**"],
                "depends_on": [],
            }],
        })

    def tearDown(self) -> None:
        self.assertEqual(list(self.root.rglob("__pycache__")), [], "Os helpers não devem gerar pyc nas fixtures")

    def write_routing(self, mapping: dict) -> None:
        self.routing.write_text(json.dumps(mapping, ensure_ascii=False), encoding="utf-8")

    def call(self, program: Path, *arguments: str | Path) -> tuple[int, dict]:
        result = subprocess.run(
            [sys.executable, str(program), *map(str, arguments)],
            cwd=self.root,
            capture_output=True,
            text=True,
            encoding="utf-8",
            timeout=20,
            check=False,
        )
        self.assertEqual(result.stderr, "", result.stderr)
        try:
            report = json.loads(result.stdout)
        except json.JSONDecodeError:
            self.fail(f"O CLI deve retornar JSON: {result.stdout[:400]!r}")
        return result.returncode, report

    def validate(self, expected: int = 0, *, adapters: bool = False) -> dict:
        options = ["--skill", self.skill, "--root", self.root]
        if adapters:
            options.append("--check-adapters")
        code, report = self.call(VALIDATOR, *options)
        self.assertEqual(code, expected, report)
        return report

    def make_symlink(self, path: Path, target: str | Path, *, directory: bool = False) -> None:
        try:
            path.symlink_to(target, target_is_directory=directory)
        except (OSError, NotImplementedError) as exc:
            self.skipTest(f"Ambiente sem capacidade de criar symlinks: {type(exc).__name__}")

    def test_valid_package_does_not_audit_legacy_skill(self) -> None:
        report = self.validate()
        self.assertEqual(report["status"], "pass")
        self.assertEqual(report["stats"]["roles"], 1)
        self.assertEqual(report["stats"]["python_files"], 1)
        self.assertEqual(report["stats"]["local_links"], 2)

    def test_invalid_name_is_rejected(self) -> None:
        (self.skill / "SKILL.md").write_text(
            MINIMAL_SKILL.replace("name: " + SKILL_NAME, "name: project-2.0-orchestration"),
            encoding="utf-8",
        )
        self.validate(1)

    def test_broken_markdown_link_is_rejected(self) -> None:
        (self.skill / "references/check.md").write_text("[Missing](missing.md)\n", encoding="utf-8")
        self.validate(1)

    def test_markdown_path_escape_is_rejected(self) -> None:
        (self.skill / "references/check.md").write_text("[Outside](../../../../outside.md)\n", encoding="utf-8")
        self.validate(1)

    def test_external_symlink_is_rejected_without_content_in_report(self) -> None:
        outside = self.container / "outside.md"
        outside.write_text("EXTERNAL_FIXTURE_SENTINEL\n", encoding="utf-8")
        self.make_symlink(self.skill / "references/outside.md", outside)
        report = self.validate(1)
        self.assertIn("package-path", [error["id"] for error in report["errors"]])
        self.assertNotIn("EXTERNAL_FIXTURE_SENTINEL", json.dumps(report))

    def test_sensitive_filename_is_refused(self) -> None:
        blocked: list[Path] = []
        for relative in PROHIBITED_PATHS:
            with self.subTest(path=relative):
                path = self.skill / relative
                path.parent.mkdir(parents=True, exist_ok=True)
                path.write_bytes(b"BLOCKED_FIXTURE_SENTINEL\xff")
                blocked.append(path)
                # The audit hook raises BEFORE open(). Success therefore proves
                # every prohibited fixture was classified without opening it.
                result = subprocess.run(
                    [sys.executable, "-c", READ_GUARD, str(VALIDATOR), str(self.skill),
                     str(self.root), json.dumps([str(item) for item in blocked])],
                    cwd=self.root, capture_output=True, text=True, encoding="utf-8",
                    timeout=20, check=False,
                )
                self.assertEqual(result.stderr, "", result.stderr)
                report = json.loads(result.stdout)
                self.assertEqual(result.returncode, 1, report)
                self.assertIn("sensitive-path", [error["id"] for error in report["errors"]])
                self.assertNotIn("BLOCKED_FIXTURE_SENTINEL", json.dumps(report))
                self.assertTrue(any(
                    error["id"] == "sensitive-path"
                    and (relative == error["detail"].split(":", 1)[0]
                         or relative.startswith(error["detail"].split(":", 1)[0] + "/"))
                    for error in report["errors"]
                ), report)

    def test_mcp_markdown_documentation_is_allowed(self) -> None:
        document = self.skill / "references/tools-and-mcp.md"
        document.write_text("# Ferramentas e MCP\n\nDocumentação pública sem credenciais.\n", encoding="utf-8")
        report = self.validate()
        self.assertTrue(any(
            check["id"] == "secret-scan" and "references/tools-and-mcp.md" in check["detail"]
            for check in report["checks"]
        ))

    def test_python_syntax_error_is_reported(self) -> None:
        (self.skill / "scripts/check.py").write_text("def broken(:\n", encoding="utf-8")
        report = self.validate(1)
        self.assertIn("python-syntax", [error["id"] for error in report["errors"]])

    def test_missing_agent_is_rejected(self) -> None:
        mapping = json.loads(self.routing.read_text(encoding="utf-8"))
        mapping["roles"][0]["agent"] = ".agents/agents/missing.md"
        self.write_routing(mapping)
        self.validate(1)

    def test_ownership_paths_reject_traversal_and_absolute_paths(self) -> None:
        mapping = json.loads(self.routing.read_text(encoding="utf-8"))
        rejected = (
            "../outside.txt", "docs/../../outside.txt", str(self.container / "outside.txt"),
            "C:\\outside\\file", "docs\\..\\outside.md", ".", ".env-backup.json", ".mcp/config.json",
        )
        for owned in rejected:
            with self.subTest(owns=owned):
                mapping["roles"][0]["owns"] = [owned]
                self.write_routing(mapping)
                report = self.validate(1)
                self.assertIn("agent-routing", [error["id"] for error in report["errors"]])
                # Lexical confinement must also hold without filesystem context.
                code, _ = self.call(VALIDATOR, "--skill", self.skill)
                self.assertEqual(code, 1)

    def test_ownership_rejects_external_symlink_prefix(self) -> None:
        outside = self.container / "other-project"
        outside.mkdir()
        self.make_symlink(self.root / "owned", outside, directory=True)
        mapping = json.loads(self.routing.read_text(encoding="utf-8"))
        for owned in ("owned/future.md", "owned/**"):
            with self.subTest(owns=owned):
                mapping["roles"][0]["owns"] = [owned]
                self.write_routing(mapping)
                self.validate(1)
                self.assertEqual(list(outside.iterdir()), [])

    def test_ownership_allows_future_paths_and_scoped_globs(self) -> None:
        mapping = json.loads(self.routing.read_text(encoding="utf-8"))
        mapping["roles"][0]["owns"] = ["docs/future.md", "src/new-feature/**", "future-directory/"]
        self.write_routing(mapping)
        self.validate()
        self.assertFalse((self.root / "docs").exists())
        self.assertFalse((self.root / "src").exists())
        self.assertFalse((self.root / "future-directory").exists())

    def test_dependency_cycle_is_rejected(self) -> None:
        mapping = json.loads(self.routing.read_text(encoding="utf-8"))
        mapping["roles"][0]["depends_on"] = ["Reviewer"]
        mapping["roles"].append({**mapping["roles"][0], "role": "Reviewer", "depends_on": ["Architect"]})
        self.write_routing(mapping)
        self.validate(1)

    def test_unsupported_yaml_field_is_rejected(self) -> None:
        (self.skill / "SKILL.md").write_text(
            MINIMAL_SKILL.replace("description: >-", "allowed-tools: Bash\ndescription: >-"),
            encoding="utf-8",
        )
        self.validate(1)

    def test_adapter_dry_run_does_not_write(self) -> None:
        before = sorted(str(path.relative_to(self.root)) for path in self.root.rglob("*"))
        code, report = self.call(ADAPTER, "--root", self.root)
        self.assertEqual(code, 0, report)
        self.assertEqual(report["mode"], "dry-run")
        self.assertEqual(report["created"], [])
        self.assertEqual(len(report["actions"]), 2)
        self.assertEqual(before, sorted(str(path.relative_to(self.root)) for path in self.root.rglob("*")))

    def test_finder_alias_conflict_preserves_bytes_and_prevents_all_writes(self) -> None:
        (self.root / ".codex").mkdir()
        alias = self.root / ".codex/skills"
        original = b"\x00FinderAliasFixture\xff"
        alias.write_bytes(original)
        code, report = self.call(ADAPTER, "--root", self.root, "--apply")
        self.assertEqual(code, 1, report)
        self.assertEqual(report["created"], [])
        self.assertEqual(alias.read_bytes(), original)
        self.assertFalse((self.root / ".claude").exists())

    def test_external_adapter_parent_prevents_all_writes(self) -> None:
        outside = self.container / "external"
        outside.mkdir()
        self.make_symlink(self.root / ".claude", outside, directory=True)
        code, report = self.call(ADAPTER, "--root", self.root, "--apply")
        self.assertEqual(code, 1, report)
        self.assertEqual(report["created"], [])
        self.assertEqual(list(outside.iterdir()), [])
        self.assertFalse((self.root / ".codex").exists())

    def test_apply_creates_relative_links_and_is_idempotent(self) -> None:
        # Capability probe is contained in the disposable fixture.
        self.make_symlink(self.container / "symlink-probe", self.skill, directory=True)
        code, report = self.call(ADAPTER, "--root", self.root, "--apply")
        self.assertEqual(code, 0, report)
        self.assertEqual(report["status"], "applied")
        for folder in (".claude", ".codex"):
            link = self.root / folder / "skills" / SKILL_NAME
            self.assertTrue(link.is_symlink())
            self.assertEqual(link.resolve(), self.skill)
            self.assertFalse(link.readlink().is_absolute())
        self.validate(adapters=True)
        code, repeated = self.call(ADAPTER, "--root", self.root, "--apply")
        self.assertEqual(code, 0, repeated)
        self.assertEqual(repeated["status"], "unchanged")
        self.assertEqual(repeated["created"], [])

    def test_codex_parent_symlink_is_already_satisfied(self) -> None:
        (self.root / ".codex").mkdir()
        self.make_symlink(self.root / ".codex/skills", "../.agents/skills", directory=True)
        code, report = self.call(ADAPTER, "--root", self.root, "--apply")
        self.assertEqual(code, 0, report)
        self.assertTrue(any(
            action["path"].startswith(".codex") and action["action"] == "already-linked"
            for action in report["actions"]
        ))
        self.validate(adapters=True)

    def test_invalid_arguments_return_exit_code_two(self) -> None:
        code, report = self.call(VALIDATOR, "--skill", self.skill, "--check-adapters")
        self.assertEqual(code, 2, report)
        self.assertEqual(report["status"], "error")

    def test_wrong_scope_aborts_before_scanning(self) -> None:
        (self.root / "unrelated.py").write_text("invalid syntax !", encoding="utf-8")
        code, report = self.call(VALIDATOR, "--skill", self.root)
        self.assertEqual(code, 1, report)
        self.assertEqual(report["stats"]["files"], 0)


if __name__ == "__main__":
    if sys.version_info < (3, 11):
        raise SystemExit("Python 3.11 ou superior é obrigatório")
    print(f"Casos parametrizados de recusa antes de abrir arquivos: {len(PROHIBITED_PATHS)}", flush=True)
    unittest.main(verbosity=2)
