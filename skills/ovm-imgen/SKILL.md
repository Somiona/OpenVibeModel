---
name: ovm-imgen
description: 通用生图与改图提示词工程及 API/调用参数配置，路由 GPT-Image-2.6（Flare & Sunburst）与 Nano Banana 3；既可独立编译文生图、写实摄影、UI/信息图、markup/涂鸦/蒙版精准编辑、透明抠图/贴纸、多层 PNG 拆解、可编辑分层 SVG、循环 GIF、精确文字与 HEX 品牌色控、检索/视频/PDF 视觉锚定、多图融合与 4K/8K 放大，也可作为 ovm-refsheet 等 3D 前置/贴图工作流的底层提示词编译引擎（image generation prompt, gpt-image-2.6 prompt, Flare/Sunburst, Nano Banana 3 prompt, identity-style decoupling）。
---

# Image Generation & Editing Prompting (`ovm-imgen`)

Craft copy-ready prompts and exact backend settings for **GPT-Image-2.6** (`gpt-image-2.6-flare` / `gpt-image-2.6-sunburst`, grounded in the official OpenAI prompting guide) and **Nano Banana 3** (grounded in the official Google Cloud prompting guide). Deliver the prompt and parameters by default; invoke an image-generation API or tool only when the user asks to run generation (or when invoked inside an approved workflow such as [ovm-refsheet](../ovm-refsheet/SKILL.md)).

## Prompting Philosophy ("道"): Why Image Models Hallucinate Structure

1. **Decouple Identity Anchors from Style / Rendering Anchors**:
   - The #1 cause of structural hallucination (extra fingers, invented mechanical greebles, warped orthographic proportions, or face drift) is blending *what the subject physically is* with *how the image is rendered* inside vague genre words (e.g., "cyberpunk anime", "high-detail PBR").
   - Always separate **Identity & Structural Anchors** (silhouette, head-to-body ratio, exact anatomical counts, marking boundaries, functional seams, orthographic alignment) from **Style & Rendering Anchors** (medium, surface roughness/bevel feel, lighting rig, film/lens optics, background). When feeding multiple images, explicitly bind each numbered image to **one** domain *and* state **what not to copy** (e.g., `Image 1` locks geometry/pose; `Image 2` supplies palette/surface feel only—ignore its pose and background).
2. **Minimum Necessary Control & Anti-Drift Discipline**:
   - Escalate edit control only as far as the untouched pixels demand (**prompt-only → `markup`/sketch annotation → pixel-locked mask → post-composite**), isolate **one narrow change per turn**, and branch variants in **1–2 hops from a locked `1K–2K` master** rather than deep chains that soften detail.
3. **Reference Files as Craft Lenses (Triangulated Reasoning)**:
   - Backend guides and templates are non-closed craft lenses, not rigid boilerplate. Combine **user visual intent × concrete observable pixel/geometry cues × backend hard constraints**—never dump irrelevant template clauses that fight the scene.

## Workflow

Follow these steps in order. A step is complete only when its completion criterion holds.

### 1. Classify the task, select backend & parameters, and load references

Identify the task branch(es) and backend, select settings from [Backend Quick-Cards](#backend-quick-cards) below, and read **only** the reference file(s) matching the active branch (baseline text-to-image / photorealism prompts can be drafted directly from the Quick-Cards without extra hops):

| Active Backend / Task Branch | Read Reference |
| :--- | :--- |
| **GPT-Image-2.6** (`flare` / `sunburst`): full parameter matrix, `quality` vs `complexity` tuning, SVG logos, looping GIFs, candid/historical photorealism, ads/cards/merch, infographics/scientific visuals/slides/UI/comics, GPT-Image-2/2.5→2.6 migration & troubleshooting | [references/gpt-image.md](references/gpt-image.md) |
| **Nano Banana 3**: full settings/mode matrix, photographer briefs & optics/medium transfer, transparent cutouts & die-cut stickers, multi-layer PNG decomposition, layered editable-text SVG, exact HEX 3D packaging/dielines/fonts/multilingual localization, Web Search/Video/PDF grounding, 4K/8K upscaling, CAD/storyboard & troubleshooting | [references/nano-banana.md](references/nano-banana.md) |
| **Edits & multi-turn consistency** (either backend): control escalation ladder, surgical prompt edits, GPT `markup` / Nano Banana sketch annotations, mask edits, transparent product cutouts, identity-preserving clothing swap & scene insertion, multi-reference compositing, style transfer, layout-preserving translation, sketch/3D-blockout paint-over, multi-turn sessions, character consistency & spark-to-brand expansion | [references/editing-and-consistency.md](references/editing-and-consistency.md) |

If critical inputs are missing and would force guessing (e.g., exact verbatim copy to render on a poster/dieline, data values for a slide/chart, target HEX codes, strict aspect ratio/dimensions, or which reference image plays which role), ask brief clarifying questions first. Otherwise proceed with clear defaults and note assumptions.

**Done when**: Backend and branch(es) classified, matching reference file(s) read, and API/tool parameters selected.

### 2. Draft the prompt

Apply [Universal Prompting Craft](#universal-prompting-craft) together with any loaded branch formula:

- Write visual, layout, lighting, material, and constraint instructions in **English** by default (cleanest model adherence), unless the user requests another prompt language.
- Keep **verbatim rendered text** (headlines, labels, dieline panels, packaging copy, translations) in its target display language inside double quotes.
- Pick the most maintainable structure for the task: a **cohesive narrative paragraph** for single scenes, or **labeled sections** (`Scene`, `Subject`, `Details`, `Character`, `Style`, `Constraints`, `Character Consistency`) for complex or multi-turn specs.

**Done when**: Prompt defines result/scene, visible details, exact text (if any), numbered reference roles & exclusions (if any), and explicit preservation / keep constraints with zero untargeted vagueness.

### 3. Verify and deliver

Check every applicable item in [Pre-Delivery Checklist](#pre-delivery-checklist). Fix any gap, then output:

1. **Prompt**: Clean, copy-ready prompt block.
2. **Recommended Parameters / Settings**:
   - **GPT-Image-2.6**: `endpoint` (`/v1/images/generations` or `/v1/images/edits`), `model`, `size`, `quality`, `complexity`, `background`, `output_format`, plus `markup` / `frame_count` / `frame_duration_ms` / reference image mapping when applicable.
   - **Nano Banana 3**: Output mode, resolution, aspect ratio, thinking level, grounding toggle, and reference image role map (if applicable).
3. **Post-Generation Checks & Next-Step Guidance** (brief, tailored): exact verification points (decoded PNG/WebP/SVG alpha, spelling/numbers/factual labels, untouched regions, removed marks) and—when relevant—multi-turn sequence plan, **1K mask draft pass**, or **lock-then-upscale reminder**.

**Done when**: Every checklist item passes and prompt + settings/parameters + tailored verification/next steps are delivered.

---

## Backend Quick-Cards

### Backend capability glance (when user has not locked one)

| Backend / Model | Best leveraged for |
| :--- | :--- |
| **`gpt-image-2.6-flare`** | Latency-sensitive generation/edits, fast iteration, passing GPT-Image-2 / `2.5 Flare` workloads (also benchmark Flare after Sunburst succeeds to save latency/cost) |
| **`gpt-image-2.6-sunburst`** | High-detail layouts, dense slides/diagrams/small text, precise edit accuracy, `markup` overlay edits, looping GIFs, path-editable SVG logos |
| **`Nano Banana 3`** | Narrative/film photorealism, true-alpha cutouts & die-cut stickers, aligned multi-layer PNG stacks, editable-text layered SVG, exact HEX 3D packaging/dielines/localization, Web Search/Video/PDF grounding, 4K/8K final upscaling |

### Quick-Card A · GPT-Image-2.6 API Rules (`POST /v1/images/generations` & `POST /v1/images/edits`)

- **Parameters**:
  - `quality`: `auto`, `low`, `medium`, `high`, `xhigh`, `max` (rendered visual detail: textures, small text, legends, footnotes; use `high`+ for dense diagrams/slides/translations).
  - `complexity`: `low`, `medium`, `high` (omitted → **`high`** on both models; pre-render planning; use `low` for targeted single-detail edits or fully specified layouts).
  - `size`: `auto`; `1024x1024`, `1536x1024`, `1024x1536`; or custom `WxH` (**multiples of 16**, aspect ratio **1:3 to 3:1**, e.g. `1536x864` for 16:9 slides, `512x512` for GIFs).
  - `background`: `auto`, `opaque`, `transparent` (PNG, WebP, SVG; pair with explicit prompt wording, no checkerboard/backdrop).
  - `output_format`: `png`, `jpeg`, `webp` (all); `svg` (generations, `n=1`); `gif` (generations & edits). `output_compression` is valid **only** for JPEG and WebP.
  - `markup` *(edits only)*: transparent PNG annotation overlay matching `image[0]` pixel dimensions exactly, applies **only** to `image[0]` (omit `mask` when sending `markup`; instruct removal of all drawn marks).
- **Hard constraints**: Omit `input_fidelity` on edits; omit `reasoning.summary` (unsupported); omit `mask` when sending `markup`; omit `stream`, `partial_images`, and `output_compression` for `svg`/`gif`; tune **one knob at a time** (vary `complexity` with `quality` fixed, or `quality` with `complexity` fixed).

### Quick-Card B · Nano Banana 3 Controls & Baseline Formulas

- **Controls**:
  - **Inputs**: Text; multiple images (`PNG`, `JPEG`, `WEBP`, `HEIC`, `HEIF`); video (`MP4`, YouTube URL); `PDF`.
  - **Output Mode**: Standard / Transparent PNG / Multi-layer PNG / Layered SVG (enable switch **and** mirror in prompt).
  - **Resolution**: Native `1K`, `2K`; Upscale `2K`, `4K`, `8K` (draft/mask-edit at `<= 2K`, upscale locked hero assets last with no prompt needed).
  - **Aspect Ratio**: 14 presets (`1:1`, `4:5`, `16:9`, `9:16`, `21:9`, etc.) + custom (`2:1`); keep **unchanged** for cutouts, masks, and layer decomposition.
  - **Thinking Level**: `minimal` (fast drafts, quick 1K silhouette masks) / `medium` (default) / `high` (dense text, curved packaging localization, aligned multi-layer PNG).
  - **Grounding**: Gemini world knowledge + Web Search toggle (verify live facts before publishing).
- **Baseline Narrative Scene Formula**: `[Subject] + [Action] + [Location/context] + [Composition] + [Style/specs]`
- **Baseline Photographer's Brief (Photorealism)**: Specify camera, lens, film stock, named light sources, visible natural physical imperfections (pores, fabric weave, creases), and tight `Avoid: airbrushed skin, HDR, CGI sheen, stock-photo posing.`
- **Optics & Medium Transfer**: From one approved `50mm` anchor shot, shift focal length (`"24mm low-angle wide"` / `"85mm shallow-depth close-up"`) or medium (`"editorial risograph screenprint"`) independently while locking subject likeness and wardrobe via an explicit keep clause (worked examples in [references/nano-banana.md](references/nano-banana.md)).

---

## Universal Prompting Craft (Shared Across Backends)

1. **Define the result & visible details**: State subject, intended artifact (orthographic turnaround, candid photo, ad, slide, UI mockup, diagram, die-cut sticker), composition, aspect ratio, placement rules, materials, colors, and medium. Write `"photorealistic"` or `"real photograph"` explicitly for photo realism; treat camera/lens specs as visual cues rather than exact optical simulation. For wide, cinematic, low-light, rainy, or neon scenes, specify scale, atmosphere, and color instead of bare mood adjectives. Name **every active light source** (`"lit only by the amber lamp; no ceiling lights"`) to stop phantom illumination.
2. **Specify people and actions**: Call out body framing (`"full body visible, feet included"`), **relative scale**, gaze direction, and physical contact (`"hands naturally gripping the handlebars"`).
3. **Specify exact text & brand colors**: Wrap every required string (headlines, labels, dieline panels, translations) in double quotes in its target display language; state role, placement, typography, and count (`"appear exactly once"`), spell unusual brand names letter by letter when needed, use exact **HEX codes** (`#1626C7`) rather than vague color adjectives, and close with `"No extra text, no watermarks, no unrelated logos."`
4. **Favor positive framing**: Describe what should exist (`"empty cobblestone street"`, `"isolated on a transparent background"` while omitting competing backdrop nouns like floor/table/plinth). Reserve negatives for clean exclusions (`"no logos, no watermarks, no extra text"`), short photorealism `Avoid:` lists, and explicit removals (`"remove the mug"`, `"Remove all drawn marks"`).
5. **Target one unambiguous element & separate changes from constraints**: Pick the lightest edit control that fits (prompt → `markup`/sketch annotation → pixel-locked mask → post-composite). Identify the target unambiguously by **position** (`"the pendant lamp on the left"`), **reference number** (`"image 2"`), or **colored annotation** (`"circled in red"`), and escalate to a mask whenever surrounding pixels must stay locked. State `"change/replace ONLY X"` and list every preserved element (**identity, geometry, layout, lighting, labels, saturation, contrast, arrows, camera angle, surrounding objects**), closing with `"Change nothing else."`
6. **Assign numbered roles to references**: Label each reference input (`Image 1`, `Image 2`, ...) by purpose (subject, style, clothing, background), declare **what not to copy** (`"ignore its studio backdrop and lighting"`), and describe **how elements combine and move**.
7. **Pair tool switches & Master → branch → upscale**: Whenever the API/tool provides dedicated switches (`background="transparent"`, `output_format="svg"`/`"gif"`, Transparent PNG, Multi-layer PNG, Layered SVG, Web Search, Upscaling), enable the switch **and** reinforce it explicitly in the prompt. Iterate at `1K–2K` with one narrow change per turn (repeating critical preservation constraints whenever drift appears), branch variants in **1–2 hops** directly from the sharpest approved master rather than deep edit chains, and upscale locked hero finals to `4K`/`8K` last.

---

## Pre-Delivery Checklist

Verify every applicable item before replying:

- [ ] Written as a **cohesive narrative scene** (or clean labeled sections `Scene`/`Subject`/`Details`/`Constraints` for multi-requirement specs) with explicit intended artifact, concrete light sources, visible materials, framing, and composition.
- [ ] Every visible text string (**headlines, labels, dieline panels, translations**) is verbatim-quoted with its role, placement, style, and count (`"exactly once"` / `"no extra text"`), and brand colors use exact **HEX codes** (`#1626C7`) rather than vague adjectives.
- [ ] Every **edit, restyle, or localization** separates the single target change (`"ONLY X"`) and ends with an explicit preservation / **keep clause**; any drawn markup/sketch includes a removal instruction.
- [ ] Multi-reference prompts label every input image by number, role, **what not to copy**, and how elements combine.
- [ ] Tool/API settings (endpoint, model/output mode, resolution/size, aspect ratio, `quality` + `complexity` or `thinking level`, grounding) are paired with the prompt and obey all hard constraints (GPT-Image-2.6: `size` multiples of 16 within `1:3–3:1`, omit `input_fidelity`/`reasoning.summary`, omit `mask` with `markup`, omit `stream`/`partial_images`/`output_compression` for `svg`/`gif`; Nano Banana 3: keep source aspect ratio & `high` thinking for aligned layers, base `<= 2K` for masks).
- [ ] Transparent assets pair `background="transparent"` / Transparent PNG mode with explicit prompt transparency instructions (**no checkerboard/backdrop**, zero backdrop nouns).
