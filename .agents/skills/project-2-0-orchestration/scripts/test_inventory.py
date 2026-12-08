#!/usr/bin/env python3
"""Teste o inventário real com fixtures descartáveis e audithook de leitura.

Python 3.11+; somente stdlib. Não lê credenciais reais, não faz rede e não altera
o projeto. Execute: python3 scripts/test_inventory.py
"""

from __future__ import annotations

import hashlib
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest


INVENTORY = Path(__file__).resolve().with_name("inventory_project.py")
FRONTMATTER = "---\nname: demo\ndescription: Demonstração de inventário.\n---\n# Demo\n"
PRIVATE_PARTS = (
    ".credentials", "secrets", "credentials.local.ini", "credentials/private",
    "service-account.json", "service_account.yaml", "serviceAccount.toml",
    "google-service-account.json", "secrets.prod.toml", "auth-login.md",
    "login", "passwords", ".env", ".env.local", ".ENV-PROD",
    "mcp.json", ".mcp.json", "mcp.yaml", "mcp.yml", "mcp.toml", "mcp.ini",
    "mcp.cfg", "mcp.conf", "mcp.jsonc", "mcp_config.json", "mcp-config.yaml",
    ".mcp/config.json", "mcp-config", "mcp-servers", "private.pem", "id_ed25519",
)

# O hook vale exclusivamente para o processo do inventário. As fixtures usam
# sentinelas sintéticas. Qualquer tentativa de abrir/varrer os caminhos negados
# encerra o processo, mesmo que o inventário tente capturar a exceção.
GUARDED_RUNNER = r"""
import json
import os
from pathlib import Path
import runpy
import sys

sys.dont_write_bytecode = True
program, root, denied_json, options_json = sys.argv[1:]
denied = [Path(value).resolve() for value in json.loads(denied_json)]
options = json.loads(options_json)

def guard(event, arguments):
    if event in {'open', 'os.scandir'} and arguments and isinstance(arguments[0], (str, bytes, os.PathLike)):
        candidate = Path(os.fsdecode(arguments[0])).resolve()
        if any(candidate == path or path in candidate.parents for path in denied):
            os.write(2, b'PROHIBITED_FIXTURE_ACCESS\n')
            os._exit(91)

sys.addaudithook(guard)
namespace = runpy.run_path(program, run_name='inventory_test_module')
if 'entry_limit' in options:
    namespace['Reader'].walk.__globals__['MAX_ENTRIES'] = options['entry_limit']
sys.argv = [program, '--root', root]
if options.get('summary'):
    sys.argv.append('--summary')
raise SystemExit(namespace['main']())
"""


class InventoryTests(unittest.TestCase):
    def setUp(self) -> None:
        temporary = tempfile.TemporaryDirectory(prefix="orchestration-inventory-")
        self.addCleanup(temporary.cleanup)
        self.container = Path(temporary.name).resolve()
        self.root = self.container / "repo"
        self.root.mkdir()
        self.write(".agents/agents/architect.md", "---\nid: AG-06\nname: architect\nskills: [design, testing]\n---\n# Architect\n")
        self.write(".agents/skills/demo/SKILL.md", FRONTMATTER)
        self.write(".context/QUALITY-GATES.md", "`pnpm lint` `pnpm test:e2e` `pnpm run validate:seo` `pnpm audit`\n")
        self.write("docs/guide.md", "# Guide\n")
        self.write(".codex/skills", "Adapter histórico como arquivo.\n")
        self.write("package.json", json.dumps({"name": "fixture", "scripts": {"lint": "eslint src", "test": "vitest run"}}))

    def write(self, relative: str, content: str) -> Path:
        path = self.root / relative
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(content, encoding="utf-8")
        return path

    def symlink(self, path: Path, target: Path, *, directory: bool = False) -> None:
        try:
            path.symlink_to(target, target_is_directory=directory)
        except (OSError, NotImplementedError) as error:
            self.skipTest(f"Symlink não suportado: {type(error).__name__}")

    def call(self, *, denied: tuple[Path, ...] | list[Path] = (), expected: int = 0, root: Path | None = None, **options: object) -> dict:
        result = subprocess.run(
            [sys.executable, "-B", "-c", GUARDED_RUNNER, str(INVENTORY), str(root or self.root),
             json.dumps([str(path) for path in denied]), json.dumps(options)],
            cwd=self.root, capture_output=True, text=True, encoding="utf-8", timeout=20, check=False,
        )
        self.assertEqual(result.returncode, expected, result.stderr or result.stdout)
        self.assertEqual(result.stderr, "", result.stderr)
        self.assertNotIn("SYNTHETIC_", result.stdout)
        self.assertNotIn("SYNTHETIC_", result.stderr)
        try:
            return json.loads(result.stdout)
        except json.JSONDecodeError:
            self.fail(f"stdout não é JSON: {result.stdout[:200]!r}")

    def fingerprint(self) -> dict[str, str]:
        result = {}
        for directory, dirs, files in os.walk(self.root, followlinks=False):
            dirs[:] = [name for name in dirs if not (Path(directory) / name).is_symlink()]
            for name in files:
                path = Path(directory) / name
                if not path.is_symlink():
                    result[path.relative_to(self.root).as_posix()] = hashlib.sha256(path.read_bytes()).hexdigest()
        return result

    def test_metadata_lists_folded_description_and_commands(self) -> None:
        self.write(".agents/skills/demo/SKILL.md", "---\nname: demo\ndescription: >-\n  Primeiro segmento\n  segundo segmento.\n---\n# Demo\n")
        report = self.call()
        self.assertEqual(report["counts"]["agents"], 1)
        self.assertEqual(report["counts"]["skills"], 1)
        self.assertEqual(report["agents"][0]["fields"]["skills"], ["design", "testing"])
        self.assertEqual(report["skills"][0]["fields"]["description"], "Primeiro segmento segundo segmento.")
        self.assertEqual(report["quality_gate_scripts"]["missing"], ["test:e2e", "validate:seo"])
        self.assertEqual(report["package"]["script_names"], ["lint", "test"])
        self.assertFalse(report["package"]["script_commands_included"])
        self.assertEqual(set(report["package"]["scripts"].values()), {"[command omitted]"})
        self.assertEqual(report["locations"][".codex/skills"], "file")

    def test_private_names_never_open_files_or_scan_directories(self) -> None:
        denied = []
        for part in PRIVATE_PARTS:
            folder = self.root / ".agents/skills" / part
            target = folder / "SKILL.md"
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_text(FRONTMATTER + "SYNTHETIC_PRIVATE_DATA\n", encoding="utf-8")
            denied.append(folder)
        for name in ("auth-login.md", "credentials.md", "secrets.md", "service-account.md", "serviceAccount.md", ".env.md"):
            denied.append(self.write(".agents/agents/" + name, FRONTMATTER + "SYNTHETIC_PRIVATE_DATA\n"))
        report = self.call(denied=denied)
        self.assertEqual(report["counts"]["agents"], 1)
        self.assertEqual(report["counts"]["skills"], 1)
        self.assertGreater(report["skipped"]["sensitive_or_traversal_path"], 0)

    def test_mcp_documentation_remains_allowed(self) -> None:
        self.write(".agents/agents/tools-and-mcp.md", FRONTMATTER)
        self.write("docs/tools-and-mcp.md", "# Documentação MCP\n")
        report = self.call()
        self.assertIn(".agents/agents/tools-and-mcp.md", report["files_read"])
        self.assertIn("docs/tools-and-mcp.md", report["documentation"]["docs"])

    def test_root_agents_symlink_to_sensitive_internal_directory(self) -> None:
        target = self.root / ".env-fixture"
        (self.root / ".agents").rename(target)
        self.symlink(self.root / ".agents", target, directory=True)
        report = self.call(denied=[target])
        self.assertEqual(report["counts"]["agents"], 0)
        self.assertEqual(report["counts"]["skills"], 0)
        self.assertGreater(report["skipped"]["symlink_in_path"], 0)

    def test_root_agents_symlink_to_nonsensitive_internal_directory(self) -> None:
        target = self.root / "internal-copy"
        (self.root / ".agents").rename(target)
        self.symlink(self.root / ".agents", target, directory=True)
        report = self.call(denied=[target])
        self.assertEqual(report["counts"]["agents"], 0)
        self.assertEqual(report["counts"]["skills"], 0)

    def test_root_agents_symlink_to_external_directory(self) -> None:
        target = self.container / "outside"
        (self.root / ".agents").rename(target)
        self.symlink(self.root / ".agents", target, directory=True)
        report = self.call(denied=[target])
        self.assertEqual(report["counts"]["agents"], 0)
        self.assertEqual(report["counts"]["skills"], 0)

    def test_nested_ancestor_symlink_is_not_read(self) -> None:
        target = self.root / "private-stage"
        (self.root / ".agents/skills/demo").rename(target)
        self.symlink(self.root / ".agents/skills/demo", target, directory=True)
        report = self.call(denied=[target])
        self.assertEqual(report["counts"]["skills"], 0)

    def test_quality_document_with_symlink_ancestor_is_not_read(self) -> None:
        target = self.root / ".credentials"
        (self.root / ".context").rename(target)
        self.symlink(self.root / ".context", target, directory=True)
        report = self.call(denied=[target])
        self.assertFalse(report["quality_gate_scripts"]["available_source"])

    def test_final_symlink_is_not_read(self) -> None:
        target = self.container / "outside.md"
        target.write_text(FRONTMATTER + "SYNTHETIC_OUTSIDE_DATA", encoding="utf-8")
        self.symlink(self.root / ".agents/agents/external.md", target)
        report = self.call(denied=[target])
        self.assertEqual(report["counts"]["agents"], 1)

    def test_oversized_file_is_rejected_before_open(self) -> None:
        target = self.write(".agents/skills/large/SKILL.md", "x" * (256 * 1024 + 1))
        report = self.call(denied=[target])
        self.assertEqual(report["counts"]["skills"], 1)
        self.assertEqual(report["skipped"]["oversized"], 1)

    def test_entry_limit_counts_directories(self) -> None:
        for index in range(12):
            (self.root / "docs" / f"directory-{index}").mkdir()
        report = self.call(entry_limit=5)
        self.assertGreater(report["skipped"]["entry_limit_reached"], 0)
        self.assertEqual(report["limits"]["max_entries_per_directory_tree"], 5)

    def test_entry_limit_counts_files(self) -> None:
        for index in range(12):
            self.write(f"docs/document-{index}.md", "# Documento\n")
        report = self.call(entry_limit=5)
        self.assertLessEqual(len(report["documentation"]["docs"]), 5)
        self.assertGreater(report["skipped"]["entry_limit_reached"], 0)

    def test_no_package_command_values_are_printed_or_executed(self) -> None:
        commands = {
            "flag": "tool --token SYNTHETIC_FLAG_TOKEN",
            "header": "curl -H 'Authorization: Bearer SYNTHETIC_HEADER_TOKEN' example.invalid",
            "private": "PRIVATE_KEY=SYNTHETIC_PRIVATE_KEY tool",
            "password": "PASSWORD=SYNTHETIC_PASSWORD tool",
            "danger": "touch inventory-must-not-execute-this",
        }
        self.write("package.json", json.dumps({"name": "fixture", "scripts": commands}))
        report = self.call()
        self.assertEqual(set(report["package"]["scripts"]), set(commands))
        self.assertEqual(set(report["package"]["scripts"].values()), {"[command omitted]"})
        self.assertFalse((self.root / "inventory-must-not-execute-this").exists())

    def test_recognizable_metadata_credential_is_omitted(self) -> None:
        self.write(".agents/skills/demo/SKILL.md", "---\nname: demo\ndescription: 'Authorization: Bearer SYNTHETIC_METADATA_TOKEN'\n---\n# Demo\n")
        report = self.call()
        self.assertEqual(report["skills"][0]["fields"]["description"], "[metadata omitted: sensitive indicator]")

    def test_inventory_and_summary_are_read_only(self) -> None:
        before = self.fingerprint()
        report = self.call()
        summary = self.call(summary=True)
        self.assertEqual(summary["counts"], report["counts"])
        self.assertNotIn("agents", summary)
        self.assertEqual(before, self.fingerprint())
        self.assertEqual(list(self.root.rglob("__pycache__")), [])

    def test_invalid_root_returns_json_error(self) -> None:
        report = self.call(root=self.container / "missing", expected=2)
        self.assertIn("error", report)
        self.assertTrue(report["read_only"])


if __name__ == "__main__":
    unittest.main(verbosity=2)
