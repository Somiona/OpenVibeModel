<div align="center">

# OpenVibeModel

**Co-create genuinely editable, visually compelling 3D models in Blender with AI Coding Agents through native, controllable workflows**

<sub>19 orthogonally split workflow skills · Single live foreground canvas · Dual-track aesthetic &amp; technical review · Works with Claude Code / Codex / Cursor / Antigravity / Astra 6.3 · One-line install via <code>npx skills</code></sub>

<br />

[![Code & Skills: MIT](https://img.shields.io/badge/Code%20%26%20Skills-MIT-2563eb?style=flat-square)](../../LICENSE)
[![Examples: CC BY-NC-SA 4.0](https://img.shields.io/badge/Examples-CC%20BY--NC--SA%204.0-64748b?style=flat-square)](../../examples/LICENSE)
[![npx skills](https://img.shields.io/badge/npx%20skills-19%20skills-10b981?style=flat-square)](#quick-start)
[![CI](https://img.shields.io/github/actions/workflow/status/Somiona/OpenVibeModel/check.yml?style=flat-square&label=CI)](https://github.com/Somiona/OpenVibeModel/actions/workflows/check.yml)

<br />

[简体中文](../../README.md) &nbsp;·&nbsp; **English** &nbsp;·&nbsp; [日本語](README.ja.md) &nbsp;·&nbsp; [Русский](README.ru.md) &nbsp;·&nbsp; [Français](README.fr.md)

<br />

[Quick Start](#quick-start) &nbsp;·&nbsp; [The 19 Skills](#the-19-workflow-skills) &nbsp;·&nbsp; [Blender Add-ons](../../BLENDER_ADDONS.md) &nbsp;·&nbsp; [Snow Showcase](../../examples/snow/README.md) &nbsp;·&nbsp; [Snow's Birthday Diary](#snows-birthday-diary) &nbsp;·&nbsp; [Lessons Learned](../lessons.md) &nbsp;·&nbsp; [Contributing](CONTRIBUTING.en.md)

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

Full breakdown in the [Snow Showcase](../../examples/snow/README.md) and [Lessons Learned](../lessons.md).

</details>

## Snow's Birthday Diary!

How did Snow step out of a 2D concept sheet? Here we log every daily tweak, dead-end experiment, and the reference renders that helped most along the way.

**[2026-12-19 · Snow, hold the guitar a little closer](../../proj/snow/2026-12-19/README.md)**

With the wrist low and the elbow up, the shoulder sank. A side view revealed another problem. The guitar sat nearly two centimetres away from the hoodie pocket.

[12-18 · Fitting the hoodie](../../proj/snow/2026-12-18/README.md) · [Building a guitar along one string](../../proj/snow/2026-12-18/README.md#顺着一根弦做一把琴) · [From standing to playing](../../docs/lessons.md#从站姿到演奏)

[Read all diary entries →](../../proj/snow/README.md)

<br />

> [!IMPORTANT]
> **🤖 If You Are a Coding Agent (Claude Code / Codex / Cursor / Antigravity / Astra 6.3, etc.), Read This First**
>
> Whenever a user asks you to model, restyle, refine, rig, lookdev, or audit a 3D asset in Blender, follow these 4 steps:
>
> 1. **Install skills or load the core orchestrator**: Run `npx skills add Somiona/OpenVibeModel` to install all 19 flat workflow skills; if already inside this repository, read [`AGENTS.md`](../../AGENTS.md) and [`skills/ovm-core/SKILL.md`](../../skills/ovm-core/SKILL.md) first (combine the remaining skills dynamically by intent; switch to [`ovm-teach`](../../skills/ovm-teach/SKILL.md) only when the user explicitly asks to learn manually).
> 2. **Run the pre-work Setup Chore before touching the model**: Inspect the user's existing project layout and record a minimal map without rearranging folders unasked. Run `blender --version` (**5.1+** recommended), follow [`environment-and-mcp.md`](../../skills/ovm-core/references/environment-and-mcp.md) to proactively ask and help configure dual MCP (**Official `9876` / `blender-official`** + **Community `9877` / `blender-community`**), and propose the full task-relevant suite of free/open-source add-ons from `ovm-core`'s addon table (preferring installed add-ons whenever they make editing simpler and cleaner than hand-coding raw `bpy`) — never silently fall back to headless scripts without asking. Inspect all reference images first, and launch [`ovm-board`](../../skills/ovm-board/SKILL.md) when helpful (print the local URL in chat without auto-opening a browser window).
> 3. **Co-create on the single live foreground canvas & stay strictly native**: 3D modeling is not Git worktree — treat the user's open foreground `.blend` as the single live workspace. Edit in place and undoably via MCP + `bpy`/`bmesh` paired with `ed.undo_push`; treat `is_dirty == True` as the user's latest base rather than an excuse to fork copies everywhere (reserve background Blender for read-only audits, heavy renders, or parallel multi-variant exploration that explicitly converges back). Mix sculpting/voxel blockout, native quads, and hard-surface/CAD freely by intent; **never** import ready-made third-party meshes, invoke one-click AI 3D generators, or hide gaps behind voxel remeshing or accessories.
> 4. **Close the loop with dual-track aesthetic & technical review**: Visual appeal and form must pass multi-angle renders via [`ovm-review-aesthetic`](../../skills/ovm-review-aesthetic/SKILL.md) (supporting context-free independent subagents in an iterative "review → revise → review" convergence loop; prefer native video for motion, otherwise adaptive contact-sheet grids), while topology and motion are verified via domain-scoped scripts in [`ovm-review-tech`](../../skills/ovm-review-tech/SKILL.md) ([`check_quad_mesh.py`](../../skills/ovm-review-tech/scripts/check_quad_mesh.py), [`pose_audit.py`](../../skills/ovm-review-tech/scripts/pose_audit.py), etc.). Never mistake "zero script errors" for "looks good to the human eye".

---

## Quick Start

Make sure **Blender** is installed locally (**5.1+** recommended, with `blender` in `PATH` or its path shared with your agent), then install all skills in one command:

```sh
npx skills add Somiona/OpenVibeModel
# Windows PowerShell 5.1 (default execution policy blocks npx.ps1):
npx.cmd skills add Somiona/OpenVibeModel
```

This installs **19 flat skills split orthogonally by responsibility**. Each skill distills core judgment (*Dao*) and crisp boundaries, letting your agent freely compose only what the current task needs via YAML `description` frontmatter — whether style scouting, turnaround completion, blockout sculpting, refining eyes/oral cavities/hair/wardrobe, hard-surface/CAD, NPR/Live3D lookdev, rigging & acting, 3D printing & sewing patterns, Live2D / Blockbench (YSM) companion assets, or independent aesthetic/technical dual-track review — without cramming the entire reference library into context.

<details>
<summary><b>Recommended: Set up dual Blender MCP (Official <code>9876</code> + Community <code>9877</code>) for single live foreground canvas co-creation</b></summary>
<br />

Enable both add-ons on separate ports so your agent can attach directly to your open foreground `.blend` window, edit models live and undoably via MCP + `bpy`/`bmesh`, query official Blender Python API docs, and capture multi-angle viewport views (full install steps, undo contract, and Claude Code / Codex config in [environment-and-mcp.md](../../skills/ovm-core/references/environment-and-mcp.md)):

- **Official MCP (Blender 5.1+)**: Install the official Blender Lab `MCP` extension, set its port to **`9876`**, and register it as **`blender-official`**.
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

> Or simply tell your agent: *"Follow OpenVibeModel's `environment-and-mcp.md` to set up `blender-official` (9876) and `blender-community` (9877) for me."*

</details>

<details>
<summary>Other installation options (single skill / <code>git clone</code> / offline export)</summary>
<br />

```sh
# Install only aesthetic & technical review skills (standalone dual-track Blender model auditor)
npx skills add Somiona/OpenVibeModel --skill ovm-review-aesthetic --skill ovm-review-tech

# Without npx: clone directly and point your agent to the folder
git clone https://github.com/Somiona/OpenVibeModel.git

# Or export all 19 clean skill directories (Python 3.9+ stdlib only, zero dependencies)
python3 tools/export.py dist/
# Windows PowerShell:
py -3 tools/export.py dist/
```

</details>

### Copy-Paste Prompts (Attach Your Reference Image or Existing Project)

**Build a character or head from scratch**

```text
Look at the attached reference image and follow OpenVibeModel's ovm-core workflow: verify my environment and dual Blender MCP first, then build an editable head model (or full-body model) live in foreground Blender. Establish the character's spirit and silhouette from the concept first, document unseen back views as reversible assumptions, and share comparison renders after completing both aesthetic and technical review.
```

**Cross-style remodel or visual research alignment**

```text
I want to adapt character.blend toward a crisp anime-game look — keeping the character's original spirit while giving them animal ears and a short muzzle — but I can't quite pin down the exact vibe yet. Use ovm-visual-research to curate a few benchmark grids so we align on direction first, then iterate directly in foreground Blender.
```

**Precision localized edit on an existing `.blend`**

```text
Attach to my open foreground character.blend. Using the attached reference and notes, fix only the ear-root seam and back-of-head profile while locking the eyes, mouth, and gaze. Leave a clean native undo step for each edit, and share same-camera before/after comparisons plus the QA report.
```

**Dual-track QA only (aesthetic + technical)**

```text
Run both an aesthetic review (ovm-review-aesthetic) and a technical audit (ovm-review-tech) on model.blend: first call out visual awkwardness across multi-angle clay and shaded views, then report boundary edges, non-manifold geometry, flipped normals, weights, and cage-vs-evaluated differences.
```

**Learn manual modeling or character design (interactive tutor mode)**

```text
I want to learn how to manually route eye loops and ear-root seams myself instead of having you edit my main project. Use ovm-teach to make a safe practice copy of character.blend, give me a focused 15-minute exercise, and critique my result once I'm done.
```

---

## Why Not One-Click AI 3D Generators?

Tools like Tripo or Meshy are handy for fast concept previews, but they output dense, hard-to-edit triangles that resist intuitive artistic tweaking. **OpenVibeModel takes the opposite path** — packaging visual aesthetic judgment, multiple modeling paradigms (sculpt/voxel blockout, native quads, hard-surface/CAD), character & physics craft, and domain-scoped QA scripts into offline Agent Skills so your Coding Agent co-creates genuinely editable native assets with you directly in foreground Blender:

| Dimension | One-Click AI 3D Generators | OpenVibeModel (Agent + Native Blender Co-Creation) |
| :--- | :--- | :--- |
| **Mesh Quality** | Dense triangles or voxel remesh; hard to edit later | **Mix sculpt blockout, clean quad cages, and precision hard-surface/CAD on demand**, editable at any step |
| **Collaboration** | Black-box generation; hard to intervene | **Single live foreground canvas**: connected live to Blender, every step natively undoable with `Ctrl/Cmd+Z` |
| **Aesthetics & Polish** | "Gacha" re-rolls; tweaking eyes ruins the whole face | **Independent aesthetic critique + locked protected zones** (*"fix only the ear-root or hair flow, keep the gaze intact"*) |
| **Diagnostics** | Opaque output; hard to trace clipping, pinches, or rig breaks | Ships with [`check_quad_mesh.py`](../../skills/ovm-review-tech/scripts/check_quad_mesh.py), [`pose_audit.py`](../../skills/ovm-review-tech/scripts/pose_audit.py), and multi-angle checklists |
| **Runtime** | Cloud GPUs or paid APIs | **Core 100% offline** — local Blender + any Coding Agent (web visual scouting only when needed) |

---

## The 19 Workflow Skills

The 19 flat skills are orthogonally organized along **Scouting & Workspace → Core Orchestrator & 3D Modeling Paradigms → Character Craft / LookDev / Rigging / Fabrication → Dual-Track Aesthetic & Technical Review → Companion Pipelines / Tutoring / Upstream Contribution**, dynamically composed by intent (`ovm-teach` is user-invoked):

```mermaid
flowchart LR
    subgraph Pre["Scouting · Ref Prep · Workspace"]
        VR["ovm-visual-research · Style Scouting"]
        RS["ovm-refsheet · Turnarounds & Blockout Hybrid"]
        IG["ovm-imgen · Image Prompting"]
        BD["ovm-board · Interactive Visual Board"]
    end

    C["ovm-core · Orchestrator · Env & MCP · Lexicon · Live Canvas"]

    subgraph Craft["Modeling Paradigms & 3D Craft"]
        SC["ovm-blockout-sculpt · Sculpt & Voxel Blockout"]
        PT["ovm-poly-topology · Native Quads & Retopo"]
        HS["ovm-hardsurface · Hard-Surface & CAD"]
        HF["ovm-head-face · Head, Face, Cavities & Hair"]
        BW["ovm-body-wardrobe · Body, Paws, Tail & Wardrobe"]
        LD["ovm-lookdev · Shading, NPR & Render"]
        RP["ovm-rig-perform · Rigging, Weights & Acting"]
        FB["ovm-fabricate · 3D Printing & Sewing Patterns"]
    end

    subgraph Loop["Dual Review · Companion · Tutor · Upstream"]
        RA["ovm-review-aesthetic · Aesthetic Review Loop"]
        RT["ovm-review-tech · Domain Tech Audits"]
        L2["ovm-live2d / ovm-blockbench · Companion Pipelines"]
        TC["ovm-teach · Hands-On Tutor"]
        CT["ovm-contribute · Sanitized Upstream Feedback"]
    end

    Pre --> C
    IG -. Prompt Compilation .-> RS
    C --> Craft
    Craft --> RA
    Craft --> RT
    RA -. Iterative Review-Revise Loop .-> Craft
    BD -. Full-Cycle Overlays & Notes .-> RA
    C -. Cross-Medium Pipelines .-> L2
    TC -. Safe-Copy Critique .-> RT
    RA -. Distilled Lessons .-> CT
```

### Core Orchestrator, Visual Research, Reference Prep & Visual Board

| Skill | Trigger & Role | Key References & Scripts |
| :--- | :--- | :--- |
| [**`ovm-core`**](../../skills/ovm-core/SKILL.md) | **Master entry**: Setup Chore, single live foreground canvas, cross-skill routing & token hygiene | [Env & dual MCP (verified undo rules)](../../skills/ovm-core/references/environment-and-mcp.md), [reference reading](../../skills/ovm-core/references/reference-reading.md), [open visual lexicon](../../skills/ovm-core/references/visual-lexicon.md), [intent-to-tooling](../../skills/ovm-core/references/intent-to-tooling.md), [`scene_probe.py`](../../skills/ovm-core/scripts/scene_probe.py) |
| [**`ovm-visual-research`**](../../skills/ovm-visual-research/SKILL.md) | Fuzzy goals, style benchmarking, ecosystem scouting & layered research dossiers | [Ecosystem scouting & semiotics](../../skills/ovm-visual-research/references/ecosystem-scouting-and-semiotics.md), [visual curation & L0/L1/L2 archiving](../../skills/ovm-visual-research/references/visual-curation-and-benchmarking.md) |
| [**`ovm-board`**](../../skills/ovm-board/SKILL.md) | Full-cycle local incremental visual board, asset library, proportion ruler, overlays, Draw-Over & card editor | Existing-folder-friendly `init --minimal`, single `workspace.json` + `board.py patch` hot reload, CoW `409` safe write-back, [board-schema.md](../../skills/ovm-board/references/board-schema.md), [`board.py`](../../skills/ovm-board/scripts/board.py) |
| [**`ovm-refsheet`**](../../skills/ovm-refsheet/SKILL.md) | Single-illustration ortho completion (front/side/back), proportion translation & 3D blockout Paint-Over | [Blockout hybrid path](../../skills/ovm-refsheet/references/blockout-hybrid.md), [style & proportion lexicon](../../skills/ovm-refsheet/references/style-and-proportion-lexicon.md), [turnaround prompts](../../skills/ovm-refsheet/references/turnaround-prompts.md) |
| [**`ovm-imgen`**](../../skills/ovm-imgen/SKILL.md) | General image-generation & editing prompt compiler (GPT-Image & Nano Banana) | [GPT-Image](../../skills/ovm-imgen/references/gpt-image.md), [Nano Banana](../../skills/ovm-imgen/references/nano-banana.md), [localized edits & consistency](../../skills/ovm-imgen/references/editing-and-consistency.md) |

### Modeling Paradigms & 3D Production Craft

| Skill | Trigger & Role | Key References & Scripts |
| :--- | :--- | :--- |
| [**`ovm-blockout-sculpt`**](../../skills/ovm-blockout-sculpt/SKILL.md) | Early volumetric form-finding, voxel/SDF massing, multi-res sculpting & retopo handoff | [Sculpt blockout workflow](../../skills/ovm-blockout-sculpt/references/sculpt-blockout-workflow.md), [voxel/SDF volumetric massing](../../skills/ovm-blockout-sculpt/references/voxel-sdf-and-volumetric-massing.md), [retopo handoff & cage bridge](../../skills/ovm-blockout-sculpt/references/retopo-handoff-and-cage-bridge.md) |
| [**`ovm-poly-topology`**](../../skills/ovm-poly-topology/SKILL.md) | Native vertex/edge/quad control cages, programmatic BMesh surfacing, loop arithmetic & clean retopology | [Native mesh & cage.py](../../skills/ovm-poly-topology/references/native-mesh-and-cage.md), [topology arithmetic & retopo](../../skills/ovm-poly-topology/references/topology-arithmetic-and-retopo.md), [`cage.py`](../../skills/ovm-poly-topology/scripts/cage.py) |
| [**`ovm-hardsurface`**](../../skills/ovm-hardsurface/SKILL.md) | Mecha & form-fitting armor, weapons/props, stylized ornate relief & parametric CAD bridge | [Carapace & booleans](../../skills/ovm-hardsurface/references/carapace-and-booleans.md), [stylized & ornate relief](../../skills/ovm-hardsurface/references/stylized-and-ornate-relief.md), [build123d CAD bridge](../../skills/ovm-hardsurface/references/cad-build123d-bridge.md), [`hardsurface_ops.py`](../../skills/ovm-hardsurface/scripts/hardsurface_ops.py) |
| [**`ovm-head-face`**](../../skills/ovm-head-face/SKILL.md) | Full head spectrum: cranium, comparative anatomy & artistic remix, eyes/mouth, oral/nasal cavities, ear roots & hair craft | 15 focused guides: [head-neck anatomy & remix](../../skills/ovm-head-face/references/head-neck-anatomy.md) / [realistic anatomy atlas](../../skills/ovm-head-face/references/realistic-head-neck-anatomy.md), [eye craft](../../skills/ovm-head-face/references/eye-craft.md), [oral & nasal cavities](../../skills/ovm-head-face/references/oral-and-nasal-cavities.md), [short muzzle](../../skills/ovm-head-face/references/muzzle-short.md) / [long muzzle](../../skills/ovm-head-face/references/muzzle-long.md) / [non-human facial structures](../../skills/ovm-head-face/references/nonhuman-facial-structures.md) / [anime & realistic human](../../skills/ovm-head-face/references/anime-and-realistic-human.md) / [chibi, toy & mascot](../../skills/ovm-head-face/references/chibi-toy-and-mascot.md), [hair craft](../../skills/ovm-head-face/references/hair-craft.md) / [7 hair pipelines](../../skills/ovm-head-face/references/hair-pipelines.md), [rear & crown profile](../../skills/ovm-head-face/references/rear-profile.md) |
| [**`ovm-body-wardrobe`**](../../skills/ovm-body-wardrobe/SKILL.md) | Torso/limb anatomy & remix, joint bridges, hands/feet/paws/pads/tails & layered clothing | [Body/limb anatomy & remix](../../skills/ovm-body-wardrobe/references/body-limb-anatomy-and-remix.md), [bipedal body & joints](../../skills/ovm-body-wardrobe/references/body-and-joints.md), [bridges & seams](../../skills/ovm-body-wardrobe/references/bridges-and-seams.md), [hands, feet, paws & tail](../../skills/ovm-body-wardrobe/references/hands-feet-paws-tail.md), [wardrobe & folds](../../skills/ovm-body-wardrobe/references/wardrobe-and-folds.md), [contacts & accessories](../../skills/ovm-body-wardrobe/references/contacts-and-accessories.md) |
| [**`ovm-lookdev`**](../../skills/ovm-lookdev/SKILL.md) | UVs/textures, NPR×PBR hybrid shading, cel/Live3D 2D feel & Blender 5 rendering | [NPR×PBR hybrid](../../skills/ovm-lookdev/references/lookdev-npr-pbr-hybrid.md), [NPR/Live3D & 2D feel](../../skills/ovm-lookdev/references/npr-live3d-and-2d-feel.md), [fur, skin & color extremes](../../skills/ovm-lookdev/references/fur-skin-and-color-extremes.md), [UVs & Blender 5 render](../../skills/ovm-lookdev/references/uv-textures-and-blender5-render.md) |
| [**`ovm-rig-perform`**](../../skills/ovm-rig-perform/SKILL.md) | Joint folding topology, skeletons, weights, PSD corrective shapes, rigid mechanical constraints & dual-track expressions | [Joint topology (4 SVGs)](../../skills/ovm-rig-perform/references/joint-topology.md), [deformation & PSD](../../skills/ovm-rig-perform/references/deformation-and-psd.md), [helper bones & creatures](../../skills/ovm-rig-perform/references/helper-bones-and-creatures.md), [acyclic mechanical rigs](../../skills/ovm-rig-perform/references/mechanical-rigid-rigs.md), [expressions & acting](../../skills/ovm-rig-perform/references/expressions-and-acting.md), 5 helper scripts ([`rig_helpers.py`](../../skills/ovm-rig-perform/scripts/rig_helpers.py), [`weight_hygiene.py`](../../skills/ovm-rig-perform/scripts/weight_hygiene.py), [`avatar_prep.py`](../../skills/ovm-rig-perform/scripts/avatar_prep.py), etc.) |
| [**`ovm-fabricate`**](../../skills/ovm-fabricate/SKILL.md) | Physical fabrication: 3D-printed shells / BJD joints & 3D→2D sewing/fursuit patterning | [3D print shells & BJD](../../skills/ovm-fabricate/references/3d-print-shells-and-bjd.md), [3D→2D sewing patterning](../../skills/ovm-fabricate/references/3d-to-2d-sewing-patterning.md) |

### Dual-Track Review, Companion Pipelines, Tutoring & Community Contribution

| Skill | Trigger & Role | Key References & Scripts |
| :--- | :--- | :--- |
| [**`ovm-review-aesthetic`**](../../skills/ovm-review-aesthetic/SKILL.md) | **Aesthetic track**: multi-angle studio captures, context-free independent critique & iterative "review → revise → review" convergence | [Aesthetic critique & taste](../../skills/ovm-review-aesthetic/references/aesthetic-critique-and-taste.md), [form judgment & stopping](../../skills/ovm-review-aesthetic/references/judgment-and-stopping.md), [visual review & annotation back-mapping](../../skills/ovm-review-aesthetic/references/visual-review.md), [`view_studio.py`](../../skills/ovm-review-aesthetic/scripts/view_studio.py) |
| [**`ovm-review-tech`**](../../skills/ovm-review-tech/SKILL.md) | **Technical track**: paradigm-specific quantitative audits for quads, hard-surface, print, patterns, textures & dynamic rigs | [Mesh check & audit](../../skills/ovm-review-tech/references/mesh-check-and-audit.md), [systemic rig & wireframe audit](../../skills/ovm-review-tech/references/systemic-rig-and-wireframe-audit.md), [`check_quad_mesh.py`](../../skills/ovm-review-tech/scripts/check_quad_mesh.py), [`test_quad_mesh.py`](../../skills/ovm-review-tech/scripts/test_quad_mesh.py), [`pose_audit.py`](../../skills/ovm-review-tech/scripts/pose_audit.py), [`check_hardsurface.py`](../../skills/ovm-review-tech/scripts/check_hardsurface.py), [`check_print_mesh.py`](../../skills/ovm-review-tech/scripts/check_print_mesh.py), [`check_pattern_mesh.py`](../../skills/ovm-review-tech/scripts/check_pattern_mesh.py), [`check_maps.py`](../../skills/ovm-review-tech/scripts/check_maps.py), [`rear_profile.py`](../../skills/ovm-review-tech/scripts/rear_profile.py) |
| [**`ovm-live2d`**](../../skills/ovm-live2d/SKILL.md) | **Companion pipeline**: Live2D part splitting, mesh & parameter rigging, programmatic routes & VTS validation | [Part splitting & rig craft](../../skills/ovm-live2d/references/part-splitting-and-rig-craft.md), [programmatic routes & VTS](../../skills/ovm-live2d/references/programmatic-routes-and-vts.md), [`check_live2d_pack.py`](../../skills/ovm-live2d/scripts/check_live2d_pack.py) |
| [**`ovm-blockbench`**](../../skills/ovm-blockbench/SKILL.md) | **Companion pipeline**: Minecraft Bedrock / `.bbmodel` & Yes Steve Model (YSM) | [Bedrock & `.bbmodel` craft](../../skills/ovm-blockbench/references/bedrock-and-bbmodel-craft.md), [YSM & Molang craft](../../skills/ovm-blockbench/references/ysm-and-molang-craft.md), [`check_bb_ysm.py`](../../skills/ovm-blockbench/scripts/check_bb_ysm.py) |
| [**`ovm-teach`**](../../skills/ovm-teach/SKILL.md) | **Hands-on tutor** (user-invoked): isolated study workspace with safe practice copies & objective critique | Isolated `MISSION.md` / learning log / glossary, safe practice copies & micro `.blend` sandboxes, character design curriculum |
| [**`ovm-contribute`**](../../skills/ovm-contribute/SKILL.md) | **Upstream contribution**: with explicit user consent, sanitize real lessons & aesthetic insights into Issue/PR drafts | [Research & sanitization red lines](../../skills/ovm-contribute/references/research-and-sanitization.md), [Issue/PR playbook](../../skills/ovm-contribute/references/issue-and-pr-playbook.md) |

> [!NOTE]
> **Current Coverage & Skill Language**: Deep first-hand production experience comes from bipedal feline kemono modeling (Snow was iterated by **Astra 6.3** on Blender 5.4.0 Alpha) alongside the S561 guitar build, performance posing and multiple live foreground editing, hair, and cross-style sessions; cross-species, precision CAD, fabrication, and companion guides synthesize public industry craft and open-source ecosystem checks — real-world project feedback and PRs are warmly welcomed. Skill documents are authored in Chinese, which modern Coding Agents read effortlessly even when you prompt in English. All scripts use only standard `bpy`/`bmesh` and the Python standard library; no hosted inference service is included.

---

## Curated Free Blender Add-ons for Character Modeling

> This section is a **non-skill curated list of free / open-source add-ons for human modelers and foreground co-creation** (OpenVibeModel skills run standalone without requiring any of them). During the pre-work Setup Chore, your agent checks installed extensions against `ovm-core`'s addon table and asks whether you'd like to install the task-relevant suite; once enabled, it prefers invoking those add-ons whenever they make editing cleaner and simpler than raw `bpy`.

| Stage | Core Free / Open-Source Picks (⭐⭐⭐) |
| :--- | :--- |
| **Modeling & Retopology** | `PolyTailor` / `PolyQuilt` + `EdgeFlow` + `LoopTools` |
| **Stylized Hair & Fur Clumps** | `HairMesh` *(5.1+)* + `Mio3 UV` |
| **Rigging, Weights & Corrective Shapes** | `Rigify` + `EasyWeight` + `Pose Shape Keys` + `Mio3 Copy Weight` + `Robust Weight Transfer` |
| **UV & Materials** | `Mio3 UV` + `Texel Density Checker` + `Node Wrangler` |
| **ARKit Face Tracking & Avatars** | `Shape Key Helper` + `ARKit Blendshape Helper` + `VRM Add-on` + `MMD Tools` |
| **Hard-Surface Gear & CAD** | `ND` + `Bool Tool` + `CAD Sketcher` + `STEPper Reborn` + `3D Print Toolbox` |

Full categorized list, recommendation tiers, VRChat Unity companion tools, and installation tips: 👉 [**Curated Blender Character Modeling Add-ons (BLENDER_ADDONS.md)**](../../BLENDER_ADDONS.md).

---

## Why We Built This

We believe in **human–AI collaboration** — letting tools carry the repetitive mechanical work so creators keep more time for observation, taste, imagination, and craft.

We deeply respect every human artist. How a gaze stays alive or why an edge loop turns at a landmark deserves to be seen clearly, understood, and shared. If you spot an awkward contour or know a cleaner bridge, jump in — even a single paragraph can save the next person hours.

> **Respect all the fantasy works.**

---

## Further Reading · Contributing · License

| Section | Details |
| :--- | :--- |
| **Recommended Add-ons** | [BLENDER_ADDONS.md](../../BLENDER_ADDONS.md) — curated free/open-source Blender add-ons for character modeling (non-skill, for manual polish) |
| **Modeling Notes** | [Snow's ears are welded — why do they still look pasted on?](../../proj/snow/2026-12-15/README.md) · Same-camera look at ear roots, short muzzle, neck-shoulder blend, and back-of-head hair locks. |
| **Lessons Learned** | [docs/lessons.md](../lessons.md) — real Snow project pitfalls & [most wanted comparison cases](../lessons.md#下一批最有用的对照) |
| **Study Sources** | [docs/sources.md](../sources.md) — public references consulted during authoring (daily skill usage runs completely offline) |
| **Contributing** | [CONTRIBUTING.en.md](CONTRIBUTING.en.md) or [open an Issue](https://github.com/Somiona/OpenVibeModel/issues/new/choose) |
| **Code & Skills License** | [MIT License](../../LICENSE) (covers `skills/`, `tools/`, `tests/`, and repository documentation) |
| **Examples License** | [CC BY-NC-SA 4.0](../../examples/LICENSE) (covers `examples/` and artwork in [Snow's Birthday Diary](../../proj/snow/README.md); Snow character & image copyright belongs to **Gelercatty**) |
