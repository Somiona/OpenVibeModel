from pathlib import Path
import sys
import types
import unittest
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "skills/ovm-review-tech/scripts"))
import rear_profile
from rear_profile import envelope, profiles


def triangle(name, *points):
    return name, points, [(0, 1, 2)]


class _FakeObj:
    def __init__(self, name, *, visible=True, obj_type="MESH"):
        self.name = name
        self.type = obj_type
        self._visible = visible
        self.modifiers = []

    def visible_get(self):
        return self._visible


class _FakeCollection:
    def __init__(self, name, objects, children=()):
        self.name = name
        self.all_objects = list(objects)
        self.children_recursive = list(children)


class RearProfileTests(unittest.TestCase):
    def test_projection_uses_edges_not_nearest_vertex_or_loose_points(self):
        mesh = "head", [(2, 3), (0, 1), (2, 0), (1, 40)], [(0, 1, 2)]
        hits = envelope([mesh], [2, 1, 0, 1, -1])
        self.assertEqual(list(hits), [-1, 0, 1, 2])
        self.assertIsNone(hits[-1])
        self.assertEqual([hits[x]["y"] for x in (0, 1, 2)], [1, 2, 3])

    def test_negative_gap_and_change_of_owner(self):
        head = triangle("skin", (0, 2), (2, 2), (1, 0))
        locks = [triangle("A", (0, 1), (2, -1), (0, -2)),
                 triangle("B", (1, 0), (3, 6), (3, 0))]
        rows = profiles([head], locks, [0, 1, 2, 3, 4])
        self.assertEqual([r["hair_minus_skin_y"] for r in rows], [-1, -2, 1, None, None])
        self.assertEqual([r["hair"]["object"] for r in rows[:3]], ["A", "A", "B"])
        self.assertIsNone(rows[3]["skin"])
        self.assertIsNone(rows[4]["hair"])
        self.assertEqual(rows, profiles([head], reversed(locks), iter(range(5))))

    def test_vertical_edges_and_invalid_coordinates(self):
        mesh = triangle("edge", (1, -2), (1, 5), (1, 3))
        self.assertEqual(envelope([mesh], [1])[1]["y"], 5)
        for xs in [[], [float("nan")], [float("inf")]]:
            with self.assertRaises(ValueError):
                envelope([mesh], xs)
        with self.assertRaises(ValueError):
            envelope([triangle("bad", (0, 0), (0, float("inf")), (1, 1))], [0])

    def _fake_bpy(self, objs, root_col):
        fake_bpy = types.SimpleNamespace(
            app=types.SimpleNamespace(version_string="4.5.10 LTS"),
            data=types.SimpleNamespace(filepath="/tmp/flat.blend"),
            context=types.SimpleNamespace(
                scene=types.SimpleNamespace(
                    name="Scene",
                    frame_current_final=1.0,
                    collection=root_col,
                    unit_settings=types.SimpleNamespace(system="METRIC", scale_length=1.0),
                ),
                view_layer=types.SimpleNamespace(
                    name="ViewLayer",
                    objects={o.name: o for o in objs},
                ),
                evaluated_depsgraph_get=lambda: object(),
            ),
        )
        return fake_bpy

    def test_flat_scene_hair_object_and_root_collection_guidance(self):
        skin = _FakeObj("InnerCap")
        hair = _FakeObj("Hair_UpperHood")
        root = _FakeCollection("Scene Collection", [skin, hair])
        fake_bpy = self._fake_bpy([skin, hair], root)

        def fake_project(obj, _graph):
            if obj.name == "InnerCap":
                return triangle("InnerCap", (-1, 1), (1, 1), (0, 0))
            return triangle("Hair_UpperHood", (-1, 2), (1, 2), (0, 0))

        with mock.patch.dict(sys.modules, {"bpy": fake_bpy}), mock.patch.object(rear_profile, "project", side_effect=fake_project):
            # Targeting root collection containing skin must raise clear guidance toward --hair-object
            with self.assertRaises(ValueError) as ctx:
                rear_profile.inspect("InnerCap", ["Scene Collection"], [0.0])
            self.assertIn("--hair-object", str(ctx.exception))

            # Explicit --hair-object succeeds in flat Scene Collection without modifying collections
            res = rear_profile.inspect("InnerCap", [], [0.0], hair_objects=["Hair_UpperHood"])
            self.assertEqual(res["hair_objects"], ["Hair_UpperHood"])
            self.assertEqual(res["hair_meshes"], 1)
            self.assertEqual(res["rows"][0]["hair_minus_skin_y"], 1.0)

            # Root collection without skin is also matched cleanly
            root_hair_only = _FakeCollection("Scene Collection", [hair])
            fake_bpy.context.scene.collection = root_hair_only
            res2 = rear_profile.inspect("InnerCap", ["Scene Collection"], [0.0])
            self.assertEqual(res2["hair_meshes"], 1)
