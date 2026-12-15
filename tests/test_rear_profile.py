from pathlib import Path
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "skills/ovm-review/scripts"))
from rear_profile import envelope, profiles


def triangle(name, *points):
    return name, points, [(0, 1, 2)]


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
