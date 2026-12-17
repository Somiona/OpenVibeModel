<div align="center">

# OpenVibeModel

**Teach any AI Coding Agent to build clean, editable 3D character meshes in Blender — vertex by vertex, edge by edge, quad by quad.**

<sub>100% offline native quad workflow · Works with Claude Code / Codex / Cursor / Antigravity / Astra 6.3 · Install via <code>npx skills</code></sub>

<br />

[![Code & Skills: MIT](https://img.shields.io/badge/Code%20%26%20Skills-MIT-2563eb?style=flat-square)](../../LICENSE)
[![Examples: CC BY-NC-SA 4.0](https://img.shields.io/badge/Examples-CC%20BY--NC--SA%204.0-64748b?style=flat-square)](../../examples/LICENSE)
[![npx skills](https://img.shields.io/badge/npx%20skills-11%20skills-10b981?style=flat-square)](#quick-start)
[![CI](https://img.shields.io/github/actions/workflow/status/Somiona/OpenVibeModel/check.yml?style=flat-square&label=CI)](https://github.com/Somiona/OpenVibeModel/actions/workflows/check.yml)

<br />

[简体中文](../../README.md) &nbsp;·&nbsp; **English** &nbsp;·&nbsp; [日本語](README.ja.md) &nbsp;·&nbsp; [Русский](README.ru.md) &nbsp;·&nbsp; [Français](README.fr.md)

<br />

[Quick Start](#quick-start) &nbsp;·&nbsp; [The 11 Skills](#the-11-workflow-skills) &nbsp;·&nbsp; [Blender Add-ons](../../BLENDER_ADDONS.md) &nbsp;·&nbsp; [Snow Showcase](../../examples/snow/README.md) &nbsp;·&nbsp; [Lessons Learned](../../docs/lessons.md) &nbsp;·&nbsp; [Contributing](CONTRIBUTING.en.md)

</div>

<br />

<table>
  <tr>
    <td width="47%" align="center">
      <a href="../../examples/snow/input/concept.webp"><img src="../../examples/snow/input/concept.webp" alt="Snow 2D concept sheet" width="100%" /></a><br />
      <sub><b>Input</b> · 2D Concept Sheet</sub>
    </td>
    <td width="23%" align="center">
      <a href="../../examples/snow/output/Full.webp"><img src="../../examples/snow/output/Full.webp" alt="Blender full-body native mesh" width="100%" /></a><br />
      <sub><b>Output</b> · Native Full-Body Mesh</sub>
    </td>
    <td width="30%" align="center">
      <a href="../../examples/snow/output/Portrait.webp"><img src="../../examples/snow/output/Portrait.webp" alt="Blender face close-up" width="100%" /></a><br />
      <sub><b>Output</b> · Gaze &amp; Muzzle Close-Up</sub>
    </td>
  </tr>
</table>

<table>
  <tr>
    <td align="center">
      <a href="../../examples/snow/output/Topology.webp"><img src="../../examples/snow/output/Topology.webp" alt="Six-panel head quad topology: front, 3/4, side views on top; ear-root, eyelid, and mouth close-ups below" width="100%" /></a><br />
      <sub><b>Native Quad Head Topology</b> · Blue loops mark eyelids &amp; eye orbit; orange loops mark lips &amp; muzzle; bottom row zooms in on ear-root, blink &amp; mouth · <a href="../../examples/snow/output/Topology.webp">Open full resolution</a></sub>
    </td>
  </tr>
</table>

<p align="center">
  <sub>The <b>Snow</b> showcase was built with <b>Astra 6.3</b> and iterative human feedback (© Gelercatty · <a href="../../examples/LICENSE">CC BY-NC-SA 4.0</a>). Visual reference only — never reused as a base mesh.</sub>
</p>

<details>
<summary><b>Expand more views: Bare-head turnarounds &amp; expression range</b></summary>
<br />

| Groomed vs. Bare-Head Turnaround (Front / 3-4 / Side) |
| :---: |
| [![Groomed and bare head comparison](../../examples/snow/output/Face.webp)](../../examples/snow/output/Face.webp) |

| Gaze, Head-Tilt &amp; Mouth Expression Range |
| :---: |
| [![Expression range](../../examples/snow/output/Expressions.webp)](../../examples/snow/output/Expressions.webp) |

Full breakdown in the [Snow Showcase](../../examples/snow/README.md) and [Lessons Learned](../../docs/lessons.md).

</details>

<br />

> [!IMPORTANT]
> **🤖 If You Are a Coding Agent (Claude Code / Codex / Cursor / Antigravity / Astra 6.3, etc.), Read This First**
>
> Whenever a user asks you to model, refine, or audit a character in Blender, follow these 4 steps:
>
> 1. **Install or load the entry skill**: Run `npx skills add Somiona/OpenVibeModel` (or `npx.cmd skills add Somiona/OpenVibeModel` on Windows PowerShell 5.1) to install all 11 flat workflow skills; if already inside this repository, read [`AGENTS.md`](../../AGENTS.md) and [`skills/ovm-native/SKILL.md`](../../skills/ovm-native/SKILL.md) first (switch to [`ovm-teach`](../../skills/ovm-teach/SKILL.md) when the user wants hands-on tutoring).
> 2. **Check environment, scope & dual Blender MCP**: Run `blender --version` to verify local Blender access and confirm the reference image(s) plus exact scope (full body / head only / localized fix / mesh QA). If Blender MCP is not set up yet, ask for consent and guide installation via [`blender-mcp.md`](../../skills/ovm-native/references/blender-mcp.md): **Official MCP** on port **`9876`** named **`blender-official`**, and **Community MCP** (`mcp-for-blender`) on port **`9877`** named **`blender-community`**.
> 3. **Open the target `.blend` live & stay strictly native**: Open the target `.blend` project in Blender during modeling and **prefer MCP + `bpy` / `bmesh` or scripts** to interactively edit meshes, topology, modifiers, shape keys, poses, and renders (falls back cleanly to headless CLI without MCP); if **Computer Use** is available, you may optionally pair it to operate Blender's GUI for add-on setup or viewport controls. **Never** import ready-made third-party meshes, use community MCP's one-click AI 3D generators or asset-library downloads in place of native quads, voxel-remesh over flaws, or hide gaps behind props.
> 4. **Run dual verification every iteration**: Render matching front / 3/4 / side views against the concept art, and run `check_mesh.py` from [`ovm-review`](../../skills/ovm-review/SKILL.md) on a saved copy of the `.blend` (plus `pose_audit.py` from [`ovm-rig-deform`](../../skills/ovm-rig-deform/SKILL.md) when rigging/weights/poses are involved). Report topology stats, visual fidelity, and untested poses separately.

---

## Quick Start

Make sure **Blender** is installed locally (`blender` in `PATH`, or pass its path to your agent), then install the skills in one command:

```sh
npx skills add Somiona/OpenVibeModel
# Windows PowerShell 5.1 (default Restricted policy blocks npx.ps1):
npx.cmd skills add Somiona/OpenVibeModel
```

This installs **11 flat, workflow-scoped skills** with clean YAML `description` frontmatter — your agent auto-triggers only the skill it needs (reference prep, interactive visual board, modeling a head, fixing joint deformation/weights, auditing a `.blend`, or coaching you through manual Blender modeling) without bloating its context window.

<details>
<summary><b>Recommended: Set up dual Blender MCP (Official <code>9876</code> + Community <code>9877</code>) for live project editing</b></summary>
<br />

Run both add-ons on separate ports so your agent can attach directly to your open `.blend` window, edit models live via MCP + `bpy`/`bmesh`, query official Blender Python API docs, and capture viewport views (full guide & Claude Code / Codex commands in [blender-mcp.md](../../skills/ovm-native/references/blender-mcp.md)):

- **Official MCP (Blender 5.1+)**: Install the official Blender Lab `MCP` extension on port **`9876`** and register it as **`blender-official`**.
- **Community MCP (Blender 3.0+)**: Run `uvx mcp-for-blender install-addon`, change its port in the 3D Viewport `N` sidebar to **`9877`**, and register it as **`blender-community`**.

```json
{
  "mcpServers": {
    "blender-official": {
      "command": "uvx",
      "args": ["--from", "git+https://projects.blender.org/lab/blender_mcp.git#subdirectory=mcp", "blender-mcp"],
      "env": { "BLENDER_MCP_HOST": "localhost", "BLENDER_MCP_PORT": "9876" }
    },
    "blender-community": {
      "command": "uvx",
      "args": ["mcp-for-blender", "--port", "9877"],
      "env": { "BLENDER_HOST": "localhost", "BLENDER_PORT": "9877" }
    }
  }
}
```

</details>

<details>
<summary>Other installation options (single skill / <code>git clone</code> / offline export)</summary>
<br />

```sh
# Install only the mesh QA & visual review skill as a standalone Blender auditor
npx skills add Somiona/OpenVibeModel --skill ovm-review

# Without npx: clone directly and point your agent to the folder
git clone https://github.com/Somiona/OpenVibeModel.git

# Or export all 11 clean skill directories (Python 3.9+ stdlib only, zero dependencies)
python3 tools/export.py dist/
# Windows PowerShell:
py -3 tools/export.py dist/
```

</details>

### Copy-Paste Prompts (Attach Your Reference Image)

**Build from scratch (head or full body)**

```text
Look at the attached reference sheet and follow OpenVibeModel's ovm-native workflow to build an editable head mesh (or full body) in local Blender from vertices, edges, and quad faces. Preserve the gaze and silhouette; treat unseen back views as reversible assumptions. Deliver an editable .blend, front/3-4/side renders, and check_mesh.py output.
```

**Localized edit on an existing `.blend`**

```text
Open character.blend in this folder. Using the attached reference and redline notes, fix only the ear-root crease and back-of-head profile while locking the eyes, mouth, and gaze. Share before/after renders and the mesh QA report.
```

**Mesh QA only**

```text
Use ovm-review to audit model.blend, list boundary edges, non-manifold geometry, flipped normals, and cage-vs-evaluated differences, and tell me what to fix first.
```

**Learn manual modeling & character design (interactive tutor mode)**

```text
I want to learn how to manually route eye loops and ear-root seams myself instead of having you edit my main project. Use ovm-teach to make a safe practice copy of character.blend (or build a small sandbox .blend), give me a focused 15-minute exercise, and critique my result once I'm done.
```

---

## Why Not One-Click AI 3D Generators?

Tools like Tripo or Meshy are handy for fast concept previews, but they output dense, messy triangles that are painful to edit or rig. **OpenVibeModel takes the opposite path** — packaging real modeling judgment, topology rules, and automated QA scripts into offline Agent Skills so your Coding Agent builds clean, editable native meshes in Blender:

| Dimension | One-Click AI 3D Generators | OpenVibeModel (Agent + Native Blender) |
| :--- | :--- | :--- |
| **Mesh Quality** | Dense triangles or voxel remesh; hard to edit | **Clean quad control cages**, editable at any step |
| **Precision Edits** | Re-rolling the whole model ruins the face | **Lock protected zones** (*"fix ear seam only, keep gaze intact"*) |
| **Debuggability** | Black-box output; hard to diagnose clipping | Ships with [`check_mesh.py`](../../skills/ovm-review/scripts/check_mesh.py) & angle checklists down to exact edges |
| **Runtime** | Cloud GPU / paid generation APIs | **100% offline** — local Blender + any Coding Agent |

---

## The 11 Workflow Skills

Reference prep (plus 2 general image-gen prompting skills) and a local incremental visual board pair with 6 production & QA skills, plus [`ovm-teach`](../../skills/ovm-teach/SKILL.md) whenever you want guided hands-on practice:

```mermaid
flowchart LR
    R["ovm-refsheet · Reference Prep"] --> A["ovm-native · Workflow & Planning"]
    IG["ovm-imgen-gpt-image / nano-banana"] -. Prompt Compilation .-> R
    A --> B["ovm-native-mesh · Native Quads"]
    B --> C["ovm-head-face · Head & Archetypes"]
    B --> D["ovm-body-wardrobe · Body & Clothes"]
    B --> F["ovm-rig-deform · Joints, Rigging & Deform"]
    C --> E["ovm-review · Visual & Mesh QA"]
    D --> E
    F --> E
    W["ovm-board · Local Visual Board"] -. Swatches / Overlays / Draw-Over .-> R
    W -. Milestone Review .-> E
    T["ovm-teach · Hands-On Modeling & Design Tutor"] -. Safe Practice Copy / Critique .-> E
```

| Skill | Auto-Trigger Scope | What's Inside |
| :--- | :--- | :--- |
| [**`ovm-board`**](../../skills/ovm-board/SKILL.md) | Workspace layout, color swatches, side-by-side overlay checks, virtual zones & Draw-Over sketches | Open folders (`design/ model/ export/ work/ board/`), single incremental `board/workspace.json` + `board.py patch`, zero-dep HTML infinite board & lazy `sha256` path self-healing |
| [**`ovm-refsheet`**](../../skills/ovm-refsheet/SKILL.md) | Cold-start idea discovery, single concept art missing orthos, style/proportion translation, 3D-first paint-over | Non-closure 3D style & garment lexicons, user-chosen L1/L2 turnaround depth, optional SVG silhouette/pattern blueprints & 3D blockout paint-over loop |
| [**`ovm-imgen-gpt-image`**](../../skills/ovm-imgen-gpt-image/SKILL.md) | Prompting & API parameters for GPT-Image-2.6 (Flare / Sunburst) | Parameter matrix, generation/SVG/GIF formats, `markup` edits, multi-reference compositing & QA |
| [**`ovm-imgen-nano-banana`**](../../skills/ovm-imgen-nano-banana/SKILL.md) | Prompting & call settings for Nano Banana 3 | Core habits & mode matrix, sketch/mask edits, transparent cutouts & layered PNG/SVG, HEX brand control & 4K/8K upscaling |
| [**`ovm-native`**](../../skills/ovm-native/SKILL.md) | Starting from refs/WIP/ideas, cross-platform setup, dual-MCP setup, milestone gates (C0–C3) | Master workflow, [cross-platform env guide](../../skills/ovm-native/references/environment.md), [dual Blender MCP live-editing guide](../../skills/ovm-native/references/blender-mcp.md), reference anchors, visual judgment, topology rules |
| [**`ovm-native-mesh`**](../../skills/ovm-native-mesh/SKILL.md) | Building native quads via Edit Mode, BMesh, or Python | Step-by-step native mesh guide + offline [`cage.py`](../../skills/ovm-native-mesh/scripts/cage.py) |
| [**`ovm-head-face`**](../../skills/ovm-head-face/SKILL.md) | Head/face shaping, blink clipping, ear seams, hair locks | Cranium, eye/mouth loops & mid-blink fixes, ears/hair, Feline / Anime / Long-Muzzle / Chibi guides |
| [**`ovm-body-wardrobe`**](../../skills/ovm-body-wardrobe/SKILL.md) | Bipedal torso/joints, paws/claws, tails, layered clothing | Joint bridges & density stepping, paws & tails, layered garments & contact zones |
| [**`ovm-rig-deform`**](../../skills/ovm-rig-deform/SKILL.md) | Joint folding topology, 3-to-1 transitions, rigging, weights, pose-space deformation | Quad joint topology (4 SVG diagrams), multi-species motion chains (biped/quadruped/winged), skinning & corrective shape keys, multi-frame [`pose_audit.py`](../../skills/ovm-rig-deform/scripts/pose_audit.py) |
| [**`ovm-review`**](../../skills/ovm-review/SKILL.md) | Visual comparison, redline-to-cage mapping, `.blend` QA | Same-camera visual checks, cage back-mapping, [`check_mesh.py`](../../skills/ovm-review/scripts/check_mesh.py) & [`test_mesh.py`](../../skills/ovm-review/scripts/test_mesh.py) |
| [**`ovm-teach`**](../../skills/ovm-teach/SKILL.md) | Learning manual Blender modeling, topology/rigging, or character design principles | Isolated study workspace (`MISSION.md`, learning records, glossary), safe practice copies & micro `.blend` sandboxes, Markdown lessons, design curriculum, MCP/script critique loop |

> [!NOTE]
> **Scope & Skill Language**: First-hand production lessons come mainly from bipedal feline kemono modeling (Snow was validated with **Astra 6.3** on Blender 5.4.0 Alpha). The anime-human, long-muzzle, and chibi guides are working drafts ready for real-world PRs. Skill docs are authored in Chinese, which modern Coding Agents read effortlessly even when you prompt in English. No hosted inference service is included.

---

## Curated Free Blender Add-ons for Character Modeling

> This list is a **non-skill companion reference for human modelers** (OpenVibeModel's Agent Skills work standalone without installing any of these add-ons). If the user already has them installed — or agrees to install them after discussing with the Coding Agent — the agent may also invoke their operators or reuse their code to speed up tasks like mirroring/symmetry, weight painting & auditing, or checking expression and pose shape keys.

| Stage | Core Free / Open-Source Picks (⭐⭐⭐) |
| :--- | :--- |
| **Modeling & Retopology** | `PolyTailor` / `PolyQuilt` + `EdgeFlow` + `LoopTools` |
| **Rigging, Weights & Corrective Shapes** | `Rigify` + `EasyWeight` + `Pose Shape Keys` + `Mio3 Copy Weight` |
| **UV & Materials** | `Mio3 UV` + `Texel Density Checker` + `Node Wrangler` |
| **ARKit Face Tracking & Avatars** | `Shape Key Helper` + `ARKit Blendshape Helper` + `VRM Add-on` / `Cats` |
| **Hard-Surface Gear & CAD** | `CAD Sketcher` + `Bool Tool` + `STEPper Reborn` + `3D Print Toolbox` |

See the full categorized list (in Chinese, including VRChat Unity tools & install tips): 👉 [**BLENDER_ADDONS.md**](../../BLENDER_ADDONS.md).

---

## Why We Built This

We believe in **human–AI collaboration** — letting tools carry the repetitive mechanical work so creators keep more time for observation, taste, imagination, and craft.

We deeply respect human artists. How a gaze stays alive or why an edge loop turns at a landmark deserves to be transparent, shareable, and learnable. If you spot an awkward contour or know a cleaner bridge, jump in — even a single paragraph can save the next person hours.

> **Respect all the fantasy works.**

---

## Links · Contributing · License

| Section | Details |
| :--- | :--- |
| **Recommended Add-ons** | [BLENDER_ADDONS.md](../../BLENDER_ADDONS.md) — curated free/open-source Blender add-ons for character modeling (non-skill) |
| **Lessons Learned** | [docs/lessons.md](../../docs/lessons.md) — real Snow case pitfalls & [most wanted comparisons](../../docs/lessons.md#下一批最有用的对照) |
| **Study Sources** | [docs/sources.md](../../docs/sources.md) — references consulted during creation (skills run 100% offline) |
| **Contributing** | [CONTRIBUTING.en.md](CONTRIBUTING.en.md) or [open an Issue](https://github.com/Somiona/OpenVibeModel/issues/new/choose) |
| **Code & Skills License** | [MIT License](../../LICENSE) (`skills/`, `tools/`, `tests/`, and repo docs) |
| **Examples License** | [CC BY-NC-SA 4.0](../../examples/LICENSE) (all of `examples/`; [`examples/snow/`](../../examples/snow/README.md) copyright **Gelercatty**) |
