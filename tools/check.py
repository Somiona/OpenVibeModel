"""Local checks for contributors. Python 3.9+ standard library, no downloads."""
import ast
from pathlib import Path
import re
from tempfile import TemporaryDirectory
from urllib.parse import unquote
import zipfile

from export import ENTRY, ROOT, export

IGNORED_DIRS = {".git", ".codex", ".agents", ".venv", "dist", "work", "temp", "__pycache__"}
DISALLOWED_IMAGE_SUFFIXES = {
    ".png",
    ".jpg",
    ".jpeg",
    ".gif",
    ".bmp",
    ".tif",
    ".tiff",
    ".avif",
    ".heic",
    ".heif",
    ".ico",
    ".psd",
    ".tga",
    ".exr",
}


def check(condition, message):
    if not condition:
        raise ValueError(message)


def skill_dirs(skills_root):
    dirs = {}
    for path in sorted(skills_root.rglob("SKILL.md")):
        parts = path.relative_to(skills_root).parts
        check(len(parts) == 2, f"Use flat skills/<name>/SKILL.md: {path}")
        text = path.read_text(encoding="utf-8")
        match = re.match(
            r"---\nname: (ovm-[a-z0-9]+(?:-[a-z0-9]+)*)\ndescription: ([^\n]+)\n(?:disable-model-invocation: (?:true|false)\n)?---\n",
            text,
        )
        check(match, f"Expected single-line name and description (and optional disable-model-invocation): {path}")
        name, desc = match.groups()
        check(name == parts[0] and name not in dirs and len(name) < 64, f"Invalid name: {name}")
        check(
            desc.strip()
            and len(desc) <= 1024
            and ": " not in desc
            and " #" not in desc
            and not any(x in desc for x in "<>"),
            f"Check YAML description: {path}",
        )
        check(text[match.end() :].strip(), f"Empty skill: {path}")
        dirs[name] = path.parent
    check(dirs, f"No skills found under {skills_root}")
    return dirs


def review_files(root, start, scope):
    graph = {}
    for path in root.rglob("*"):
        if any(p in IGNORED_DIRS for p in path.relative_to(root).parts) or not path.is_file():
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

    # Every file inside each skill must be reachable from that skill's SKILL.md,
    # and the entire skill graph must be reachable from the main entry skill.
    def reachable(origin):
        seen, todo = set(), [origin]
        while todo:
            item = todo.pop()
            if item not in seen:
                seen.add(item)
                todo.extend(graph.get(item, ()))
        return seen

    all_seen = reachable(start)
    for path in scope.rglob("*"):
        if path.is_file() and path.suffix in {".md", ".py"}:
            check(path in all_seen, f"No path from entry skill to {path}")

    for name, folder in skill_dirs(scope).items():
        local_seen = reachable(folder / "SKILL.md")
        for path in folder.rglob("*"):
            if path.is_file() and path.suffix in {".md", ".py"}:
                check(path in local_seen, f"No path from {name}/SKILL.md to {path}")


def check_script_commands(skills_root):
    for path in skills_root.rglob("*.md"):
        text = path.read_text(encoding="utf-8")
        for skill_name, rel_script in re.findall(r"(?:--python|python3?)\s+<(ovm-[a-z0-9-]+)>/([^\s]+\.py)", text):
            target = skills_root / skill_name / rel_script
            check(target.is_file(), f"Missing CLI script referenced in {path}: {skill_name}/{rel_script}")


def check_image_formats(root):
    bad = []
    for path in sorted(root.rglob("*")):
        if any(p in IGNORED_DIRS for p in path.relative_to(root).parts) or not path.is_file():
            continue
        if path.suffix.lower() in DISALLOWED_IMAGE_SUFFIXES:
            bad.append(path.relative_to(root).as_posix())
    check(
        not bad,
        "Only .webp and .svg images are allowed in the repo. "
        "Convert raster images (e.g. `cwebp -q 90 -m 6 input.png -o output.webp`) "
        "and remove the original files: " + ", ".join(bad),
    )


def main():
    skills_root = ROOT / "skills"
    names = skill_dirs(skills_root)
    review_files(ROOT, skills_root / ENTRY, skills_root)
    check_script_commands(skills_root)
    check_image_formats(ROOT)
    with TemporaryDirectory() as d:
        tmp = Path(d).resolve()
        unit = tmp / "skills"
        export(unit)
        check(set(skill_dirs(unit)) == set(names), "Exported skills mismatch")
        review_files(unit, unit / ENTRY, unit)
        check_script_commands(unit)
        check_image_formats(unit)
        archive_path = tmp / "openvibemodel-skills.zip"
        export(archive_path)
        with zipfile.ZipFile(archive_path) as archive:
            expected = {
                f.relative_to(unit).as_posix(): f.read_bytes()
                for f in unit.rglob("*")
                if f.is_file()
            }
            check({p: archive.read(p) for p in archive.namelist()} == expected, "Broken zip export")
    print(f"{len(names)} flat workflow skills, local links, scripts, and export OK")


if __name__ == "__main__":
    main()
