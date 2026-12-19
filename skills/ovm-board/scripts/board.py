#!/usr/bin/env python3
"""OpenVibeModel zero-dependency incremental visual workbench server & builder.

Python 3.9+ standard library only. No external packages required.

Lightweight open project convention (Agent may add topic folders like textures/ or rig/ as needed):
  design/   — Concept art, reference images, spec.md & turnaround iterations
  model/    — Blender projects, milestone snapshots & review renders
  export/   — Final deliverables (VRM / FBX / GLB / textures)
  work/     — Agent working scripts & scratch intermediates (build scripts, temp renders, audit JSON)
  board/    — Fixed 3-file incremental board state:
                workspace.json  (persistent swatches, layouts, zones, cards, links & current checks)
                feedback.md     (latest user submission summary, overwritten on submit)
                feedback.json   (latest structured submission data, overwritten on submit)

Subcommands:
  init  <project_dir>
      Initialize lightweight open folders (design / model / export / work / board) without touching existing files.
  patch <workspace.json> <patch.json> [--project-dir .]
      Incrementally update persistent board/workspace.json: preserve user swatches/groups/zones/layouts/cards/links,
      append new Main-Rail images horizontally rightward, replace checks, and clear previous user annotations/sketches.
  serve <workspace.json> [--out board/feedback.json] [--save-html archive.html] [--project-dir .] [--port 0] [--open]
      Serve on 127.0.0.1 with ThreadingHTTPServer, lazy sha256 broken-path self-healing, SHA-256 dedup upload
      into design/, dynamic project folder listing, and workspace.json write-back on submit.
  build <workspace.json> -o <out.html> [--open]
      Offline single-file HTML fallback when serve is unavailable.
"""

from __future__ import annotations

import argparse
import base64
import hashlib
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
import mimetypes
import os
from pathlib import Path
import re
import tempfile
import threading
from urllib.parse import parse_qs, unquote, urlparse
import webbrowser


ASSETS_DIR = Path(__file__).resolve().parent.parent / "assets"
SHELL_PATH = ASSETS_DIR / "shell.html"
THEME_PATH = ASSETS_DIR / "theme.css"
CORE_JS_PATH = ASSETS_DIR / "core.js"
MODULES_DIR = ASSETS_DIR / "modules"

IGNORED_SCAN_DIRS = {".git", ".agents", ".codex", ".venv", "__pycache__", "node_modules", "board", "boards"}
IMAGE_EXTS = {".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp", ".svg"}
TEXT_EXTS = {".md", ".txt", ".json"}
WRITABLE_CARD_EXTS = {".md"}
MAX_CARD_MD_CHARS = 128000

STANDARD_DIRS = (
    ("design", "创意与设计参考（原画、参考图、spec.md 与三视图迭代）"),
    ("model", "Blender 工程、版本快照与同机位验收渲染"),
    ("export", "最终交付产物（VRM / FBX / GLB / 贴图包）"),
    ("work", "Agent 工作代码与临时中间产物（构建脚本、临时渲染、体检 JSON 等）"),
    ("board", "唯一增量画板状态（workspace.json）与最新提交反馈（feedback.md / .json）"),
)


def encode_image_data_uri(image_path: Path) -> str:
    mime, _ = mimetypes.guess_type(str(image_path))
    if not mime:
        ext = image_path.suffix.lower()
        mime = {
            ".webp": "image/webp",
            ".png": "image/png",
            ".jpg": "image/jpeg",
            ".jpeg": "image/jpeg",
            ".svg": "image/svg+xml",
        }.get(ext, "application/octet-stream")
    raw = image_path.read_bytes()
    b64 = base64.b64encode(raw).decode("ascii")
    return f"data:{mime};base64,{b64}"


def resolve_image_path(raw_path: str, base_dir: Path, project_root: Path | None = None) -> Path | None:
    if not raw_path:
        return None
    p = Path(raw_path).expanduser()
    if p.is_file():
        return p.resolve()
    if project_root is not None:
        pr = (project_root / raw_path).resolve()
        if pr.is_file():
            return pr
    rel = (base_dir / raw_path).resolve()
    if rel.is_file():
        return rel
    cwd_rel = (Path.cwd() / raw_path).resolve()
    if cwd_rel.is_file():
        return cwd_rel
    return None


def infer_project_root(data_path: Path, explicit_root: str | None) -> Path:
    if explicit_root:
        return Path(explicit_root).expanduser().resolve()
    parent = data_path.parent
    if parent.name in ("board", "boards"):
        return parent.parent.resolve()
    return parent.resolve()


def sanitize_filename(name: str, fallback: str = "image.png") -> str:
    clean = Path(str(name or "")).name
    clean = re.sub(r'[<>:"/\\|?*\x00-\x1f]+', "_", clean).strip(" .")
    if not clean or clean in (".", ".."):
        return fallback
    return clean


def file_sha256(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def find_existing_by_sha256(project_root: Path, target_sha: str, hash_cache: dict[Path, tuple[int, int, str]]) -> Path | None:
    target_sha = target_sha.lower().strip()
    if not target_sha:
        return None
    root_res = project_root.resolve()
    for p in root_res.rglob("*"):
        if not p.is_file() or p.suffix.lower() not in IMAGE_EXTS:
            continue
        rel_parts = p.relative_to(root_res).parts
        if any(part.startswith(".") or part in IGNORED_SCAN_DIRS for part in rel_parts):
            continue
        try:
            st = p.stat()
            sig = (st.st_size, st.st_mtime_ns)
            cached = hash_cache.get(p)
            if cached and (cached[0], cached[1]) == sig:
                digest = cached[2]
            else:
                digest = file_sha256(p)
                hash_cache[p] = (sig[0], sig[1], digest)
            if digest == target_sha:
                return p
        except OSError:
            continue
    return None


def normalize_workspace(ws: dict | None) -> dict:
    """Schema-normalize any fresh, minimal, or legacy workspace.json in place without losing user fields."""
    out = json.loads(json.dumps(ws if isinstance(ws, dict) else {}))
    out.setdefault("title", "OVM Visual Board")
    out.setdefault("stage", "工作画板")
    for list_key in ("images", "zones", "cards", "links", "checks", "annotations", "sketches"):
        if not isinstance(out.get(list_key), list):
            out[list_key] = []
    return out


def resolve_upload_base(project_root: Path, upload_dir: str | None = None) -> Path:
    root_res = project_root.resolve()
    if upload_dir and not str(upload_dir).startswith(("/", "\\")) and "\x00" not in str(upload_dir):
        raw_parts = Path(str(upload_dir)).parts
        if raw_parts and not any(p in ("", "..") or p.startswith(".") for p in raw_parts):
            try:
                cand = (root_res / str(upload_dir)).resolve()
                cand.relative_to(root_res)
                return cand
            except (ValueError, OSError):
                pass
    design_dir = root_res / "design"
    if design_dir.is_dir():
        return design_dir
    return root_res / "board" / "uploads"


def safe_upload_destination(project_root: Path, filename: str, upload_dir: str | None = None) -> Path:
    clean = sanitize_filename(filename or "image.png", "image.png")
    stem = Path(clean).stem or "image"
    ext = Path(clean).suffix.lower()
    if ext not in IMAGE_EXTS:
        ext = ".png"
    base = resolve_upload_base(project_root, upload_dir)
    base.mkdir(parents=True, exist_ok=True)
    dest = base / f"{stem}{ext}"
    idx = 2
    while dest.exists():
        dest = base / f"{stem}_{idx}{ext}"
        idx += 1
    return dest


def atomic_write_bytes(path: Path, raw: bytes) -> None:
    """Copy-on-Write atomic file write: write sibling temp file, fsync, then os.replace."""
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp_path: Path | None = None
    try:
        with tempfile.NamedTemporaryFile(
            mode="wb",
            dir=str(path.parent),
            prefix=f".{path.name}.",
            suffix=".tmp",
            delete=False,
        ) as tf:
            tmp_path = Path(tf.name)
            tf.write(raw)
            tf.flush()
            os.fsync(tf.fileno())
        os.replace(tmp_path, path)
        tmp_path = None
    finally:
        if tmp_path is not None and tmp_path.exists():
            try:
                tmp_path.unlink()
            except OSError:
                pass


def atomic_write_text(path: Path, text: str) -> None:
    atomic_write_bytes(path, text.encode("utf-8"))


def resolve_confined_file(project_root: Path, rel_path: str) -> Path | None:
    if not rel_path or rel_path.startswith("/") or "\x00" in rel_path:
        return None
    try:
        root_res = project_root.resolve()
        candidate = (root_res / rel_path).resolve()
        candidate.relative_to(root_res)
    except (ValueError, OSError):
        return None
    return candidate if candidate.is_file() else None


def resolve_confined_writable_md(project_root: Path, rel_path: str) -> Path | None:
    """Strictly confine writable card paths to project-internal .md files outside board/ system files."""
    if not rel_path or rel_path.startswith(("/", "\\")) or "\x00" in rel_path:
        return None
    try:
        root_res = project_root.resolve()
        raw_parts = Path(rel_path).parts
        if any(p in ("", "..") for p in raw_parts):
            return None
        candidate_raw = root_res / rel_path
        if candidate_raw.suffix.lower() not in WRITABLE_CARD_EXTS:
            return None
        parent_res = candidate_raw.parent.resolve()
        parent_res.relative_to(root_res)
        candidate = candidate_raw.resolve() if candidate_raw.exists() else (parent_res / candidate_raw.name)
        rel = candidate.relative_to(root_res)
        if not rel.parts or any(p.startswith(".") for p in rel.parts):
            return None
        if rel.parts[0] == "boards":
            return None
        if rel.parts[0] == "board" and rel.parts[-1].lower() == "feedback.md":
            return None
        if candidate.exists() and not candidate.is_file():
            return None
        return candidate
    except (ValueError, OSError):
        return None


def hydrate_file_cards(payload: dict, base_dir: Path, project_root: Path | None) -> None:
    """Sync filePath-bound Markdown cards from disk and attach exact baseSha256 for CAS conflict detection."""
    if project_root is None:
        return
    for card in payload.get("cards", []):
        fp = card.get("filePath")
        if not fp:
            continue
        resolved_md = resolve_confined_file(project_root, fp) or resolve_image_path(fp, base_dir, project_root)
        if resolved_md is not None and resolved_md.is_file():
            try:
                raw_bytes = resolved_md.read_bytes()
                sha = hashlib.sha256(raw_bytes).hexdigest()
                text = raw_bytes.decode("utf-8", errors="replace")
                if len(text) > MAX_CARD_MD_CHARS:
                    card["markdown"] = text[:MAX_CARD_MD_CHARS]
                    card["readOnlyTruncated"] = True
                else:
                    card["markdown"] = text
                    card["readOnlyTruncated"] = False
                card["baseSha256"] = sha
                if not card.get("title"):
                    card["title"] = resolved_md.name
            except OSError:
                pass


def scan_project_assets(project_root: Path) -> tuple[list[str], list[dict]]:
    """Dynamically scan all non-ignored project files and top-level folders (zero hard-coded phase list!)."""
    items: list[dict] = []
    top_dirs_set: set[str] = set()
    root_res = project_root.resolve()
    for p in sorted(root_res.rglob("*")):
        if not p.is_file():
            continue
        try:
            rel = p.relative_to(root_res)
        except ValueError:
            continue
        if any(part.startswith(".") or part in IGNORED_SCAN_DIRS for part in rel.parts):
            continue
        rel_posix = rel.as_posix()
        top_dir = rel.parts[0] if len(rel.parts) > 1 else "."
        if top_dir != ".":
            top_dirs_set.add(top_dir)
        ext = p.suffix.lower()
        kind = "image" if ext in IMAGE_EXTS else ("markdown" if ext in TEXT_EXTS else "file")
        try:
            st = p.stat()
            size = st.st_size
            mtime = int(st.st_mtime)
        except OSError:
            size, mtime = 0, 0
        items.append({
            "path": rel_posix,
            "name": p.name,
            "topDir": top_dir,
            "kind": kind,
            "size": size,
            "mtime": mtime,
        })
    preferred_order = ["design", "model", "export", "work"]
    top_dirs = [d for d in preferred_order if d in top_dirs_set] + sorted(d for d in top_dirs_set if d not in preferred_order)
    return top_dirs, items


def heal_and_resolve_images(
    data: dict,
    base_dir: Path,
    project_root: Path | None,
    hash_cache: dict[Path, tuple[int, int, str]] | None = None,
) -> tuple[dict, bool]:
    """Resolve images with zero disk scan on normal hit, and lazy sha256 self-healing ONLY when a file moved!"""
    payload = json.loads(json.dumps(data))
    healed = False
    cache = hash_cache if hash_cache is not None else {}

    for img in payload.get("images", []):
        if img.get("dataUri"):
            continue
        src = img.get("path") or img.get("src") or ""
        if src.startswith("data:"):
            img["dataUri"] = src
            continue
        resolved = resolve_image_path(src, base_dir, project_root)
        # Lazy self-heal ONLY when path is missing AND we have a recorded sha256!
        if resolved is None and project_root is not None and img.get("sha256"):
            hit = find_existing_by_sha256(project_root, str(img["sha256"]), cache)
            if hit is not None:
                resolved = hit
                new_rel = hit.resolve().relative_to(project_root.resolve()).as_posix()
                img["path"] = new_rel
                healed = True
                print(f"[self-heal] Re-linked moved image '{img.get('id')}': {src} -> {new_rel}", flush=True)
        if resolved is None:
            raise FileNotFoundError(f"Image not found: {src} (searched from {base_dir})")
        # Record sha256 lazily for future self-healing
        if not img.get("sha256"):
            try:
                img["sha256"] = file_sha256(resolved)
                healed = True
            except OSError:
                pass
        img["dataUri"] = encode_image_data_uri(resolved)

    # Also hydrate any Markdown card bound to a real .md file with exact baseSha256 for CAS conflict checks
    hydrate_file_cards(payload, base_dir, project_root)

    return payload, healed


def compile_html(
    data: dict,
    base_dir: Path,
    project_root: Path | None = None,
    live_save: bool = False,
    hash_cache: dict[Path, tuple[int, int, str]] | None = None,
    extra_runtime: dict | None = None,
) -> tuple[str, dict, bool]:
    payload, healed = heal_and_resolve_images(normalize_workspace(data), base_dir, project_root, hash_cache=hash_cache)
    payload["liveSave"] = live_save
    if extra_runtime:
        payload.update(extra_runtime)

    shell = SHELL_PATH.read_text(encoding="utf-8")
    theme_css = THEME_PATH.read_text(encoding="utf-8").replace("</style>", "<\\/style>")
    core_js = CORE_JS_PATH.read_text(encoding="utf-8").replace("</script>", "<\\/script>")
    module_chunks = []
    if MODULES_DIR.is_dir():
        for mod_path in sorted(MODULES_DIR.glob("*.js")):
            code = mod_path.read_text(encoding="utf-8").replace("</script>", "<\\/script>")
            module_chunks.append(f"// --- {mod_path.name} ---\n{code}")
    modules_js = "\n\n".join(module_chunks)
    safe_json = json.dumps(payload, ensure_ascii=False).replace("</", "<\\/")

    html = (
        shell.replace("__BOARD_THEME_CSS__", theme_css, 1)
        .replace("__BOARD_DATA_JSON__", safe_json, 1)
        .replace("__BOARD_CORE_JS__", core_js, 1)
        .replace("__BOARD_MODULES_JS__", modules_js, 1)
    )
    return html, payload, healed


def apply_incremental_patch(workspace: dict, patch: dict, project_root: Path) -> dict:
    """Incrementally patch persistent board/workspace.json without losing user work!
    - Preserves swatches, swatchGroups, existing images/positions/rotations, zones, cards, links
    - Updates existing image path by id cleanly if Agent reorganized folders
    - Appends new Main-Rail images horizontally to the right along Z=0
    - Replaces checks with new round's focused verification items (Agent -> User)
    - Clears previous user annotations & sketches (User -> Agent exclusive channel!)
    """
    ws = normalize_workspace(workspace)
    for k in ("title", "stage", "subtitle", "defaultTab", "showGuides", "uploadDir"):
        if k in patch and patch[k] is not None:
            ws[k] = patch[k]

    # 1. Merge pure-canvas Virtual Zones
    ws.setdefault("zones", [])
    existing_zone_ids = {z.get("id") for z in ws["zones"]}
    for z in patch.get("zones", []):
        if z.get("id") not in existing_zone_ids:
            ws["zones"].append(dict(z))
            existing_zone_ids.add(z.get("id"))

    # 2. Merge Images (update path/label by id; append new Main-Rail images rightward!)
    ws.setdefault("images", [])
    by_id = {im.get("id"): im for im in ws["images"] if im.get("id")}
    by_path = {im.get("path"): im for im in ws["images"] if im.get("path")}

    rail_right = 0.0
    has_rail = False
    for im in ws["images"]:
        if im.get("rail", True) is not False and isinstance(im.get("wx"), (int, float)):
            w = float(im.get("wDisp") or 360)
            rail_right = max(rail_right, float(im["wx"]) + w)
            has_rail = True

    for new_im in patch.get("images", []):
        im_id = new_im.get("id")
        im_path = new_im.get("path")
        if im_id and im_id in by_id:
            if new_im.get("label"):
                by_id[im_id]["label"] = new_im["label"]
            if im_path:
                by_id[im_id]["path"] = im_path
                resolved = resolve_image_path(im_path, project_root / "board", project_root)
                if resolved is not None:
                    try:
                        by_id[im_id]["sha256"] = file_sha256(resolved)
                    except OSError:
                        pass
            continue
        if im_path and im_path in by_path:
            continue
        im_copy = dict(new_im)
        if im_path and not im_copy.get("sha256"):
            resolved = resolve_image_path(im_path, project_root / "board", project_root)
            if resolved is not None:
                try:
                    im_copy["sha256"] = file_sha256(resolved)
                except OSError:
                    pass
        on_rail = im_copy.get("rail", True) is not False
        if on_rail and has_rail and im_copy.get("wx") is None:
            im_copy["wx"] = round(rail_right + 48)
            im_copy["wy"] = -(im_copy.get("hDisp") or 420)
            im_copy["userPositioned"] = True
            rail_right = im_copy["wx"] + float(im_copy.get("wDisp") or 360)
        ws["images"].append(im_copy)
        if im_id:
            by_id[im_id] = im_copy

    # 3. Merge Markdown Cards (preserving user cards; updating matched ids)
    ws.setdefault("cards", [])
    cards_by_id = {c.get("id"): c for c in ws["cards"] if c.get("id")}
    for nc in patch.get("cards", []):
        cid = nc.get("id")
        if cid and cid in cards_by_id:
            for fld in ("title", "markdown", "filePath"):
                if fld in nc:
                    cards_by_id[cid][fld] = nc[fld]
        else:
            ws["cards"].append(dict(nc))

    # 4. Merge Links
    ws.setdefault("links", [])
    link_ids = {l.get("id") for l in ws["links"] if l.get("id")}
    for nl in patch.get("links", []):
        if nl.get("id") and nl["id"] in link_ids:
            continue
        ws["links"].append(dict(nl))

    # 5. Seed Swatches ONLY if workspace has none yet (never overwrite user-calibrated palette!)
    if patch.get("swatches") and not ws.get("swatches"):
        ws["swatches"] = list(patch["swatches"])

    # 6. Replace Checks with new verification items (Agent -> User)
    if "checks" in patch:
        ws["checks"] = list(patch["checks"])

    # 7. Always clear previous user annotations & sketches (strict User -> Agent channel!)
    ws["annotations"] = []
    ws["sketches"] = []
    return ws


def strip_runtime_data_uris(ws_obj: dict) -> dict:
    clean = json.loads(json.dumps(ws_obj))
    clean.pop("liveSave", None)
    clean.pop("workspaceSha256", None)
    for im in clean.get("images", []):
        im.pop("dataUri", None)
    for card in clean.get("cards", []):
        for rk in (
            "baseSha256",
            "readOnlyTruncated",
            "dirty",
            "saveState",
            "lastSavedMarkdown",
            "conflictDiskMarkdown",
            "conflictDiskSha256",
            "editing",
            "userCreated",
            "modified",
        ):
            card.pop(rk, None)
    return clean


def cmd_init(args: argparse.Namespace) -> int:
    root = Path(args.project_dir).expanduser().resolve()
    root.mkdir(parents=True, exist_ok=True)
    target_dirs = (("board", "唯一增量画板状态（workspace.json）与最新提交反馈（feedback.md / .json）"),) if getattr(args, "minimal", False) else STANDARD_DIRS
    created = []
    for name, desc in target_dirs:
        d = root / name
        if not d.exists():
            d.mkdir(parents=True, exist_ok=True)
            created.append(name)
        print(f"  {name}/  — {desc}")
    mode_tag = "minimal (board/ only)" if getattr(args, "minimal", False) else "standard"
    print(f"\nWorkspace ready at: {root} [{mode_tag}] (created {len(created)} new folders)")
    return 0


def cmd_patch(args: argparse.Namespace) -> int:
    ws_path = Path(args.workspace).expanduser().resolve()
    patch_path = Path(args.patch).expanduser().resolve()
    project_root = infer_project_root(ws_path, args.project_dir)
    patch = json.loads(patch_path.read_text(encoding="utf-8"))
    existing = json.loads(ws_path.read_text(encoding="utf-8")) if ws_path.exists() else {}
    merged = apply_incremental_patch(existing, patch, project_root)
    atomic_write_text(ws_path, json.dumps(merged, ensure_ascii=False, indent=2) + "\n")
    print(f"Patched workspace: {ws_path}", flush=True)
    return 0


def cmd_build(args: argparse.Namespace) -> int:
    data_path = Path(args.data).expanduser().resolve()
    project_root = infer_project_root(data_path, getattr(args, "project_dir", None))
    data = json.loads(data_path.read_text(encoding="utf-8"))
    html_text, _, _ = compile_html(data, data_path.parent, project_root=project_root, live_save=False)

    out_path = Path(args.output).expanduser().resolve()
    atomic_write_text(out_path, html_text)
    print(f"Built self-contained board: {out_path}", flush=True)
    if args.open:
        webbrowser.open(out_path.as_uri())
    return 0


def cmd_serve(args: argparse.Namespace) -> int:
    data_path = Path(args.data).expanduser().resolve()
    project_root = infer_project_root(data_path, args.project_dir)
    hash_cache: dict[Path, tuple[int, int, str]] = {}
    write_lock = threading.Lock()
    state_box: dict[str, object] = {"data": {}, "hydrated": {}, "disk_sha": ""}

    def sync_from_disk_locked(force: bool = False) -> None:
        raw_bytes = data_path.read_bytes()
        disk_sha = hashlib.sha256(raw_bytes).hexdigest()
        if not force and disk_sha == state_box["disk_sha"]:
            return
        parsed = normalize_workspace(json.loads(raw_bytes.decode("utf-8")))
        hydrated, healed = heal_and_resolve_images(parsed, data_path.parent, project_root, hash_cache=hash_cache)
        if healed:
            clean_text = json.dumps(strip_runtime_data_uris(hydrated), ensure_ascii=False, indent=2) + "\n"
            atomic_write_text(data_path, clean_text)
            disk_sha = hashlib.sha256(clean_text.encode("utf-8")).hexdigest()
            parsed = strip_runtime_data_uris(hydrated)
        state_box["data"] = parsed
        state_box["hydrated"] = hydrated
        state_box["disk_sha"] = disk_sha

    with write_lock:
        sync_from_disk_locked(force=True)

    out_feedback = Path(args.out).expanduser().resolve() if args.out else (data_path.parent / "feedback.json")
    out_feedback.parent.mkdir(parents=True, exist_ok=True)
    out_md = out_feedback.with_suffix(".md")
    saved_event = threading.Event()

    def render_live_html_bytes() -> bytes:
        with write_lock:
            sync_from_disk_locked()
            fresh_html, _, _ = compile_html(
                state_box["data"],  # type: ignore[arg-type]
                data_path.parent,
                project_root=project_root,
                live_save=True,
                hash_cache=hash_cache,
                extra_runtime={"workspaceSha256": state_box["disk_sha"]},
            )
            return fresh_html.encode("utf-8")

    def send_json(handler: BaseHTTPRequestHandler, status: int, obj: dict) -> None:
        raw = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        handler.send_response(status)
        handler.send_header("Content-Type", "application/json; charset=utf-8")
        handler.send_header("Content-Length", str(len(raw)))
        handler.send_header("Cache-Control", "no-store")
        handler.send_header("Connection", "close")
        handler.end_headers()
        handler.wfile.write(raw)

    class Handler(BaseHTTPRequestHandler):
        protocol_version = "HTTP/1.1"
        timeout = 15

        def log_message(self, format: str, *log_args: object) -> None:
            return

        def setup(self) -> None:
            self.request.settimeout(self.timeout)
            super().setup()

        def do_HEAD(self) -> None:
            parsed = urlparse(self.path)
            if parsed.path in ("/", "/index.html"):
                body_bytes = render_live_html_bytes()
                self.send_response(200)
                self.send_header("Content-Type", "text/html; charset=utf-8")
                self.send_header("Content-Length", str(len(body_bytes)))
                self.send_header("Connection", "close")
                self.end_headers()
            else:
                self.send_error(404)

        def do_GET(self) -> None:
            parsed = urlparse(self.path)
            if parsed.path in ("/", "/index.html"):
                body_bytes = render_live_html_bytes()
                self.send_response(200)
                self.send_header("Content-Type", "text/html; charset=utf-8")
                self.send_header("Content-Length", str(len(body_bytes)))
                self.send_header("Cache-Control", "no-store")
                self.send_header("Connection", "close")
                self.end_headers()
                self.wfile.write(body_bytes)
            elif parsed.path == "/api/version":
                with write_lock:
                    sync_from_disk_locked()
                    cur = state_box["data"]  # type: ignore[assignment]
                    ver_obj = {
                        "workspaceSha256": state_box["disk_sha"],
                        "stage": cur.get("stage", ""),
                        "imageCount": len(cur.get("images") or []),
                    }
                send_json(self, 200, ver_obj)
            elif parsed.path == "/api/files":
                top_dirs, files = scan_project_assets(project_root)
                send_json(self, 200, {"root": project_root.name, "topDirs": top_dirs, "files": files})
            elif parsed.path == "/api/file":
                qs = parse_qs(parsed.query)
                rel_req = unquote((qs.get("path") or [""])[0])
                target = resolve_confined_file(project_root, rel_req)
                if target is None:
                    self.send_error(404)
                    return
                mime, _ = mimetypes.guess_type(str(target))
                if not mime:
                    mime = "text/plain; charset=utf-8" if target.suffix.lower() in TEXT_EXTS else "application/octet-stream"
                raw = target.read_bytes()
                file_hash = hashlib.sha256(raw).hexdigest()
                self.send_response(200)
                self.send_header("Content-Type", mime)
                self.send_header("Content-Length", str(len(raw)))
                self.send_header("X-File-Sha256", file_hash)
                self.send_header("Cache-Control", "no-store")
                self.send_header("Connection", "close")
                self.end_headers()
                self.wfile.write(raw)
            elif parsed.path == "/favicon.ico":
                self.send_response(204)
                self.send_header("Content-Length", "0")
                self.send_header("Connection", "close")
                self.end_headers()
            else:
                self.send_error(404)

        def do_POST(self) -> None:
            length = int(self.headers.get("Content-Length", "0"))
            body = self.rfile.read(length)

            if self.path == "/api/check-hash":
                try:
                    req = json.loads(body.decode("utf-8"))
                except json.JSONDecodeError as exc:
                    send_json(self, 400, {"error": str(exc)})
                    return
                sha = str(req.get("sha256", "")).lower().strip()
                hit = find_existing_by_sha256(project_root, sha, hash_cache)
                if hit is not None:
                    rel = hit.relative_to(project_root.resolve()).as_posix()
                    send_json(self, 200, {"exists": True, "relPath": rel, "sha256": sha})
                else:
                    send_json(self, 200, {"exists": False})
                return

            if self.path == "/api/upload":
                filename = unquote(self.headers.get("X-Filename", "image.png"))
                sha = hashlib.sha256(body).hexdigest()
                hit = find_existing_by_sha256(project_root, sha, hash_cache)
                if hit is not None:
                    rel = hit.relative_to(project_root.resolve()).as_posix()
                    send_json(self, 200, {"ok": True, "reused": True, "relPath": rel, "sha256": sha})
                    return
                with write_lock:
                    sync_from_disk_locked()
                    cur_upload_dir = state_box["data"].get("uploadDir")  # type: ignore[union-attr]
                dest = safe_upload_destination(project_root, filename, upload_dir=cur_upload_dir)
                atomic_write_bytes(dest, body)
                st = dest.stat()
                hash_cache[dest] = (st.st_size, st.st_mtime_ns, sha)
                rel = dest.relative_to(project_root.resolve()).as_posix()
                send_json(self, 200, {"ok": True, "reused": False, "relPath": rel, "sha256": sha})
                return

            if self.path == "/api/save-card":
                try:
                    req = json.loads(body.decode("utf-8"))
                except json.JSONDecodeError as exc:
                    send_json(self, 400, {"ok": False, "error": str(exc)})
                    return
                rel_req = str(req.get("filePath") or "").strip()
                markdown_text = str(req.get("markdown") if req.get("markdown") is not None else "")
                base_sha = str(req.get("baseSha256") or "").lower().strip()
                force = bool(req.get("force"))
                target = resolve_confined_writable_md(project_root, rel_req)
                if target is None:
                    send_json(self, 403, {"ok": False, "error": "仅允许保存项目目录内的非 board/ .md 文件"})
                    return
                rel_posix = target.relative_to(project_root.resolve()).as_posix()
                new_bytes = markdown_text.encode("utf-8")
                with write_lock:
                    if target.exists():
                        disk_bytes = target.read_bytes()
                        disk_sha = hashlib.sha256(disk_bytes).hexdigest()
                        if not force and base_sha and disk_sha != base_sha:
                            disk_text = disk_bytes.decode("utf-8", errors="replace")
                            send_json(
                                self,
                                409,
                                {
                                    "ok": False,
                                    "conflict": True,
                                    "filePath": rel_posix,
                                    "diskSha256": disk_sha,
                                    "diskMarkdown": disk_text[:MAX_CARD_MD_CHARS],
                                    "message": "磁盘上的文件已被外部修改",
                                },
                            )
                            return
                        if new_bytes == disk_bytes:
                            send_json(self, 200, {"ok": True, "unchanged": True, "filePath": rel_posix, "sha256": disk_sha})
                            return
                    atomic_write_bytes(target, new_bytes)
                    new_sha = hashlib.sha256(new_bytes).hexdigest()
                    for c in state_box["hydrated"].get("cards", []):  # type: ignore[union-attr]
                        if c.get("filePath") == rel_req or c.get("filePath") == rel_posix:
                            c["markdown"] = markdown_text
                            c["baseSha256"] = new_sha
                send_json(self, 200, {"ok": True, "unchanged": False, "filePath": rel_posix, "sha256": new_sha})
                return

            if self.path == "/api/save":
                try:
                    obj = json.loads(body.decode("utf-8"))
                except json.JSONDecodeError as exc:
                    send_json(self, 400, {"error": str(exc)})
                    return
                saved_sketches = []
                for item in obj.get("sketchExports") or []:
                    img_id = re.sub(r"[^0-9A-Za-z._\-]+", "_", str(item.get("imageId") or "img"))
                    uri = str(item.get("dataUri") or "")
                    if "," in uri and uri.startswith("data:image/"):
                        try:
                            raw_png = base64.b64decode(uri.split(",", 1)[1])
                            sk_path = out_feedback.parent / f"sketch_{img_id}.png"
                            atomic_write_bytes(sk_path, raw_png)
                            saved_sketches.append(sk_path.name)
                        except Exception:
                            pass
                payload_out = obj.get("payload", obj)
                if saved_sketches and isinstance(payload_out, dict):
                    payload_out["sketchFiles"] = saved_sketches
                atomic_write_text(
                    out_feedback,
                    json.dumps(payload_out, ensure_ascii=False, indent=2) + "\n",
                )
                if obj.get("markdown"):
                    atomic_write_text(out_md, str(obj["markdown"]) + "\n")

                # Persist complete live workspace state back into board/workspace.json (Copy-on-Write!)
                ws_state = obj.get("workspaceState")
                if isinstance(ws_state, dict):
                    with write_lock:
                        sync_from_disk_locked()
                        merged_ws = dict(state_box["data"])  # type: ignore[arg-type]
                        for k in ("images", "zones", "cards", "links", "swatches", "swatchGroups", "checks"):
                            if k in ws_state:
                                merged_ws[k] = ws_state[k]
                        clean_text = json.dumps(strip_runtime_data_uris(merged_ws), ensure_ascii=False, indent=2) + "\n"
                        atomic_write_text(data_path, clean_text)
                        state_box["data"] = strip_runtime_data_uris(merged_ws)
                        state_box["disk_sha"] = hashlib.sha256(clean_text.encode("utf-8")).hexdigest()

                send_json(self, 200, {"ok": True, "sketchFiles": saved_sketches, "feedback": out_feedback.name})
                saved_event.set()
                threading.Thread(target=server.shutdown, daemon=True).start()
                return

            self.send_error(404)

    if args.save_html:
        archive_path = Path(args.save_html).expanduser().resolve()
        archive_path.parent.mkdir(parents=True, exist_ok=True)
        with write_lock:
            offline_html, _, _ = compile_html(state_box["data"], data_path.parent, project_root=project_root, live_save=False, hash_cache=hash_cache)  # type: ignore[arg-type]
        archive_path.write_text(offline_html, encoding="utf-8")
        print(f"Saved offline archive: {archive_path}", flush=True)

    class BoardHTTPServer(ThreadingHTTPServer):
        daemon_threads = True
        allow_reuse_address = True

    server = BoardHTTPServer(("127.0.0.1", args.port), Handler)
    port = server.server_address[1]
    url = f"http://127.0.0.1:{port}/"
    print(f"Serving OVM Board at {url}", flush=True)
    print(f"Project root: {project_root}", flush=True)
    print(f"Workspace state: {data_path}", flush=True)
    print(f"Latest feedback: {out_feedback} (and {out_md.name})", flush=True)
    if args.open:
        webbrowser.open(url)

    try:
        server.serve_forever(poll_interval=0.2)
    except KeyboardInterrupt:
        print("\nStopped by user.", flush=True)
        return 130
    finally:
        server.server_close()

    print(f"Feedback saved to: {out_feedback}", flush=True)
    return 0


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="OVM Visual Board incremental workbench")
    sub = parser.add_subparsers(dest="cmd", required=True)

    p_init = sub.add_parser("init", help="Initialize lightweight open folders (or --minimal board/ only)")
    p_init.add_argument("project_dir", help="Target project directory")
    p_init.add_argument("--minimal", action="store_true", help="Create only board/ without adding other top-level folders")
    p_init.set_defaults(func=cmd_init)

    p_patch = sub.add_parser("patch", help="Incrementally patch persistent board/workspace.json")
    p_patch.add_argument("workspace", help="Path to persistent board/workspace.json")
    p_patch.add_argument("patch", help="Path to small incremental patch JSON")
    p_patch.add_argument("--project-dir", help="Project root directory")
    p_patch.set_defaults(func=cmd_patch)

    p_build = sub.add_parser("build", help="Offline single-file HTML fallback")
    p_build.add_argument("data", help="Input workspace JSON file")
    p_build.add_argument("-o", "--output", required=True, help="Output HTML file path")
    p_build.add_argument("--project-dir", help="Optional project root directory")
    p_build.add_argument("--open", action="store_true", help="Open the HTML in default browser")
    p_build.set_defaults(func=cmd_build)

    p_serve = sub.add_parser("serve", help="Serve persistent workspace.json locally")
    p_serve.add_argument("data", help="Path to board/workspace.json")
    p_serve.add_argument("--out", help="Optional feedback JSON path (default: board/feedback.json)")
    p_serve.add_argument("--save-html", help="Optional path to also write a static offline HTML archive")
    p_serve.add_argument("--project-dir", help="Project root directory")
    p_serve.add_argument("--port", type=int, default=0, help="Port on 127.0.0.1 (0 = auto)")
    p_serve.add_argument("--open", action="store_true", help="Open the URL in default browser")
    p_serve.set_defaults(func=cmd_serve)

    args = parser.parse_args(argv)
    return args.func(args)


if __name__ == "__main__":
    raise SystemExit(main())
