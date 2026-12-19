<div align="center">

# Contributing to OpenVibeModel

**Help make one real modeling judgment crystal clear**

[简体中文](../../CONTRIBUTING.md) &nbsp;·&nbsp; **English** &nbsp;·&nbsp; [日本語](CONTRIBUTING.ja.md) &nbsp;·&nbsp; [Русский](CONTRIBUTING.ru.md) &nbsp;·&nbsp; [Français](CONTRIBUTING.fr.md)

</div>

---

The smallest helpful contribution can be a single paragraph.

Say someone notices *"the eyes look off"*, and you discover that locking the eyeballs and shifting only the upper-eyelid peak fixes it — write down the camera angle, what moved, and how you verified it so the next creator or Coding Agent can reproduce it. You can also use the built-in [`ovm-contribute`](../../skills/ovm-contribute/SKILL.md) skill after real-world sessions to extract sanitized lesson drafts, or simply [open an Issue](https://github.com/Somiona/OpenVibeModel/issues/new/choose) with a counterexample, report where a technique fails on a specific archetype, or polish multilingual docs.

> [!TIP]
> **What does a great edit look like?**
>
> > Eyelashes clip through the eyeball at half-blink. Hide the lashes first and compare open, half-closed, and closed states in side view. If only the mid-range cuts inward, keep both endpoints fixed, lift the intermediate rim points along the eye-surface arc, and move the inner eyelid turn row together with them. Unhide the lashes and re-check from a 3/4 view.
>
> Notes with a **clear symptom, isolated change, and verification angle** are immediately actionable. If a rule was only verified on one character type, keep that scope stated; honestly label untested extrapolations as *"draft / untested"*; and never hesitate to submit counterexamples where an existing method breaks down.

---

## 1. Where Should Your Change Go? (19-Skill Orthogonal Map)

OpenVibeModel uses **19 flat, orthogonally split, `npx skills`-compatible workflow skills** (`skills/<name>/SKILL.md`). Jump straight to the capability dimension you want to improve:

| Dimension | What You Want to Contribute | Location |
| :--- | :--- | :--- |
| **Core & Scouting** | Master principles (*Dao*), pre-work Setup Chore, single live foreground canvas, open visual lexicon, reference reading, env/dual MCP & `scene_probe.py` | [`skills/ovm-core/`](../../skills/ovm-core/SKILL.md) |
| | Online visual research, style benchmark curation, snowball recommendation chains, layered dossiers & video / adaptive contact-sheet review | [`skills/ovm-visual-research/`](../../skills/ovm-visual-research/SKILL.md) |
| **Three Modeling Engines** | Fast form-finding, volumetric sculpting, OpenVDB/voxel/SDF/metaball massing & foreground Sculpt handoff | [`skills/ovm-blockout-sculpt/`](../../skills/ovm-blockout-sculpt/SKILL.md) |
| | Precision vertex/edge/quad flow, native quad control cages, `cage.py`/BMesh, even-odd loop pairing, retopo & vertex-order-preserving edits | [`skills/ovm-poly-topology/`](../../skills/ovm-poly-topology/SKILL.md) |
| | Hard-surface armor, form-fitting carapace, weapons, booleans/bevels, curve-SDF relief & `build123d` parametric CAD | [`skills/ovm-hardsurface/`](../../skills/ovm-hardsurface/SKILL.md) |
| **Anatomy & LookDev** | Head/neck comparative anatomy & remix, realistic anatomy atlas, cranium, eye/mouth/nasal cavities, short/long muzzle & non-human organs, ear roots, **3D hair locks** & rear profile | [`skills/ovm-head-face/`](../../skills/ovm-head-face/SKILL.md) |
| | Torso/limb comparative anatomy & remix, five major joints, bridges/seams, hands/feet/paws/pads/tails, layered garment folds & contact clearance | [`skills/ovm-body-wardrobe/`](../../skills/ovm-body-wardrobe/SKILL.md) |
| | Cross-genre shading, nonlinear NPR×PBR blending, Live3D/2D feel, fur/skin/extreme colors, UVs, studio lighting & Blender 4.2+/5.x rendering | [`skills/ovm-lookdev/`](../../skills/ovm-lookdev/SKILL.md) |
| **Motion & Fabrication** | Joint folding topology, weights/PSD, helper bones, rigid mechanical constraints, cloth/hair/fur physics, facial acting & multi-engine handoff | [`skills/ovm-rig-perform/`](../../skills/ovm-rig-perform/SKILL.md) |
| | Physical 3D printing (P3a/b/c fursuit head / FDM / BJD tolerances & splits) and 3D→2D electronic sewing patterning (P4) | [`skills/ovm-fabricate/`](../../skills/ovm-fabricate/SKILL.md) |
| **Dual-Track Independent Review** | Pure visual non-quantitative aesthetic critique, "review → revise → review" convergence loop, context-free subagent review & `view_studio.py` | [`skills/ovm-review-aesthetic/`](../../skills/ovm-review-aesthetic/SKILL.md) |
| | Domain-scoped quantitative engineering audit scripts (`check_quad_mesh.py`/`pose_audit.py`/`check_hardsurface.py`/`check_maps.py`/`check_print_mesh.py`/`check_pattern_mesh.py`/`rear_profile.py`) & cross-pose regression | [`skills/ovm-review-tech/`](../../skills/ovm-review-tech/SKILL.md) |
| **Prep & Collaboration** | Cold-start concept convergence, spec sheets, orthographic turnarounds & 3D-blockout-first hybrid workflow | [`skills/ovm-refsheet/`](../../skills/ovm-refsheet/SKILL.md) |
| | General GPT-Image & Nano Banana image-generation and editing prompt engineering | [`skills/ovm-imgen/`](../../skills/ovm-imgen/SKILL.md) |
| | Any-layout-compatible, zero-dependency local hot-reloading incremental visual board (`board.py` & frontend modules) | [`skills/ovm-board/`](../../skills/ovm-board/SKILL.md) |
| | Upstream lesson sanitization, anti-overfitting quality gates & community Issue/PR contribution protocol | [`skills/ovm-contribute/`](../../skills/ovm-contribute/SKILL.md) |
| | Hands-on modeling & character design tutor mode, safe practice sandboxes & study templates (`disable-model-invocation: true`) | [`skills/ovm-teach/`](../../skills/ovm-teach/SKILL.md) |
| **Passive Companion** | Non-Blender companion pipelines (never woken on standard Blender tasks): Live2D / Blockbench & YSM | [`skills/ovm-live2d/`](../../skills/ovm-live2d/SKILL.md) · [`skills/ovm-blockbench/`](../../skills/ovm-blockbench/SKILL.md) |
| **Repo Companion** | Character showcase comparisons you have rights to publish (WebP or SVG only; WebP `q90` recommended for raster) | `examples/` ([CC BY-NC-SA 4.0](../../examples/LICENSE)) & [docs/lessons.md](../lessons.md) |
| | External tutorials, open-source projects, or paper citations | [docs/sources.md](../sources.md) |
| | README / Contributing prose & multilingual translations | [README.md](../../README.md), [CONTRIBUTING.md](../../CONTRIBUTING.md) & `docs/i18n/` |

---

## 2. Core Authoring Methodology: Empowering Agents Without Locking Them Down

Authoring 3D creative Skills for modern multimodal Coding Agents is fundamentally different from writing pure software style guides. Whenever you add or revise content, hold it up against these **6 pillars**:

1. **50% Craft (*Shu*) × 50% Principles (*Dao*) — Dual-Track Separation Without Impersonation**:
   - **Keep hard-edged precision in Craft**: topology arithmetic (such as `6×6=24` even loop parity), physical wall thickness, overhang angles, UV/pattern stretch thresholds, verified Blender 5.x API gotchas, and domain-scoped quantitative QA scripts — never strip away actionable engineering details in the name of brevity.
   - **Refuse pseudo-quantification and closed checklists in Principles**: aesthetic critique must never devolve into fake numerical scores or rigid geometric formulas. Always restore the unspoken baseline that human textbooks take for granted — **"do the forms, features, and silhouette look naturally comfortable and convincing first?"** Keep aesthetic review (`ovm-review-aesthetic`) and technical QA (`ovm-review-tech`) completely separate: **zero script errors = `0%` aesthetic proof**.
2. **Anti-Overfitting, Anti-Closed Menus & Preventing "Skill-Induced Blindness"**:
   - Post-trained LLMs strongly optimize for literal instruction-following. Writing reference cases as rigid logic mappings (e.g., *"flat bright albedo ⇒ translucent cel shading"*) or closed multiple-choice menus locks down the model's native reasoning and visual taste — even causing it to obey the doc while drifting away from the reference art right in front of it.
   - Aim for an **open-context middle ground**: supply high-discriminability lexicons, situational context, and common style/intent cues, but **never hardwire rigid bindings**. Explicitly remind the agent at key points that **"everything listed here is an example, never a boundary,"** prompting it to engage its own world knowledge to spot issues the docs never named.
3. **Orthogonal Decoupling of Realistic Anatomical Archetypes vs. Artistic Stylization**:
   - **Species name ≠ anatomical chassis** (for instance, a Kemono owl may very well be built on a short-muzzle feline chassis with beak color-blocking rather than a realistic bird's long neck and rigid hooked beak).
   - Store objective realistic anatomy atlases (such as `realistic-head-neck-anatomy.md`) separately from cross-style reasoning (`KEEP / SUBTRACT / REMIX` deltas), giving realistic work rigorous foundations without letting anatomical dogma sabotage stylized art.
4. **Single Live Foreground Canvas Mindset (3D Modeling ≠ Git Worktree)**:
   - Do not import software-engineering habits like branching, scattering duplicate `.blend` copies, or rebuilding from scratch in headless mode into 3D Skills. The user's open foreground `.blend` is the single live workbench; `is_dirty == True` means the live scene has moved ahead (re-inspect the live state, build directly on top of it, and save in place when persisting), backed by verified `ed.undo_push` discipline (push exactly once at the end of each atomic edit, switching `SCULPT` back to `OBJECT` first) and Blender's native `.blend1` rollover. Parallel multi-variant exploration in background mode must always converge back into the single main file — and ask the user first if the foreground scene became `is_dirty == True` in the meantime.
5. **Domain-Scoped Lightweight Scripts & Scaffolding (Say No to Monolithic Mega-Scripts)**:
   - Different delivery paradigms (quad animation mesh / hard-surface / 3D print / sewing patterns / UV maps / dynamic poses) have wildly different acceptance criteria. Split them into small, clear, zero-dependency domain scripts instead of cramming dozens of flags into one giant script — and encourage agents to build reusable scaffolding in project `work/` to automate high-frequency steps.
6. **Multimodal Media & Visual Context Efficiency**:
   - For motion content (360° turnarounds, expression transitions, animation/physics), **read native video directly whenever the model supports it**; when video input is unavailable or when comparing multiple stills side-by-side, pack them into **adaptive contact-sheet grids (never hardcode a fixed `4×4` size)**.
   - Heavy visual scouting and external reference breakdowns should be delegated to subagents that persist findings progressively as **L0 overview + overview grid → L1 topic briefs + topic grids → L2 full-resolution originals**, balancing visual depth with main-thread token hygiene.

---

## 3. Engineering Conventions for Writing & Editing Skills

**Prefer expanding an existing skill or its `references/` files.** Only create a new `skills/ovm-<short-name>/SKILL.md` when the trigger scenario is genuinely orthogonal and needs its own YAML `description` auto-trigger.

Please follow these rules (enforced automatically by `tools/check.py`):

1. **Keep the flat layout**: Place every skill directly at `skills/ovm-<name>/SKILL.md` (no nested category folders). That guarantees sibling links `../<name>/SKILL.md` work identically inside the repo, in `.agents/skills/`, and in `~/.agents/skills/` after `npx skills add`.
2. **Valid single-line YAML frontmatter**: Keep standard frontmatter at the top (optionally declaring `disable-model-invocation: true` for user-only skills). The folder name must match `name` (`ovm-[a-z0-9-]+`, `< 64` chars). Keep `description` on one line (`<= 1024` chars) without ASCII `: `, ` #`, or `<>`, and append concise English keywords to boost cross-language auto-triggering.
3. **Single-hop link closure & 100% offline**: Put detailed topic guides in `references/` (avoid tangled cross-links between sibling reference files; keep everything one hop from `SKILL.md`) and scripts in `scripts/`, reachable via relative links from both the skill's `SKILL.md` and the master entry [`ovm-core`](../../skills/ovm-core/SKILL.md). **No external `http://` / `https://` Markdown links inside `skills/`** — record external citations in [docs/sources.md](../sources.md).
4. **Never hardcode repo-root script paths**: In Blender CLI examples, always write `--python <skill-name>/scripts/<script>.py` (e.g., `<ovm-review-tech>/scripts/check_quad_mesh.py`) so commands work regardless of where a skill is installed.
5. **Images & large files**: Only `.webp` and `.svg` images are allowed in the repo (`examples/`, `proj/`, `skills/`, etc.). Convert raster images to WebP (`cwebp -q 90 -m 6` recommended) and delete the original `.png`/`.jpg` files before committing; never commit `.blend`, `.zip`, or `dist/` build artifacts (`tools/check.py` enforces this).

**Minimal skill template:**

```markdown
---
name: ovm-example
description: Single-line orthogonal trigger condition and concrete modeling problem solved (include brief English keywords like Blender quad mesh).
---

# Problem This Step Solves

Explain core visual judgment ("Dao") and applicability boundaries first, then provide verifiable procedures and diagnostic checks ("Craft"). Note that listed cases are illustrative inspiration rather than hard boundaries, and state which character types or Blender versions were verified live.
```

---

## 4. Submitting a PR & Local Verification

1. **Fork & branch from `main`**: Keep each PR focused on one clear issue. Pure wording fixes or translation improvements can be proposed directly in the GitHub web editor.
2. **State your evidence level**: Clearly distinguish between what was **verified live in Blender**, **extrapolated as a working draft from general craft**, and **untested poses/archetypes**.
3. **Run local checks** from the repo root (Python 3.9+ stdlib only; GitHub Actions runs the same checks on every PR):

```sh
python3 tools/check.py
python3 -m unittest discover -s tests
```

4. **Check `npx skills` discovery** whenever changing skill folders or frontmatter:

```sh
npx skills add . --list
```

5. **Run Blender locally** when changing Python geometry logic or QA scripts: execute the affected steps in a local temporary directory and note your Blender version, test subject, and limitations. The quad mesh auditor ships with an offline synthetic self-test [test_quad_mesh.py](../../skills/ovm-review-tech/scripts/test_quad_mesh.py) (CI does not run Blender):

```sh
blender -b --factory-startup --disable-autoexec --python-exit-code 1 \
  --python skills/ovm-review-tech/scripts/test_quad_mesh.py
```

6. **Open a PR** against `Somiona/OpenVibeModel:main`, filling in the reproduction and verification scope in the template (you can also use [`ovm-contribute`](../../skills/ovm-contribute/SKILL.md) after modeling sessions to draft a sanitized PR/Issue proposal for your review before submitting).

---

## 5. Licensing, Attribution & Creator Responsibility

- **Dual licensing**:
  - Skill documents, Python scripts, and tooling are open-sourced under the repo root [MIT License](../../LICENSE).
  - All showcase assets and case studies under `examples/` are shared under [CC BY-NC-SA 4.0](../../examples/LICENSE) (Attribution-NonCommercial-ShareAlike 4.0 International). When adding a new showcase folder, clearly document copyright ownership and attribution in its `README.md` and `examples/LICENSE`.
- **Share only what you have rights to publish**: Do not upload paid tutorials, unauthorized character sheets, private OCs, client projects, third-party finished models, or private chat logs. Strip personal local paths, accounts, and secrets from screenshots, scripts, and metadata before committing.
- **Stay safe and offline-transparent**: Never instruct a Coding Agent to download unknown remote scripts, upload a user's reference art, or silently modify system configuration.

If you spot missing attribution, a source mistake, or a licensing boundary question, please [open an Issue](https://github.com/Somiona/OpenVibeModel/issues/new/choose) pointing to the exact file so we can address it promptly.
