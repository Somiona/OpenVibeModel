---
name: ovm-imgen-gpt-image
description: GPT-Image-2.6（Flare & Sunburst）生图提示词工程与 API 参数配置，覆盖文生图、写实摄影、SVG 矢量、循环 GIF、UI/信息图、markup 标注局部改图、透明抠图、多图参考融合与多轮角色一致性（写 GPT-Image-2.6 提示词, gpt-image-2.6 prompt, Flare/Sunburst 生图/改图/GIF/SVG）。
---

# GPT-Image-2.6 Prompting

Craft copy-ready prompts and exact OpenAI Images API parameters for **GPT-Image-2.6** (`gpt-image-2.6-flare` and `gpt-image-2.6-sunburst`), grounded in the official OpenAI prompting guide. Deliver the prompt and API settings by default; invoke an image API or tool only when the user asks to run generation.

## Workflow

Follow these steps in order. A step is complete only when its completion criterion holds.

### 1. Classify the task, select model & parameters, and load references

Identify the task branch(es), choose `model`, `quality`, `complexity`, `size`, `background`, and `output_format` from [Model & Parameter Matrix](#model--parameter-matrix), and read only the reference file(s) matching the active branch:

- **Generation workflows**: complexity comparison, SVG logos, looping GIFs, photorealism, exact text/ads/cards/merch, infographics/scientific diagrams, slides/charts, UI previews, comics, historical scenes → read [`references/generation-formats.md`](references/generation-formats.md).
- **Editing & multi-turn workflows**: `markup` overlay edits, transparent product cutouts, identity-preserving clothing/scene insertion, multi-reference compositing, style transfer, layout-preserving translation, sketch-to-render, surgical object swap/removal, multi-turn character consistency → read [`references/editing-and-multiturn.md`](references/editing-and-multiturn.md).
- **Migration, tuning, or debugging**: migrating from GPT-Image-2 / 2.5, A/B comparing Flare vs. Sunburst, tuning `quality` vs. `complexity`, or fixing output defects → read [`references/tuning-and-qa.md`](references/tuning-and-qa.md).

If critical requirements are missing and would force guessing (e.g., exact verbatim copy, data values for a slide/chart, target dimensions, or reference image roles), ask brief clarifying questions first. Otherwise proceed with clear defaults and note assumptions.

**Done when**: Branch(es) classified, matching reference file(s) read, and API parameters selected.

### 2. Draft the prompt

Apply the [Prompting Fundamentals](#prompting-fundamentals) together with any loaded branch template.

- Write visual, structural, and constraint instructions in **English** by default (cleanest model adherence), unless the user requests another prompt language.
- Keep **verbatim rendered text** (headlines, labels, translations, packaging copy) in its target display language inside double quotes.
- Pick the most maintainable structure for the task: concise paragraphs for simple scenes, or labeled sections (`Scene`, `Character`, `Style`, `Constraints`) for complex/multi-turn specs.

**Done when**: Prompt defines result, visible details, exact text (if any), reference roles (if any), and explicit preservation constraints.

### 3. Verify and deliver

Check every applicable item in [Pre-Delivery Checklist](#pre-delivery-checklist). Fix gaps, then output:

1. **Prompt**: Clean, copy-ready prompt block.
2. **Recommended API Parameters**: `endpoint` (`/v1/images/generations` or `/v1/images/edits`), `model`, `size`, `quality`, `complexity`, `background`, `output_format`, plus `markup` / `frame_count` / `frame_duration_ms` / reference image mapping when applicable.
3. **Post-Generation Checks** (brief, tailored): exact verification points (e.g., alpha channel, spelling, factual labels, untouched regions).

**Done when**: Every checklist item passes and prompt + API parameters are delivered.

---

## Model & Parameter Matrix

### Choose a model

| Model ID | Best for | Migration / test rule |
|---|---|---|
| `gpt-image-2.6-flare` | Workflows where **response time** matters most | Start here if GPT-Image-2 already meets quality or migrating from `2.5 Flare`. Also benchmark Flare after Sunburst succeeds to save latency/cost. |
| `gpt-image-2.6-sunburst` | Workflows requiring **high detail, complex layout, or precise edit accuracy** | Start here if GPT-Image-2 falls short on complex tasks or migrating from `2.5 Sunburst`. |

### API request parameters

| Parameter | Allowed values | Guidance |
|---|---|---|
| `quality` | `auto`, `low`, `medium`, `high`, `xhigh`, `max` | Controls **rendered visual detail** (textures, small text, legends, footnotes). Use `high`+ for dense diagrams, slides, translations, or small copy. |
| `complexity` | `low`, `medium`, `high` (omitted → **`high`** on both models) | Controls **pre-render planning**. Keep default `high` for open-ended compositions or complex layouts; use `low` for targeted single-detail edits or fully specified layouts. |
| `size` | `auto`; `1024x1024`, `1536x1024`, `1024x1536`; or custom `WxH` | Custom sizes must use **multiples of 16** for both dimensions and an aspect ratio from **1:3 to 3:1** (e.g., `1536x864` for 16:9 slides, `512x512` for GIFs). |
| `background` | `auto`, `opaque`, `transparent` | Supported for PNG, WebP, and SVG. Pair `background="transparent"` with explicit prompt wording. |
| `output_format` | `png`, `jpeg`, `webp` (all); `svg` (generations, `n=1`); `gif` (generations & edits) | `output_compression` is valid **only** for JPEG and WebP. |
| `markup` | Transparent PNG overlay (edits only) | Must match `image[0]` pixel dimensions exactly. Applies only to `image[0]`. |

**Hard API constraints for GPT-Image-2.6**:
- Omit `input_fidelity` on image edits.
- Omit `reasoning.summary` (unsupported).
- Omit `mask` when sending `markup`.
- Omit `stream`, `partial_images`, and `output_compression` when `output_format` is `svg` or `gif`.
- Tune **one parameter at a time**: vary `complexity` with `quality` fixed for layout planning; vary `quality` with `complexity` fixed for text/texture legibility.

---

## Prompting Fundamentals

1. **Define the result**: State subject, intended artifact (product photo, ad, slide, UI mockup, diagram), composition, aspect ratio, and placement rules. Use labeled sections (`Scene`, `Subject`, `Details`, `Constraints`) for multi-requirement specs.
2. **Describe visible details**: Specify materials, lighting, colors, and medium. Write `"photorealistic"` or `"real photograph"` explicitly for photo realism; treat camera/lens specs as visual cues rather than exact optical simulation. For wide, cinematic, low-light, rainy, or neon scenes, specify scale, atmosphere, and color instead of bare mood adjectives.
3. **Specify people and actions**: Call out body framing (`"full body visible, feet included"`), relative scale, gaze direction, and physical contact (`"hands naturally gripping the handlebars"`).
4. **Specify exact text**: Wrap required wording in quotes, state placement, typography, and count (`"appear exactly once"`), spell unusual brand names letter by letter when needed, and close with `"No extra text, no watermarks, no unrelated logos."`
5. **Separate changes from constraints**: On edits, state `"change/replace ONLY X"` and list every preserved element (identity, geometry, layout, lighting, labels, saturation, contrast, arrows, camera angle, surrounding objects).
6. **Assign roles to references**: Number each reference input by purpose (subject, style, clothing, background) and describe how elements combine and move.
7. **Iterate deliberately**: Pass each approved output into the next edit with **one narrow change**, repeating critical preservation constraints whenever drift appears.

---

## Pre-Delivery Checklist

Verify every applicable item before replying:

- [ ] Intended artifact, composition, visible materials/lighting, and framing are explicit.
- [ ] Every required text string is verbatim-quoted with position, style, and count (`"exactly once"` / `"no extra text"`).
- [ ] Every edit separates the single change (`"ONLY X"`) from explicit preservation constraints.
- [ ] Multi-reference prompts assign numbered roles to every input image.
- [ ] API parameters match GPT-Image-2.6 rules (`size` multiples of 16 within 1:3–3:1; `input_fidelity` and `reasoning.summary` omitted; `mask` omitted with `markup`; `stream`/`partial_images`/`output_compression` omitted for `svg`/`gif`).
- [ ] Transparent assets pair `background="transparent"` with explicit prompt transparency instructions (no checkerboard/backdrop).
