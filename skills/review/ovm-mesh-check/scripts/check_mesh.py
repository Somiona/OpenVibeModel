"""Read-only Blender mesh survey. See the parent SKILL.md for scope and CLI."""

import argparse
from collections import Counter
import json
import math
from pathlib import Path
import sys

import bmesh
import bpy


def face_islands(bm):
    """Count face components by shared edges. Loose points/edges do not join patches."""
    for item in (bm.faces, bm.edges):
        for element in item:
            element.tag = False
    count = 0
    for seed in bm.faces:
        if seed.tag:
            continue
        count += 1
        seed.tag = True
        stack = [seed]
        while stack:
            for edge in stack.pop().edges:
                if edge.tag:
                    continue
                edge.tag = True
                for other in edge.link_faces:
                    if not other.tag:
                        other.tag = True
                        stack.append(other)
    return count


def survey(mesh, epsilon=None):
    """Use an isolated BMesh so tags and normals never touch the source."""
    bm = bmesh.new()
    try:
        bm.from_mesh(mesh)
        bm.normal_update()
        return measure(bm, epsilon)
    finally:
        bm.free()


def measure(bm, epsilon):
    counts, samples = Counter(), {}

    def mark(label, item):
        counts[label] += 1
        if counts[label] <= 6:
            samples.setdefault(label, []).append(item.index)

    low = [math.inf] * 3
    high = [-math.inf] * 3
    for v in bm.verts:
        for axis, x in enumerate(v.co):
            if not math.isfinite(x):
                raise ValueError(f"Non-finite coordinate at vertex {v.index}")
            low[axis] = min(low[axis], x)
            high[axis] = max(high[axis], x)
        if not v.link_edges:
            mark("isolated_vertices", v)
        elif v.link_faces and not v.is_manifold:
            mark("nonmanifold_surface_vertices", v)

    if epsilon is None:
        epsilon = math.dist(low, high) * 1e-7 if bm.verts else 0.0
    for edge in bm.edges:
        n = len(edge.link_faces)
        if n == 0:
            mark("wire_edges", edge)
        elif n == 1:
            mark("boundary_edges", edge)
        elif n > 2:
            mark("multi_face_edges", edge)
        elif not edge.is_contiguous:
            mark("inconsistent_winding_edges", edge)
        if edge.calc_length() <= epsilon:
            mark("short_edges", edge)

    shape = Counter()
    seen = set()
    for face in bm.faces:
        size = len(face.verts)
        shape["tri" if size == 3 else "quad" if size == 4 else "ngon"] += 1
        key = tuple(sorted(v.index for v in face.verts))
        if key in seen:
            mark("reused_vertex_set_faces", face)
        seen.add(key)
        if face.calc_area() <= epsilon**2:
            mark("tiny_faces", face)
        if size == 4:
            # Test corners against the average normal, including the other diagonal.
            for loop in face.loops:
                a = loop.link_loop_next.vert.co - loop.vert.co
                b = loop.link_loop_prev.vert.co - loop.vert.co
                if a.cross(b).dot(face.normal) <= 0:
                    mark("nonconvex_or_flat_quads", face)
                    break

    return {
        "vertices": len(bm.verts), "edges": len(bm.edges), "faces": len(bm.faces),
        "tri": shape["tri"], "quad": shape["quad"], "ngon": shape["ngon"],
        "face_islands": face_islands(bm), "epsilon": epsilon,
        "counts": dict(counts), "sample_indices": samples,
    }


def inspect_object(obj, graph, epsilon):
    if obj.data.is_editmode:
        raise RuntimeError(f"{obj.name}: save a copy in Object Mode before inspecting")
    row = {
        "object": obj.name,
        "cage": survey(obj.data, epsilon),
        "viewport_modifiers": [m.type for m in obj.modifiers if m.show_viewport],
        "evaluated": None,
    }
    if not obj.visible_get():
        row["skipped"] = "hidden in current view layer"
        return row
    evaluated = obj.evaluated_get(graph)
    if not evaluated.is_evaluated:
        row["skipped"] = "missing from dependency graph"
        return row
    try:
        mesh = evaluated.to_mesh()
        if mesh is None:
            row["skipped"] = "no evaluated mesh"
        else:
            row["evaluated"] = survey(mesh, epsilon)
    finally:
        evaluated.to_mesh_clear()
    return row


def describe(result):
    parts = result["vertices"], result["edges"], result["faces"]
    counts = " ".join(f"{k}={v}" for k, v in result["counts"].items())
    return (f"V/E/F={parts[0]}/{parts[1]}/{parts[2]} "
            f"tri/quad/ngon={result['tri']}/{result['quad']}/{result['ngon']} "
            f"islands={result['face_islands']} {counts}").rstrip()


def main(argv):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--object", action="append", help="Exact mesh name. Repeatable.")
    parser.add_argument("--out", type=Path, help="New JSON report path. Never overwrites.")
    parser.add_argument("--epsilon", type=float, help="Distance in local Blender units.")
    args = parser.parse_args(argv)
    if not bpy.data.filepath:
        raise RuntimeError("Open a saved .blend file before running this script")
    if args.epsilon is not None and (not math.isfinite(args.epsilon) or args.epsilon < 0):
        raise ValueError("epsilon must be finite and non-negative")
    ctx = bpy.context
    meshes = {o.name: o for o in ctx.view_layer.objects if o.type == "MESH"}
    names = sorted(set(args.object) if args.object else meshes)
    if not names or set(names) - meshes.keys():
        raise ValueError(f"No matching mesh in current view layer: {set(names) - meshes.keys()}")
    report = {
        "blender": bpy.app.version_string, "file": Path(bpy.data.filepath).name,
        "scene": ctx.scene.name, "view_layer": ctx.view_layer.name,
        "frame": ctx.scene.frame_current_final, "objects": [],
    }
    graph = ctx.evaluated_depsgraph_get()
    for name in names:
        row = inspect_object(meshes[name], graph, args.epsilon)
        report["objects"].append(row)
        print(f"[{name}] cage       {describe(row['cage'])}")
        value = describe(row["evaluated"]) if row["evaluated"] else "SKIP " + row["skipped"]
        print(f"[{name}] evaluated  {value}")
    if args.out:
        with args.out.open("x", encoding="utf-8") as stream:
            json.dump(report, stream, ensure_ascii=False, indent=2, allow_nan=False)
            stream.write("\n")


if __name__ == "__main__":
    main(sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else [])
