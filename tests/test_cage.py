import math
from pathlib import Path
import sys
import tempfile
import unittest
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "skills/ovm-native-mesh/scripts"))
import cage as cage_module
from cage import Cage, eye_patch


class NativeTests(unittest.TestCase):
    def test_strip_and_mirror(self):
        g = Cage()
        low = g.row((x, 0, 0) for x in range(4))
        high = g.row((x, 0, 1) for x in range(4))
        g.bridge(low, high)
        pairs = g.mirror_x([low[0], high[0]])
        self.assertEqual((len(g.points), len(g.faces)), (14, 6))
        self.assertEqual(pairs[low[0]], low[0])
        for face in g.faces:
            a, b, c = (g.points[i] for i in face[:3])
            normal_y = (b[2]-a[2])*(c[0]-a[0]) - (b[0]-a[0])*(c[2]-a[2])
            self.assertLess(normal_y, 0)

    def test_invalid_strip_is_not_added(self):
        g = Cage()
        a = g.row((x, 0, 0) for x in range(3))
        b = g.row((x, 0, 1) for x in range(3))
        g.bridge(a, b)
        before = list(g.faces)
        for u, v in [(a, b[:2]), (a, a), (a, b), (b, a), (a, [3, 4, 99])]:
            with self.assertRaises(ValueError):
                g.bridge(u, v)
            self.assertEqual(g.faces, before)
        with self.assertRaises(ValueError):
            g.row([(1, 2, math.inf)])

    def test_open_eyes(self):
        mesh, groups = eye_patch()
        self.assertEqual(len(set().union(*groups)), 128)
        edges = [(a, b) for f in mesh.faces for a, b in zip(f, f[1:] + f[:1])]
        directed = set(edges)
        self.assertEqual(len(directed), 96 * 4)
        boundary = [(a, b) for a, b in edges if (b, a) not in directed]
        self.assertEqual(len(boundary), 64)
        self.assertEqual({i for pair in boundary for i in pair}, set(groups[0] + groups[-1]))

    def test_demo_accepts_dirty_factory_startup(self):
        # Blender 4.5 LTS reports is_dirty=True under --factory-startup even
        # with no .blend loaded; the demo resets to factory settings itself,
        # so a dirty flag alone must not block it.
        bpy = mock.MagicMock()
        bpy.app.background = True
        bpy.data.filepath = ""
        bpy.data.is_dirty = True
        bpy.data.meshes.new.return_value.validate.return_value = False
        bpy.context.screen.areas = []
        bpy.ops.wm.save_as_mainfile.return_value = {"FINISHED"}
        with tempfile.TemporaryDirectory() as tmp:
            out = Path(tmp) / "eye_demo.blend"
            with mock.patch.dict(sys.modules, {"bpy": bpy}):
                cage_module.demo(["--out", str(out)])
        bpy.ops.wm.read_factory_settings.assert_called_once_with(use_empty=True)
        bpy.ops.wm.save_as_mainfile.assert_called_once()


if __name__ == "__main__":
    unittest.main()
