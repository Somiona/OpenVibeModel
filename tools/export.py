"""Build one self-contained, dependency-free skill from the modular source."""
import argparse
from pathlib import Path
import zipfile

ROOT = Path(__file__).resolve().parents[1]
ENTRY = Path("workflow/ovm-native/SKILL.md")


def bundle():
    """Return relative paths under ovm-native. Only the main skill is discoverable."""
    src = ROOT / "skills"
    files = {}
    for path in sorted(src.rglob("*")):
        rel = path.relative_to(src)
        if not path.is_file() or "__pycache__" in rel.parts or path.suffix in {".pyc", ".pyo"}:
            continue
        if path.is_symlink() or not path.resolve().is_relative_to(src):
            raise ValueError(f"External resource in skills: {rel}")
        if path.name.startswith("."):
            continue
        if rel == ENTRY:
            out = Path("SKILL.md")
        elif rel.parent == ENTRY.parent or ENTRY.parent in rel.parents:
            raise ValueError("Keep workflow resources in the relevant subject skill")
        elif rel.name == "SKILL.md":
            out = "references" / rel.with_name("guide.md")
        else:
            out = "references" / rel
        if out in files:
            raise ValueError(f"Duplicate path: {out}")
        data = path.read_bytes()
        if path.suffix == ".md":
            text = data.decode("utf-8").replace("/SKILL.md)", "/guide.md)")
            if rel == ENTRY:
                text = text.replace("](../../", "](references/")
            elif rel.name == "SKILL.md":
                text = text.split("\n---\n", 1)[1].lstrip()
            text = text.replace("仓库根", "ovm-native 目录").replace("skills/", "references/")
            data = text.encode("utf-8")
        files[out] = data
    if Path("SKILL.md") not in files:
        raise ValueError("Missing entry point")
    return files


def export(destination):
    """Write a new single-skill folder or a zip with an ovm-native/ root."""
    destination = Path(destination)
    if destination.suffix == ".zip":
        write_zip(destination)
        return
    files = bundle()
    folder = destination / "ovm-native"
    folder.mkdir(exist_ok=False, parents=True)
    for name, data in files.items():
        path = folder / name
        path.parent.mkdir(exist_ok=True, parents=True)
        path.write_bytes(data)


def write_zip(path):
    files = bundle()
    path.parent.mkdir(exist_ok=True, parents=True)
    with zipfile.ZipFile(path, "x") as archive:
        for name, data in files.items():
            entry = zipfile.ZipInfo("ovm-native/" + name.as_posix())
            entry.create_system = 3
            entry.external_attr = 0o100644 << 16
            archive.writestr(entry, data)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("destination", type=Path, help="Parent directory or a new .zip file")
    export(parser.parse_args().destination)
