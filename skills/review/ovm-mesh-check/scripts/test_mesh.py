"""Synthetic checks. Run only in an unsaved factory-startup background process."""

from pathlib import Path
import runpy

import bpy


def main():
    if not bpy.app.background or bpy.data.filepath:
        raise RuntimeError("Use blender -b --factory-startup without a file")
    audit = runpy.run_path(str(Path(__file__).with_name("check_mesh.py")))

    def fixture(points, faces=(), edges=()):
        mesh = bpy.data.meshes.new("Fixture")
        mesh.from_pydata(points, edges, faces)
        try:
            return audit["survey"](mesh)
        finally:
            bpy.data.meshes.remove(mesh)

    points = [(0, 0, 0), (1, 0, 0), (0, 1, 0), (-1, 0, 0), (0, -1, 0)]
    first = (0, 1, 2)
    island = fixture(points, [first, (0, 3, 4)])
    assert island["face_islands"] == 2
    assert island["sample_indices"]["nonmanifold_surface_vertices"] == [0]
    flipped = fixture(points, [first, (0, 3, 2)])
    assert flipped["counts"]["inconsistent_winding_edges"] == 1
    assert flipped["sample_indices"]["isolated_vertices"] == [4]
    triple = fixture(points, [first, (0, 2, 3), (0, 2, 4)])
    assert triple["counts"]["multi_face_edges"] == 1
    assert triple["sample_indices"]["tiny_faces"] == [2]
    assert fixture([points[0]] * 2, edges=[(0, 1)])["counts"] == {
        "wire_edges": 1, "short_edges": 1,
    }
    folded = fixture([(0, 0, 0), (2, 0, 0), (0.2, 0.2, 0), (0, 1, 0)], [(0, 1, 2, 3)])
    assert folded["counts"]["nonconvex_or_flat_quads"] == 1
    assert fixture([], [])["face_islands"] == 0

    bpy.ops.mesh.primitive_plane_add()
    obj = bpy.context.object
    obj.modifiers.new("Wall", "SOLIDIFY")
    graph = bpy.context.evaluated_depsgraph_get()
    row = audit["inspect_object"](obj, graph, None)
    assert row["cage"]["counts"] == {"boundary_edges": 4}
    assert row["evaluated"]["quad"] == 6 and not row["evaluated"]["counts"]
    assert len(obj.data.polygons) == 1
    obj.hide_set(True)
    hidden = audit["inspect_object"](obj, bpy.context.evaluated_depsgraph_get(), None)
    assert hidden["evaluated"] is None and "skipped" in hidden
    print("ovm-mesh-check OK")


if __name__ == "__main__":
    main()
