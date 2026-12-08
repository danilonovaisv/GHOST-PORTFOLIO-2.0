#!/usr/bin/env python3
"""Plan or create relative discovery symlinks without overwriting any path.

Dry-run is the default. The macOS Finder alias at .codex/skills is a conflict,
not a symlink: preserve/migrate it separately before invoking --apply.
"""

from __future__ import annotations

import argparse
import json
import os
from pathlib import Path
import sys


SKILL_NAME = "project-2-0-orchestration"


class JsonParser(argparse.ArgumentParser):
    def error(self, message: str) -> None:
        print(json.dumps({"status": "error", "errors": [message]}, ensure_ascii=False))
        raise SystemExit(2)


def inside(path: Path, root: Path) -> bool:
    return path == root or root in path.parents


def present(path: Path) -> bool:
    return path.exists() or path.is_symlink()


def safe_components(path: Path, root: Path) -> None:
    """Do not cross outward links, broken links or non-directory parents."""
    current = root
    parts = path.relative_to(root).parts
    for number, part in enumerate(parts):
        current = current / part
        if current.is_symlink():
            resolved = current.resolve(strict=True)
            if not inside(resolved, root):
                raise ValueError(f"{current.relative_to(root)}: symlink externo recusado")
        if number < len(parts) - 1 and present(current) and not current.is_dir():
            raise ValueError(f"{current.relative_to(root)}: arquivo ocupa caminho de diretório; preservar e resolver manualmente")
    if not inside(path.resolve(strict=False), root):
        raise ValueError(f"{path.relative_to(root)}: caminho escapa do projeto")


def preflight(root: Path) -> tuple[Path, list[dict], list[str]]:
    canonical = root / ".agents" / "skills" / SKILL_NAME
    errors: list[str] = []
    actions: list[dict] = []
    try:
        safe_components(canonical, root)
        if not canonical.is_dir() or not (canonical / "SKILL.md").is_file():
            raise ValueError("skill canônica com SKILL.md deve existir em .agents/skills")
        safe_components(canonical / "SKILL.md", root)
        canonical = canonical.resolve(strict=True)
    except (OSError, RuntimeError, ValueError) as exc:
        return canonical, actions, [str(exc)]
    for folder in (".claude", ".codex"):
        destination = root / folder / "skills" / SKILL_NAME
        try:
            safe_components(destination, root)
            if present(destination):
                if destination.resolve(strict=True) != canonical:
                    raise ValueError(f"{destination.relative_to(root)}: conflito; existente não é o destino canônico")
                actions.append({"path": str(destination.relative_to(root)), "action": "already-linked"})
                continue
            missing: list[str] = []
            parent = destination.parent
            while parent != root and not present(parent):
                missing.append(str(parent.relative_to(root)))
                parent = parent.parent
            if not parent.is_dir():
                raise ValueError(f"{parent.relative_to(root)}: não é diretório")
            target = os.path.relpath(canonical, destination.parent.resolve(strict=False))
            actions.append({
                "path": str(destination.relative_to(root)),
                "action": "create-symlink",
                "target": target,
                "create_directories": list(reversed(missing)),
            })
        except (OSError, RuntimeError, ValueError) as exc:
            errors.append(str(exc))
    return canonical, actions, errors


def main() -> int:
    parser = JsonParser(description=__doc__)
    parser.add_argument("--root", type=Path, required=True, help="Raiz do checkout do projeto")
    parser.add_argument("--apply", action="store_true", help="Criar somente caminhos ausentes após verificar todos os conflitos")
    args = parser.parse_args()
    if sys.version_info < (3, 11):
        parser.error("Python 3.11 ou superior é obrigatório")
    try:
        root = args.root.resolve(strict=True)
        if not root.is_dir():
            parser.error("--root deve ser um diretório existente")
    except (OSError, RuntimeError) as exc:
        parser.error(f"--root indisponível: {type(exc).__name__}")
    canonical, actions, errors = preflight(root)
    report: dict = {
        "schema_version": 1,
        "mode": "apply" if args.apply else "dry-run",
        "root": str(root),
        "canonical": str(canonical),
        "actions": actions,
        "created": [],
        "errors": errors,
        "status": "blocked" if errors else "planned",
    }
    if errors:
        print(json.dumps(report, ensure_ascii=False, indent=2))
        return 1
    if args.apply:
        try:
            # Repeat the global preflight immediately before the first mutation.
            _, actions, errors = preflight(root)
            report["actions"] = actions
            if errors:
                report.update(errors=errors, status="blocked")
                print(json.dumps(report, ensure_ascii=False, indent=2))
                return 1
            for action in actions:
                if action["action"] == "already-linked":
                    continue
                for relative in action["create_directories"]:
                    directory = root / relative
                    safe_components(directory, root)
                    if present(directory):
                        if not directory.is_dir():
                            raise ValueError(f"{relative}: caminho mudou após preflight")
                        continue
                    directory.mkdir()  # No exist_ok: never replace a concurrent path.
                    report["created"].append({"path": relative, "kind": "directory"})
                destination = root / action["path"]
                safe_components(destination, root)
                if present(destination):
                    if destination.resolve(strict=True) == canonical:
                        continue
                    raise ValueError(f"{action['path']}: conflito após preflight")
                target = os.path.relpath(canonical, destination.parent.resolve(strict=True))
                destination.symlink_to(target, target_is_directory=True)
                report["created"].append({"path": action["path"], "kind": "symlink", "target": target})
            _, _, after_errors = preflight(root)
            if after_errors:
                raise ValueError("verificação final falhou: " + "; ".join(after_errors))
            report["status"] = "applied" if report["created"] else "unchanged"
        except ValueError as exc:
            report.update(status="blocked", errors=[str(exc)])
            report["note"] = "Nenhum caminho foi removido ou sobrescrito; confira created para alterações parciais."
            print(json.dumps(report, ensure_ascii=False, indent=2))
            return 1
        except (OSError, RuntimeError, NotImplementedError) as exc:
            report.update(status="error", errors=[f"Capacidade/permissão do filesystem: {type(exc).__name__}"])
            report["note"] = "Nenhum caminho foi removido ou sobrescrito; confira created para alterações parciais."
            print(json.dumps(report, ensure_ascii=False, indent=2))
            return 2
    elif all(action["action"] == "already-linked" for action in actions):
        report["status"] = "unchanged"
    print(json.dumps(report, ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
