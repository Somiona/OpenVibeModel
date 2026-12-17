<div align="center">

# Contributing to OpenVibeModel

**Help make one real modeling judgment crystal clear**

[简体中文](../../CONTRIBUTING.md) &nbsp;·&nbsp; **English** &nbsp;·&nbsp; [日本語](CONTRIBUTING.ja.md) &nbsp;·&nbsp; [Русский](CONTRIBUTING.ru.md) &nbsp;·&nbsp; [Français](CONTRIBUTING.fr.md)

</div>

---

The smallest helpful contribution can be a single paragraph.

Say someone notices *"the eyes look off"*, and you discover that locking the eyeballs and shifting only the upper-eyelid peak fixes it — write down the camera angle, what moved, and how you verified it so the next creator or Coding Agent can reproduce it. You are equally welcome to [open an Issue](https://github.com/Somiona/OpenVibeModel/issues/new/choose) with a counterexample, report where a technique fails on a different archetype, or polish translations.

> [!TIP]
> **What does a great edit look like?**
>
> > Eyelashes clip through the eyeball at half-blink. Hide the lashes first and compare open, half-closed, and closed states in side view. If only the mid-range cuts inward, keep both endpoints fixed, lift the intermediate rim points along the eye-surface arc, and move the inner eyelid turn row together with them. Unhide the lashes and re-check from a 3/4 view.
>
> Notes with a **clear symptom, isolated change, and verification angle** are immediately actionable. If a rule was only tested on one character type, keep that scope stated. Clearly mark untested extrapolations as drafts, and never hesitate to report where an existing method breaks down.

---

## 1. Where Should Your Change Go?

OpenVibeModel uses **11 flat, `npx skills`-compatible workflow skills** (`skills/<name>/SKILL.md`):

| What You Want to Add or Improve | Location |
| :--- | :--- |
| Master workflow, cross-platform env, reference measurement, visual judgment, topology rules | [`skills/ovm-native/`](../../skills/ovm-native/SKILL.md) (`SKILL.md` & `references/`) |
| Lightweight open workspace layout & zero-dependency local incremental visual board (`board.py` & frontend modules) | [`skills/ovm-board/`](../../skills/ovm-board/SKILL.md) (`SKILL.md`, `references/`, `scripts/` & `assets/`) |
| Cold-start concept discovery, orthographic reference sheets, style/garment lexicons & 3D-first hybrid workflow | [`skills/ovm-refsheet/`](../../skills/ovm-refsheet/SKILL.md) (`SKILL.md` & `references/`) |
| General image-gen prompting skills for GPT-Image-2.6 & Nano Banana 3 | [`skills/ovm-imgen-gpt-image/`](../../skills/ovm-imgen-gpt-image/SKILL.md) · [`skills/ovm-imgen-nano-banana/`](../../skills/ovm-imgen-nano-banana/SKILL.md) |
| Edit Mode / BMesh / Python native mesh building & `cage.py` | [`skills/ovm-native-mesh/`](../../skills/ovm-native-mesh/SKILL.md) (`SKILL.md` & `scripts/`) |
| Cranium, eye/mouth loops & blinks, ear seams, hair locks, character archetypes | [`skills/ovm-head-face/`](../../skills/ovm-head-face/SKILL.md) (`SKILL.md` & `references/`) |
| Bipedal torso/joints, paws/claws, tails, layered clothing & contacts | [`skills/ovm-body-wardrobe/`](../../skills/ovm-body-wardrobe/SKILL.md) (`SKILL.md` & `references/`) |
| Joint folding topology, 3-to-1 transitions, rigging, weights, corrective shape keys & `pose_audit.py` | [`skills/ovm-rig-deform/`](../../skills/ovm-rig-deform/SKILL.md) (`SKILL.md`, `references/` & `scripts/`) |
| Visual review, redline-to-cage mapping & `check_mesh.py` QA scripts | [`skills/ovm-review/`](../../skills/ovm-review/SKILL.md) (`SKILL.md`, `references/` & `scripts/`) |
| Hands-on modeling & character design tutor mode, sandbox recipes & study templates | [`skills/ovm-teach/`](../../skills/ovm-teach/SKILL.md) (`SKILL.md` & `references/`) |
| Showcase comparisons you have rights to publish (WebP or SVG only; WebP `q90` recommended for raster) | `examples/` ([CC BY-NC-SA 4.0](../../examples/LICENSE)) & [docs/lessons.md](../../docs/lessons.md) |
| External tutorials, articles, or reference citations | [docs/sources.md](../../docs/sources.md) |
| README / Contributing prose & i18n translations | [README.md](../../README.md), [CONTRIBUTING.md](../../CONTRIBUTING.md) & `docs/i18n/` |

---

## 2. Skill Authoring Rules

**Prefer expanding an existing skill or its `references/` files.** Only create a new `skills/ovm-<short-name>/SKILL.md` when the trigger condition is genuinely distinct and benefits from separate YAML `description` auto-triggering.

Please follow these rules (enforced automatically by `tools/check.py`):

1. **Keep the flat layout**: Place every skill directly at `skills/ovm-<name>/SKILL.md` (no nested category folders). That guarantees sibling links `../<name>/SKILL.md` work identically inside the repo, in `.agents/skills/`, and in `~/.agents/skills/` after `npx skills add`.
2. **Valid single-line YAML frontmatter**: Folder name must match `name` (`ovm-[a-z0-9-]+`, `< 64` chars). Keep `description` on one line (`<= 1024` chars) without ASCII `: `, ` #`, or `<>`. Include clear trigger scenarios plus brief English keywords for strong cross-language matching.
3. **Self-contained & 100% offline**: Put detailed guides in `references/` and scripts in `scripts/`, reachable via relative links from both the skill's `SKILL.md` and [`ovm-native`](../../skills/ovm-native/SKILL.md). **No external `http://` / `https://` links inside `skills/`** — cite external sources in [docs/sources.md](../../docs/sources.md).
4. **Never hardcode repo-root script paths**: In Blender CLI examples, use `<skill-name>/scripts/<file>.py` placeholders (e.g., `<ovm-review>/scripts/check_mesh.py`) so commands work regardless of where `npx skills` installs them.
5. **Images & repo hygiene**: Only `.webp` and `.svg` images are allowed in the repo (`examples/`, `proj/`, `skills/`, etc.). Convert raster images to WebP (`cwebp -q 90 -m 6` recommended) and delete the source `.png`/`.jpg` files before committing (`tools/check.py` enforces this). Never commit `.blend`, `.zip`, or `dist/` build artifacts.

**Minimal skill template:**

```markdown
---
name: ovm-example
description: Single-line description of when to trigger and what modeling task it solves (include key English terms).
---

# Problem This Step Solves

State scope and inputs. Order steps as Observe -> Act -> Verify. Include one failure signal with a reversible fix, and note which character types or poses were tested.
```

---

## 3. Pull Request & Verification Checklist

1. **Fork & branch from `main`**: Keep each PR focused on one clear issue. Pure wording or translation improvements can be opened directly in the GitHub web editor.
2. **Be explicit about evidence**: Distinguish between what was **verified live in Blender** (include Blender version, subject, and poses), **extrapolated as a working draft**, and **not yet tested**.
3. **Run local checks** from the repo root (Python 3.9+ stdlib only; GitHub Actions runs the same checks on every PR):

```sh
python3 tools/check.py
python3 -m unittest discover -s tests
```

4. **Check `npx skills` discovery** whenever changing skill folders or frontmatter:

```sh
npx skills add . --list
```

5. **Run Blender locally** when changing geometry logic or QA scripts, and report your Blender version and limits. The mesh auditor includes a synthetic self-test [test_mesh.py](../../skills/ovm-review/scripts/test_mesh.py) (CI does not run Blender):

```sh
blender -b --factory-startup --disable-autoexec --python-exit-code 1 \
  --python skills/ovm-review/scripts/test_mesh.py
```

6. **Open a PR** against `Somiona/OpenVibeModel:main` and fill in the PR template cleanly.

---

## 4. Licensing, Attribution & Creator Ethics

- **Dual licensing**:
  - Skill documents, Python scripts, and tooling are licensed under the [MIT License](../../LICENSE).
  - All showcase assets and case studies under `examples/` are licensed under [CC BY-NC-SA 4.0](../../examples/LICENSE) (Attribution-NonCommercial-ShareAlike 4.0 International). When adding a new example, clearly document copyright ownership and attribution in its `README.md` and `examples/LICENSE`.
- **Share only what you have rights to publish**: Do not upload paid tutorials, unauthorized character sheets, client files, third-party models, or private chat logs. Strip personal file paths, accounts, and secrets from screenshots, metadata, and scripts.
- **Keep skills safe and offline**: Never instruct a Coding Agent to download untrusted remote scripts, upload a user's reference art, or silently modify system configuration.

If you spot missing attribution, a source mistake, or a licensing concern, please [open an Issue](https://github.com/Somiona/OpenVibeModel/issues/new/choose) pointing to the exact file so we can fix it promptly.
