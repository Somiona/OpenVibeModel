import importlib.util
import json
from pathlib import Path
import sys
from tempfile import TemporaryDirectory
import types
import unittest
from unittest import mock


SCRIPT_PATH = Path(__file__).resolve().parents[1] / "skills/ovm-review-tech/scripts/pose_audit.py"


def _load_pose_audit(fake_bpy):
    fake_np = types.ModuleType("numpy")
    fake_mathutils = types.ModuleType("mathutils")
    fake_bvhtree = types.ModuleType("mathutils.bvhtree")
    fake_bvhtree.BVHTree = object
    fake_kdtree = types.ModuleType("mathutils.kdtree")
    fake_kdtree.KDTree = object
    stubs = {
        "bpy": fake_bpy,
        "numpy": fake_np,
        "mathutils": fake_mathutils,
        "mathutils.bvhtree": fake_bvhtree,
        "mathutils.kdtree": fake_kdtree,
    }
    with mock.patch.dict(sys.modules, stubs):
        spec = importlib.util.spec_from_file_location("pose_audit_under_test", SCRIPT_PATH)
        mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(mod)
        return mod


class PoseAuditTests(unittest.TestCase):
    def test_rejects_hidden_object_before_evaluating_rest_mesh(self):
        hidden_obj = types.SimpleNamespace(
            name="Jacket", type="MESH", mode="OBJECT", visible_get=lambda: False
        )
        fake_bpy = types.SimpleNamespace(
            context=types.SimpleNamespace(
                scene=types.SimpleNamespace(),
                view_layer=types.SimpleNamespace(objects={"Jacket": hidden_obj}),
            )
        )
        mod = _load_pose_audit(fake_bpy)
        with self.assertRaises(ValueError) as ctx:
            mod.audit("Jacket")
        self.assertIn("visible mesh", str(ctx.exception))

    def test_rejects_hidden_relative_to_reference(self):
        mesh = types.SimpleNamespace(vertices=[1, 2, 3], edges=[], loops=[], polygons=[])
        vis_obj = types.SimpleNamespace(
            name="Body", type="MESH", mode="OBJECT", data=mesh, visible_get=lambda: True
        )
        hidden_ref = types.SimpleNamespace(
            name="Handle", type="EMPTY", mode="OBJECT", visible_get=lambda: False
        )
        fake_bpy = types.SimpleNamespace(
            context=types.SimpleNamespace(
                scene=types.SimpleNamespace(),
                view_layer=types.SimpleNamespace(objects={"Body": vis_obj, "Handle": hidden_ref}),
            )
        )
        mod = _load_pose_audit(fake_bpy)
        with mock.patch.object(mod, "_signature", return_value=(3, 0, 0, 0, "abc")):
            with self.assertRaises(ValueError) as ctx:
                mod.audit("Body", anchors=[0], relative_to="Handle")
        self.assertIn("visible object", str(ctx.exception))

    def test_cli_out_writes_exclusive_json_and_never_overwrites(self):
        fake_bpy = types.SimpleNamespace(context=types.SimpleNamespace())
        mod = _load_pose_audit(fake_bpy)
        sample_report = {"object": "Cube", "samples": []}
        with TemporaryDirectory() as tmp:
            out_path = Path(tmp) / "pose.json"
            with mock.patch.object(mod, "audit", return_value=sample_report) as mocked:
                mod.main(["--object", "Cube", "--mirror", "X", "--out", str(out_path)])
            mocked.assert_called_once()
            self.assertEqual(mocked.call_args.kwargs["name"], "Cube")
            self.assertEqual(mocked.call_args.kwargs["mirror"], "X")
            self.assertNotIn("out", mocked.call_args.kwargs)
            self.assertEqual(json.loads(out_path.read_text(encoding="utf-8")), sample_report)

            # Second write to same path must fail with FileExistsError (exclusive "x" mode)
            with mock.patch.object(mod, "audit", return_value=sample_report):
                with self.assertRaises(FileExistsError):
                    mod.main(["--object", "Cube", "--out", str(out_path)])

    def test_estimate_focus_tris_counts_only_focused_faces_and_handles_single_face(self):
        fake_bpy = types.SimpleNamespace(context=types.SimpleNamespace())
        mod = _load_pose_audit(fake_bpy)

        # Single focused quad must not raise IndexError and yields 2 tris
        self.assertEqual(mod._estimate_focus_tris([(0, 1, 2, 3)], [True]), 2)
        self.assertEqual(mod._estimate_focus_tris([(0, 1, 2, 3)], [False]), 0)
        self.assertEqual(mod._estimate_focus_tris([], []), 0)

        # Narrow --region on a 60k-quad character must stay well below 50k tri budget
        faces = [(0, 1, 2, 3)] * 60000
        focus = [True] * 100 + [False] * 59900
        self.assertEqual(mod._estimate_focus_tris(faces, focus), 200)
        # Full-mesh focus exceeds 50k tri budget
        self.assertEqual(mod._estimate_focus_tris(faces, [True] * 60000), 120000)


if __name__ == "__main__":
    unittest.main()
