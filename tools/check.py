"""Local checks for contributors. Python 3.9+ standard library, no downloads."""
import ast
from pathlib import Path
import re
from tempfile import TemporaryDirectory
from urllib.parse import unquote
import zipfile

from export import ROOT, ENTRY, export


def check(condition, message):
    if not condition:
        raise ValueError(message)


def skill_names():
    names = set()
    for path in sorted((ROOT / "skills").rglob("SKILL.md")):
        parts = path.relative_to(ROOT / "skills").parts
        check(len(parts) == 3, f"Use skills/category/name/SKILL.md: {path}")
        text = path.read_text(encoding="utf-8")
        match = re.match(r"---\nname: (ovm-[a-z0-9]+(?:-[a-z0-9]+)*)\ndescription: ([^\n]+)\n---\n", text)
        check(match, f"Expected single-line name and description: {path}")
        name, desc = match.groups()
        check(name == parts[1] and name not in names and len(name) < 64, f"Invalid name: {name}")
        check(desc.strip() and len(desc) <= 1024 and ": " not in desc and " #" not in desc
              and not any(x in desc for x in "<>"), f"Check YAML description: {path}")
        check(text[match.end():].strip(), f"Empty skill: {path}")
        names.add(name)
    return names


def review_files(root, start, scope):
    graph = {}
    for path in root.rglob("*"):
        if any(p in {".git", ".codex", ".venv", "dist", "work", "__pycache__"}
               for p in path.relative_to(root).parts) or not path.is_file():
            continue
        if path.suffix == ".py":
            ast.parse(path.read_text(encoding="utf-8"), str(path))
        if path.suffix != ".md":
            continue
        text = path.read_text(encoding="utf-8")
        graph[path] = set()
        for href in re.findall(r"\]\(([^)\s]+)\)", text):
            if href.startswith(("https://", "http://", "#")):
                check(scope not in path.parents or href.startswith("#"), f"Non-local skill link: {path}")
                continue
            target = (path.parent / unquote(href.split("#")[0])).resolve()
            check(target.is_relative_to(root) and target.exists(), f"{path} -> {href}")
            graph[path].add(target)
    seen, todo = set(), [start]
    while todo:
        item = todo.pop()
        if item not in seen:
            seen.add(item)
            todo.extend(graph.get(item, ()))
    for path in scope.rglob("*"):
        if path.is_file() and path.suffix in {".md", ".py"}:
            check(path in seen, f"No path from skill entry to {path}")


def main():
    names = skill_names()
    review_files(ROOT, ROOT / "skills" / ENTRY, ROOT / "skills")
    with TemporaryDirectory() as d:
        tmp = Path(d).resolve()
        export(tmp)
        unit = tmp / "ovm-native"
        check(list(unit.rglob("SKILL.md")) == [unit / "SKILL.md"], "Multiple entry points")
        review_files(unit, unit / "SKILL.md", unit)
        for path in unit.rglob("*.md"):
            for cli in re.findall(r"--python (references/[^\s]+\.py)", path.read_text(encoding="utf-8")):
                check((unit / cli).is_file(), f"Missing CLI script: {cli}")
        path = tmp / "ovm-native.zip"
        export(path)
        with zipfile.ZipFile(path) as archive:
            expected = {f.relative_to(tmp).as_posix(): f.read_bytes()
                        for f in unit.rglob("*") if f.is_file()}
            check({p: archive.read(p) for p in archive.namelist()} == expected, "Broken export")
    print(f"{len(names)} skills, local links, source and standalone export OK")


if __name__ == "__main__":
    main()
