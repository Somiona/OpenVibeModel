# GPT-Image-2.6 (`Flare` & `Sunburst`) Reference

**Contents**: [1. Model & Parameter Matrix](#1-model--parameter-matrix) · [2. Tuning `complexity` vs. `quality`](#2-tuning-complexity-vs-quality) · [3. Generation Format Patterns](#3-generation-format-patterns) · [4. Migration & Benchmarking](#4-migration--benchmarking-gpt-image-225--26) · [5. Result QA & Troubleshooting](#5-result-qa--troubleshooting)

> For markup edits, transparent cutouts, multi-reference compositing, and multi-turn character consistency, also load `references/editing-and-consistency.md` from `SKILL.md`.

---

## 1. Model & Parameter Matrix

### Choose a model

| Model ID | Best for | Migration / test rule |
| :--- | :--- | :--- |
| `gpt-image-2.6-flare` | Workflows where **response time** matters most | Start here if GPT-Image-2 already meets quality or migrating from `2.5 Flare`. Also benchmark Flare after Sunburst succeeds to save latency/cost. |
| `gpt-image-2.6-sunburst` | Workflows requiring **high detail, complex layout, or precise edit accuracy** | Start here if GPT-Image-2 falls short on complex tasks or migrating from `2.5 Sunburst`. |

### OpenAI Images API parameters (`POST /v1/images/generations` & `POST /v1/images/edits` / `client.images.edit`)

Always report the exact `endpoint` (`/v1/images/generations` or `/v1/images/edits`) alongside the parameters below.

| Parameter | Allowed values | Guidance |
| :--- | :--- | :--- |
| `quality` | `auto`, `low`, `medium`, `high`, `xhigh`, `max` | Controls **rendered visual detail** (textures, small text, legends, footnotes). Use `high`+ for dense diagrams, slides, translations, or small copy. |
| `complexity` | `low`, `medium`, `high` (omitted → **`high`** on both models) | Controls **pre-render planning**. Keep default `high` for open-ended compositions or complex layouts; use `low` for targeted single-detail edits or fully specified layouts. |
| `size` | `auto`; `1024x1024`, `1536x1024`, `1024x1536`; or custom `WxH` | Custom sizes must use **multiples of 16** for both dimensions and an aspect ratio from **1:3 to 3:1** (e.g., `1536x864` for 16:9 slides, `512x512` for GIFs). |
| `background` | `auto`, `opaque`, `transparent` | Supported for PNG, WebP, and SVG. Pair `background="transparent"` with explicit prompt wording (no checkerboard/backdrop). |
| `output_format` | `png`, `jpeg`, `webp` (all); `svg` (generations, `n=1`); `gif` (generations & edits) | `output_compression` is valid **only** for JPEG and WebP. |
| `markup` | Transparent PNG overlay (edits only) | Must match `image[0]` pixel dimensions exactly. Applies only to `image[0]`. |

### Hard API constraints for GPT-Image-2.6

- **Omit `input_fidelity`** on image edits.
- **Omit `reasoning.summary`** (unsupported).
- **Omit `mask`** whenever `markup` is sent.
- **Omit `stream`, `partial_images`, and `output_compression`** when `output_format` is `svg` or `gif`.
- **Tune one knob at a time**: vary `complexity` with `quality` fixed for layout planning; vary `quality` with `complexity` fixed for text/texture legibility.

---

## 2. Tuning `complexity` vs. `quality`

- **Open-ended composition** (prompt names scene/medium but leaves layout, uniforms, or lettering placement open) → keep default `complexity="high"` so the model plans foreground/background hierarchy cleanly.
- **Fully specified design** (layout, text placement, and style already pinned down) → higher `complexity` yields diminishing returns; test `medium` or `low` for speed.
- **Small lettering, dense labels, footnotes, or fine texture** → raise `quality` (`medium` → `high` → `xhigh`/`max`) while holding `complexity` fixed.

---

## 3. Generation Format Patterns

### 3.1 SVG Vector Output (`output_format="svg"`)

Use for scalable, path-editable logos and icons on `POST /v1/images/generations`.

- **Required API params**: `output_format="svg"`, `n=1`, optional `background="transparent"`. Omit `stream`, `partial_images`, and `output_compression`. Decode `data[0].b64_json` as UTF-8 XML and save as `.svg`.
- **Reusable logo prompt pattern**:
```text
Create an original, non-infringing logo for [Brand], a [business description].
The logo should feel [tone: warm, simple, timeless]. Use clean, vector-like shapes,
a strong silhouette, and balanced negative space.
Favor simplicity over detail so it reads clearly at small and large sizes.
Flat design, minimal strokes, no gradients unless essential.
Fully transparent background. Deliver a single centered logo with generous padding,
clean alpha edges, and no solid backdrop, scenery, checkerboard, or watermark.
```
*(For multiple raster logo candidates instead of SVG, switch to `output_format="png"`, `background="transparent"`, and increase `n`, e.g., `n=4`.)*

### 3.2 Looping Animated GIF (`output_format="gif"`)

Supported on `POST /v1/images/generations` and `POST /v1/images/edits` (attach still reference images on edits to guide character/scene).

- **API params**: `output_format="gif"`; `frame_count`: `2–16` (default `9`); `frame_duration_ms`: `20–2000` ms per frame, rounded to 10 ms (default `200`, e.g. `9 × 200 ms = 1.8 s`); `size`: `auto` or multiples of 16 (e.g., `512x512`; `frame_count × W × H × n` must stay within pixel budget). Omit `stream`, `partial_images`, and `output_compression`.
- **Smooth-loop prompt rules**:
  1. Define a **clear starting pose** that the subject explicitly **returns to** at the end of the cycle.
  2. Specify **camera motion explicitly** (`"Keep the camera still"` or defined movement).
  3. Lock prop continuity (`"Keep the lantern in its hands"`) and close with `"Make the motion loop smoothly."`
- *Example*: `"A little monkey in an olive-green hooded coat stands in a snowy pine forest at dusk. A wooden cabin glows in the background. The monkey holds a glowing amber paper lantern at chest height, slowly lifts it, looks up and blinks, then lowers it back to its starting pose. Keep the lantern in its hands and the camera still. Make the motion loop smoothly."`

### 3.3 Photorealism & Historical Context

- **Candid photorealism** (`size="1024x1536"`, `quality="medium"`): Explicitly request `"photorealistic candid photograph"` or `"real photograph"`; treat camera/lens specs as visual cues rather than exact optical simulation; describe natural imperfection (`"weathered skin with visible wrinkles, pores, and sun texture"`, `"worn materials"`), lens/film cues (`"35mm film photograph, medium close-up at eye level, 50mm lens, soft coastal daylight, subtle film grain"`), and close with `"No glamorization, no heavy retouching."` For wide, cinematic, low-light, rainy, or neon scenes, specify scale, atmosphere, and color instead of bare mood adjectives.
- **Historical / real-world context**: Name exact **place and date** (e.g., `"Bethel, New York on August 16, 1969"`) plus `"period-accurate clothing, staging, and environment"`. Remind the user to inspect clothing and staging for historical accuracy.

### 3.4 Exact Text, Ads, Cards & Collectible Merchandise

- **Campaign ads**: Quote exact tagline, spell unusual brand names letter by letter when needed, specify occurrence count (`"Render the tagline exactly once, clearly and legibly, integrated into the ad layout"`), and forbid stray branding (`"No extra text, no watermarks, no unrelated logos"`).
- **Holiday cards & collectible merchandise**: Use labeled sections (`Scene` / `Concept`, `Mood`, `Style`, `Constraints`, `Include ONLY this text (verbatim): "..."`) with original/non-infringing constraints (`Original artwork/design only`, `No trademarks`, `No watermarks`, `No logos`). For 3D pop-up/photographed cards or blister packaging, specify paper layers, fibers, folds, plastic/painted-metal textures, and print clarity.

### 3.5 Infographics, Scientific Visuals, Slides, UI Previews & Comics

- **Process infographics**: Name the exact system/process, audience, and step sequence (`from bean basket, to grinding, to scale, water tank, boiler...`). Verify factual relationships and labels after generation.
- **Scientific & educational visuals** (`size="1536x1024"`, `quality="high"`): Write like an **instructional design brief** — target grade/audience, lesson objective, flat consistent icon system, clear connecting arrows, explicit list of every required molecule/label, white space for quick scanning, and `"Avoid tiny text, extra decoration, or clutter."`
- **Slides, diagrams & charts** (`size="1536x864"`, `quality="high"`): Write like an **artifact spec** — exact deliverable (`pitch-deck slide`), title, background & font (`Inter`), every **real number, axis range, and footnote** inline in the prompt, plus `"Avoid clip art, stock photography, gradients, shadows, decorative elements."` Remind user to verify every number and check for unrequested percentages.
- **UI / app previews** (`size="1024x1536"`, `quality="medium"`): Describe the interface as a **real, shipped product** — concrete layout sections, header, list items with thumbnails/categories, color hierarchy, and device frame (`"Place the UI mockup in an iPhone frame"`), using production UI terminology rather than concept-art language.
- **Comic strips** (`size="1024x1536"`, `quality="medium"`): Define panel count, orientation (`vertical comic-style reel with 4 panels`), and one concrete, action-focused visual beat per numbered panel (`Panel 1:` … `Panel 4:`).

---

## 4. Migration & Benchmarking (GPT-Image-2/2.5 → 2.6)

Follow a 6-step benchmark before rolling out:
1. **Save a baseline**: Gather representative prompts, references, and prior outputs covering tough edits, exact text, product geometry, and transparent assets.
2. **Match the tier first**: `2.5 Flare` or passing `GPT-Image-2` workflows → test `gpt-image-2.6-flare`. `2.5 Sunburst` or failing complex `GPT-Image-2` tasks → test `gpt-image-2.6-sunburst`.
3. **Hold variables constant**: Run the first comparison with identical prompt, references, `size`, `quality`, and `output_format`, leaving `complexity` at default (`high`).
4. **Inspect full chains**: Verify text, layout, identity, and preserved details on both intermediate and final images.
5. **Tune one knob at a time**: Adjust **either** `quality` **or** `complexity`, repeat runs, and track pass rate + latency. If Sunburst passes, test Flare on the exact same inputs to check whether Flare meets the bar faster.
6. **Roll out per workflow**: Shift traffic incrementally while monitoring latency, failure/retry rate, and cost per accepted image.

---

## 5. Result QA & Troubleshooting

### Result Verification Checklist

Check every generated/edited asset before shipping:
- Every word is legible and matches the verbatim quote; **diagram labels, numbers, and arrows are factually accurate** (watch for unrequested extra percentages on charts/slides).
- Identities, product silhouettes, **packaging labels**, and reference details survive intact.
- Edits changed **only** the requested target; saturation, contrast, camera angle, and **surrounding props stayed steady**.
- Transparent outputs actually contain alpha-transparent pixels in the decoded **PNG/WebP/SVG** (no fake checkerboard or backdrop).

### Troubleshooting Symptom → Fix Matrix

| Symptom | Likely Cause | Prompt & API Fix |
| :--- | :--- | :--- |
| **Layout/composition feels cluttered or generic on an open brief** | `complexity` set too low | Use default `complexity="high"` (or switch from `flare` to `sunburst`), holding `quality` constant. |
| **Layout is right, but small text / footnotes / textures are blurry** | `quality` too low for detail density | Raise `quality` (`medium` → `high` → `xhigh`/`max`) while keeping `complexity` fixed. |
| **Local edit altered surrounding objects or lighting** | Over-planning or missing lock list | Lower `complexity="low"`, explicitly list untouched elements (`camera angle, lighting, shadows, contrast, surrounding objects`), or guide with a `markup` overlay (omitting `mask`). For strict pixel-identical zones, composite post-edit. |
| **Markup circle/arrow remains visible in edited output** | Prompt omitted removal instruction | Explicitly end prompt with `"Remove the [red circle/marks] from the finished photo."` |
| **Transparent asset shows a white box or fake checkerboard** | Missing API flag or prompt ambiguity | Set `background="transparent"` + `output_format="png"` (or `webp`/`svg`), state `"fully transparent background, no solid backdrop, checkerboard, or shadow"`, and verify decoded alpha. Repeat transparency on follow-up edits. |
| **API rejects SVG or GIF request** | Incompatible parameters sent | Omit `stream`, `partial_images`, and `output_compression`. For SVG, set `n=1`. For GIF, keep `frame_count` in `2–16`, `frame_duration_ms` in `20–2000` (10 ms steps), and reduce `frame_count`/`size`/`n` if over pixel budget. |
| **API rejects edit or custom size** | Unsupported field or invalid dimensions | Omit `input_fidelity` and `reasoning.summary`; omit `mask` when using `markup`; ensure custom `size` uses multiples of 16 within a `1:3` to `3:1` aspect ratio. |
| **Character or style drifts across multi-turn edits** | Implicit context decayed | Pass the sharpest reference/previous image, limit each turn to one change, and repeat a labeled `Character Consistency` / preservation block verbatim. |
