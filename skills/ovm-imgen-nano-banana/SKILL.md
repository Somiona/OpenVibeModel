---
name: ovm-imgen-nano-banana
description: Nano Banana 3 生图提示词工程与调用参数配置，覆盖文生图、精准编辑（文字/涂鸦/蒙版）、多轮会话一致、透明抠图/贴纸、多层 PNG 拆解、可编辑分层 SVG、精确 HEX 品牌色控、检索/视频/PDF 视觉锚定与 4K/8K 放大（写 Nano Banana 3 提示词, 生图/改图/抠图/分层/SVG prompt）。
---

# Nano Banana 3 Prompting

Craft copy-ready prompts and matching call settings for **Nano Banana 3**, grounded in the official Google Cloud prompting guide. Deliver the prompt and settings by default; invoke an image-generation tool or subagent only when the user asks to generate the image.

## Workflow

Follow these steps in order. A step is complete only when its completion criterion holds.

### 1. Classify the task and pick controls

Identify the primary branch (or branches) and map out required settings from [Settings & Mode Matrix](#settings--mode-matrix):

- **Baseline generation**: text-to-image, photorealism, lighting/mood direction, camera optics, art-style transfer.
- **Edits & multi-turn chains**: prompt edit, sketch annotation, mask edit, or multi-turn session → read [`references/editing-and-sessions.md`](references/editing-and-sessions.md).
- **Cutouts, layers, or SVG**: transparent PNG cutouts/stickers, multi-layer PNG decomposition, or layered SVG with editable text → read [`references/assets-layers-svg.md`](references/assets-layers-svg.md).
- **Brand, packaging, grounding, or 8K**: exact HEX colors, 3D packaging wrap, font matching, multilingual localization, dielines, web-search/video/PDF grounding, CAD/storyboard splits, or upscaling → read [`references/brand-and-grounding.md`](references/brand-and-grounding.md).
- **Fixing a broken output**: drift, remnants, shifted layers, plastic skin, phantom light, or chain softening → read [`references/troubleshooting.md`](references/troubleshooting.md).

If critical inputs are missing and would force guessing (e.g., exact copy to render on a poster/dieline, target HEX values, aspect ratio for a strict placement, or which reference image plays which role), ask concise clarifying questions before finalizing. Otherwise proceed with sensible defaults and state any assumptions.

**Done when**: Branch(es) identified, every matching reference file read, and target settings chosen.

### 2. Draft the prompt using Core Habits and Foundations

Build the prompt using [Prompt Foundations](#prompt-foundations) plus any loaded branch formula, applying all five [Core Habits](#core-habits).

- Write visual, layout, lighting, and material instructions in **English** by default (sharpest control), unless the user asks for another prompt language.
- Keep **exact quoted text** to be rendered inside the image in its target display language (e.g., Chinese headlines, Spanish labels).

**Done when**: Draft prompt applies the branch formula and all five Core Habits with zero untargeted vagueness.

### 3. Verify and deliver

Check the draft against every item in [Pre-Delivery Checklist](#pre-delivery-checklist). Fix any gap, then output:

1. **Prompt**: Clean, copy-ready prompt block.
2. **Recommended Nano Banana 3 Settings**: Output mode, resolution, aspect ratio, thinking level, grounding toggle, and reference image role map (if applicable).
3. **Next-Step Guidance** (only when relevant): e.g., multi-turn sequence plan, 1K mask draft pass, or lock-then-upscale reminder.

**Done when**: Every checklist item passes and prompt + settings are delivered.

---

## Core Habits

Apply these across every Nano Banana 3 prompt:

1. **End every edit with a keep clause**: Explicitly name untouched geometry, lighting, camera angle, wardrobe, or prior fixtures, and close with `"Change nothing else."`
2. **Target one unambiguous element**: Identify by position (`"the pendant lamp on the left"`), reference number (`"image 2"`), or colored annotation (`"circled in red"`). Escalate to a mask whenever surrounding pixels must stay locked.
3. **Pair tool mode with prompt**: Whenever the caller provides dedicated switches (transparent background, multi-layer PNG, layered SVG, web search, upscaling), enable the mode **and** reinforce it explicitly in the prompt.
4. **Master → branch → upscale**: Draft natively at `1K–2K`, branch variants in `1–2 hops` from the sharpest approved master (rather than deep edit chains), and upscale to `4K`/`8K` as the final step.
5. **Favor positive framing**: Describe what should exist (`"empty cobblestone street"`) rather than negated scenery (`"no cars"`). Reserve negatives for clean exclusions (`"no logos, no watermarks, no extra text"`), short photorealism `Avoid:` lists, and explicit removals (`"remove the mug"`).

---

## Prompt Foundations

### Narrative scene (default generation formula)

Write a cohesive narrative scene:

`[Subject] + [Action] + [Location/context] + [Composition] + [Style/specs]`

> *Example*: `"A matte ceramic espresso cup with a thin gold rim, steam rising from fresh crema, resting solidly on a travertine counter in morning window light. Low angle, cup in the left third with clean space on the right for copy."`

### Photographer's brief (photorealism)

Specify camera, lens, film stock, named light sources, imperfect physical texture, and a tight `Avoid:` list:

> *Example*: `"Shot on a medium-format 6x7 film camera, 105mm lens, warm 400-speed color negative film, natural window light. Visible skin pores, natural fabric weave, and creases. Avoid: airbrushed skin, HDR, CGI sheen, stock-photo posing."`

### Lighting, optics, and style control

- **Lighting & mood**: Direct lighting, surface material, and film cues together to shift campaign mood without changing the subject. Name every active light source (`"lit only by the amber lamp; no ceiling lights"`) to stop phantom illumination.
- **Optics & medium transfer**: From one approved `50mm` anchor shot, shift focal length (`"24mm low-angle wide"`, `"85mm shallow-depth close-up"`) or medium (`"editorial risograph screenprint"`) independently while locking likeness and wardrobe with a keep clause.

---

## Settings & Mode Matrix

| Parameter | Options | When to choose |
|---|---|---|
| **Inputs** | Text; multiple images (`PNG`, `JPEG`, `WEBP`, `HEIC`, `HEIF`); video (`MP4`, YouTube URL); `PDF` | Attach numbered references by role; attach media for grounded visuals. |
| **Output Mode** | Standard / Transparent PNG / Multi-layer PNG / Layered SVG | Turn on dedicated tool mode AND mirror it in prompt text. |
| **Resolution** | Native `1K`, `2K`; Upscale `2K`, `4K`, `8K` | Draft and mask-edit at `1K–2K`; upscale locked hero assets to `4K`/`8K` last (no prompt needed). |
| **Aspect Ratio** | 14 presets (`1:1`, `4:5`, `16:9`, `9:16`, `21:9`, ultra-wide/tall) + custom (`2:1`) | Match final placement; keep ratio **unchanged** for cutouts, masks, and layer decomposition. |
| **Thinking Level** | `minimal` / `medium` (default) / `high` | `minimal`: fast drafts, quick 1K silhouette masks. `medium`: everyday scenes/edits. `high`: dense text, fine detail, complex layouts, curved packaging localization, aligned layer decomposition. |
| **Grounding** | Gemini world knowledge + Web Search toggle | Enable Web Search for live facts, timings/stats, or real-world visual references; verify facts before publishing. |

---

## Pre-Delivery Checklist

Verify every applicable item before outputting:

- [ ] Written as a cohesive narrative scene with concrete light sources, materials, and composition.
- [ ] Every edit, restyle, or localization ends with an explicit **keep clause**.
- [ ] Multi-reference prompts label each reference by number, role, and **what not to copy**.
- [ ] Every visible text string (headlines, labels, dieline panels, translations) is **exact-quoted** with its role.
- [ ] Brand colors use exact **HEX codes** (`#1626C7`), not vague color adjectives.
- [ ] Tool settings (mode, resolution, aspect ratio, thinking level, grounding) are paired with the prompt.
