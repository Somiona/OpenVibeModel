"""Export the clean, self-contained OpenVibeModel skill directories or a zip bundle."""
import argparse
from pathlib import Path
import zipfile

ROOT = Path(__file__).resolve().parents[1]
ENTRY = Path("ovm-native/SKILL.md")


def collect():
    """Return relative paths under skills/ for all clean skill files."""
    src = ROOT / "skills"
    files = {}
    for path in sorted(src.rglob("*")):
        rel = path.relative_to(src)
        if not path.is_file() or "__pycache__" in rel.parts or path.suffix in {".pyc", ".pyo"}:
            continue
        if path.is_symlink() or not path.resolve().is_relative_to(src):
            raise ValueError(f"External resource in skills: {rel}")
        if any(part.startswith(".") for part in rel.parts):
            continue
        files[rel] = path.read_bytes()
    if ENTRY not in files:
        raise ValueError(f"Missing entry point: skills/{ENTRY}")
    return files


def export(destination):
    """Write all clean skill folders into a directory, or into a new .zip archive."""
    destination = Path(destination)
    if destination.suffix == ".zip":
        write_zip(destination)
        return
    files = collect()
    destination.mkdir(exist_ok=True, parents=True)
    for rel, data in files.items():
        path = destination / rel
        if path.exists():
            raise FileExistsError(f"Refusing to overwrite existing file: {path}")
        path.parent.mkdir(exist_ok=True, parents=True)
        path.write_bytes(data)


def write_zip(path):
    files = collect()
    path.parent.mkdir(exist_ok=True, parents=True)
    with zipfile.ZipFile(path, "x") as archive:
        for rel, data in files.items():
            entry = zipfile.ZipInfo(rel.as_posix())
            entry.create_system = 3
            entry.external_attr = 0o100644 << 16
            archive.writestr(entry, data)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("destination", type=Path, help="Target skills directory or a new .zip file")
    export(parser.parse_args().destination)
