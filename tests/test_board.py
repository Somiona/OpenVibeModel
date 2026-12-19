import argparse
import base64
import contextlib
import io
import json
from pathlib import Path
import shutil
import sys
from tempfile import TemporaryDirectory
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "skills" / "ovm-board" / "scripts"))
import board as ovm_board

PNG_A = base64.b64decode(
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=="
)
PNG_B = base64.b64decode(
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
)


class BoardToolTests(unittest.TestCase):
    def _init(self, root: Path):
        with contextlib.redirect_stdout(io.StringIO()):
            ovm_board.cmd_init(argparse.Namespace(project_dir=str(root)))

    def test_init_creates_open_five_dirs(self):
        with TemporaryDirectory() as tmp:
            root = Path(tmp)
            self._init(root)
            for name in ("design", "model", "export", "work", "board"):
                self.assertTrue((root / name).is_dir())
            self.assertFalse((root / "00-source").exists())

    def test_dynamic_scan_and_lazy_sha256_self_heal(self):
        with TemporaryDirectory() as tmp:
            root = Path(tmp)
            self._init(root)
            img = root / "design" / "concept.png"
            img.write_bytes(PNG_A)
            (root / "textures").mkdir()
            (root / "textures" / "albedo.png").write_bytes(PNG_B)

            top_dirs, files = ovm_board.scan_project_assets(root)
            self.assertEqual(top_dirs, ["design", "textures"])
            self.assertEqual({f["path"] for f in files}, {"design/concept.png", "textures/albedo.png"})

            ws = {
                "title": "Test",
                "images": [{"id": "src", "label": "原图", "path": "design/concept.png", "rail": True}],
            }
            payload, healed = ovm_board.heal_and_resolve_images(ws, root / "board", root)
            self.assertTrue(healed)
            sha = payload["images"][0]["sha256"]
            self.assertTrue(sha)

            # Move the image to a new subfolder; lazy sha256 self-healing must re-link it cleanly
            (root / "design" / "archive").mkdir()
            shutil.move(str(img), str(root / "design" / "archive" / "concept_moved.png"))
            ws["images"][0]["sha256"] = sha
            healed_payload, healed2 = ovm_board.heal_and_resolve_images(ws, root / "board", root)
            self.assertTrue(healed2)
            self.assertEqual(healed_payload["images"][0]["path"], "design/archive/concept_moved.png")
            self.assertTrue(healed_payload["images"][0]["dataUri"].startswith("data:image/png;base64,"))

    def test_incremental_patch_appends_rightward_and_clears_user_annotations(self):
        with TemporaryDirectory() as tmp:
            root = Path(tmp)
            self._init(root)
            (root / "design" / "v0.png").write_bytes(PNG_A)
            (root / "design" / "v1.png").write_bytes(PNG_B)

            ws = {
                "title": "Char",
                "stage": "读图",
                "images": [
                    {"id": "src", "label": "原图", "path": "design/v0.png", "rail": True, "wx": 0, "wy": -420, "wDisp": 360, "hDisp": 420}
                ],
                "zones": [{"id": "z1", "title": "头部参考", "wx": -40, "wy": -860, "wDisp": 340, "hDisp": 300}],
                "links": [{"id": "l1", "from": {"kind": "zone", "id": "z1"}, "to": {"kind": "image", "id": "src", "x": 0.5, "y": 0.2}, "label": "脸型"}],
                "swatches": [{"id": "s1", "group": "毛色", "name": "橘毛", "hex": "#FF8844", "imageId": "src", "x": 0.5, "y": 0.5}],
                "swatchGroups": ["毛色"],
                "annotations": [{"id": "old_a", "note": "上轮红标"}],
                "sketches": [{"id": "old_sk", "imageId": "src", "color": "#E5484D", "points": [[0.1, 0.1], [0.2, 0.2]]}],
                "checks": [{"id": "c0", "title": "旧核对", "status": "ok"}],
            }
            patch = {
                "stage": "三视图 v1 验收",
                "images": [{"id": "v1", "label": "三视图 v1", "path": "design/v1.png", "rail": True}],
                "checks": [{"id": "c1", "title": "新核对", "value": "确认 4 指", "status": "review"}],
            }
            merged = ovm_board.apply_incremental_patch(ws, patch, root)
            v1 = next(i for i in merged["images"] if i["id"] == "v1")
            self.assertGreater(v1["wx"], 360)
            self.assertEqual(merged["swatches"][0]["hex"], "#FF8844")
            self.assertEqual(merged["swatchGroups"], ["毛色"])
            self.assertEqual(len(merged["zones"]), 1)
            self.assertEqual(len(merged["links"]), 1)
            self.assertEqual([c["id"] for c in merged["checks"]], ["c1"])
            self.assertEqual(merged["annotations"], [])
            self.assertEqual(merged["sketches"], [])

            # Also ensure static HTML compilation succeeds cleanly with zero unreplaced placeholders
            html, _, _ = ovm_board.compile_html(merged, root / "board", project_root=root, live_save=False)
            self.assertNotIn("__BOARD_", html)
            self.assertIn("01a-zones.js", html)

    def test_minimal_init_upload_fallback_and_show_guides_patch(self):
        with TemporaryDirectory() as tmp:
            root = Path(tmp)
            with contextlib.redirect_stdout(io.StringIO()):
                ovm_board.cmd_init(argparse.Namespace(project_dir=str(root), minimal=True))
            self.assertTrue((root / "board").is_dir())
            self.assertFalse((root / "design").exists())

            # Without design/ or custom uploadDir, uploads land in board/uploads/
            dest = ovm_board.safe_upload_destination(root, "ref.png")
            self.assertEqual(dest.parent, (root / "board" / "uploads").resolve())
            self.assertFalse((root / "design").exists())

            # Custom uploadDir inside project root is honored; escaping paths fall back safely
            (root / "refs").mkdir()
            dest_custom = ovm_board.safe_upload_destination(root, "ref.png", upload_dir="refs")
            self.assertEqual(dest_custom.parent, (root / "refs").resolve())
            dest_escape = ovm_board.safe_upload_destination(root, "ref.png", upload_dir="../outside")
            self.assertEqual(dest_escape.parent, (root / "board" / "uploads").resolve())

            # Patch merges showGuides & uploadDir cleanly on legacy minimal workspace
            ws = {"title": "Legacy", "images": []}
            merged = ovm_board.apply_incremental_patch(ws, {"showGuides": False, "uploadDir": "refs"}, root)
            self.assertIs(merged["showGuides"], False)
            self.assertEqual(merged["uploadDir"], "refs")
            self.assertEqual(merged["zones"], [])
            self.assertEqual(merged["cards"], [])

    def test_writable_card_confinement_and_atomic_write(self):
        with TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / "design").mkdir()
            (root / "board").mkdir()
            self.assertIsNotNone(ovm_board.resolve_confined_writable_md(root, "design/spec.md"))
            self.assertIsNotNone(ovm_board.resolve_confined_writable_md(root, "board/project-map.md"))
            self.assertIsNone(ovm_board.resolve_confined_writable_md(root, "board/feedback.md"))
            self.assertIsNone(ovm_board.resolve_confined_writable_md(root, "board/workspace.json"))
            self.assertIsNone(ovm_board.resolve_confined_writable_md(root, "../escape.md"))
            self.assertIsNone(ovm_board.resolve_confined_writable_md(root, ".hidden/spec.md"))

            target = root / "design" / "spec.md"
            ovm_board.atomic_write_text(target, "# Spec v1\n")
            self.assertEqual(target.read_text(encoding="utf-8"), "# Spec v1\n")


if __name__ == "__main__":
    unittest.main()
