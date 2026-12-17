import contextlib
import io
import json
from pathlib import Path
import sys
import tempfile
import types
import unittest

# pose_audit imports Blender-only modules at the top; stub them so the CLI
# plumbing can be tested with plain Python (audit itself is replaced below).
for _name in ("bpy", "mathutils", "mathutils.bvhtree", "mathutils.kdtree"):
    sys.modules.setdefault(_name, types.ModuleType(_name))
sys.modules["mathutils.bvhtree"].BVHTree = object
sys.modules["mathutils.kdtree"].KDTree = object

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "skills/ovm-rig-deform/scripts"))
import pose_audit


class PoseAuditOutTests(unittest.TestCase):
    def setUp(self):
        self.calls = []
        self.original = pose_audit.audit

        def fake_audit(**kwargs):
            self.calls.append(kwargs)
            return {"object": kwargs["name"], "samples": []}

        pose_audit.audit = fake_audit
        self.addCleanup(setattr, pose_audit, "audit", self.original)

    def test_out_writes_json_file_and_keeps_stdout_clean(self):
        with tempfile.TemporaryDirectory() as tmp:
            out = Path(tmp) / "report.json"
            stdout = io.StringIO()
            with contextlib.redirect_stdout(stdout):
                pose_audit.main(["--object", "Cube", "--mirror", "X", "--out", str(out)])
            self.assertEqual(stdout.getvalue(), "")
            self.assertEqual(json.loads(out.read_text(encoding="utf-8")),
                             {"object": "Cube", "samples": []})
            self.assertTrue(out.read_text(encoding="utf-8").endswith("\n"))
        # --out is CLI plumbing, not an audit() argument.
        self.assertNotIn("out", self.calls[0])
        self.assertEqual(self.calls[0]["mirror"], "X")

    def test_out_never_overwrites_existing_file(self):
        with tempfile.TemporaryDirectory() as tmp:
            out = Path(tmp) / "report.json"
            out.write_text("keep me\n", encoding="utf-8")
            with self.assertRaises(FileExistsError):
                pose_audit.main(["--object", "Cube", "--out", str(out)])
            self.assertEqual(out.read_text(encoding="utf-8"), "keep me\n")

    def test_without_out_still_prints_json_to_stdout(self):
        stdout = io.StringIO()
        with contextlib.redirect_stdout(stdout):
            pose_audit.main(["--object", "Cube"])
        self.assertEqual(json.loads(stdout.getvalue()), {"object": "Cube", "samples": []})


if __name__ == "__main__":
    unittest.main()
