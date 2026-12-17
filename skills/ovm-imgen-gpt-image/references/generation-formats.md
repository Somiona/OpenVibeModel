# Generation Workflows & Format Patterns

## 1. Tuning `complexity` vs. `quality`

- **Open-ended composition** (prompt names scene/medium but leaves layout, uniforms, or lettering placement open) → keep default `complexity="high"` so the model plans foreground/background hierarchy cleanly.
- **Fully specified design** (layout, text placement, and style already pinned down) → higher `complexity` yields diminishing returns; test `medium` or `low` for speed.
- **Small lettering, dense labels, footnotes, or fine texture** → raise `quality` (`medium` → `high` → `xhigh`/`max`) while holding `complexity` fixed.

---

## 2. SVG Vector Output (`output_format="svg"`)

Use for scalable, path-editable logos and icons on `POST /v1/images/generations`.

**Required API params**: `output_format="svg"`, `n=1`, optional `background="transparent"`. Omit `stream`, `partial_images`, and `output_compression`. Decode `data[0].b64_json` as UTF-8 XML and save as `.svg`.

**Reusable logo prompt pattern**:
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

---

## 3. Looping Animated GIF (`output_format="gif"`)

Supported on `POST /v1/images/generations` and `POST /v1/images/edits` (attach still reference images on edits to guide character/scene).

**API params**:
- `output_format="gif"`
- `frame_count`: `2–16` (default `9`)
- `frame_duration_ms`: `20–2000` ms per frame, rounded to 10 ms (default `200`; e.g., `9 × 200 ms = 1.8 s`)
- `size`: `auto` or multiples of 16 (e.g., `512x512`). Frame count × dimensions × `n` must stay within pixel budget.
- Omit `stream`, `partial_images`, and `output_compression`.

**Prompt rules for smooth loops**:
1. Define a **clear starting pose** that the subject explicitly **returns to** at the end of the cycle.
2. Specify **camera motion explicitly** (`"Keep the camera still"` or defined movement).
3. Lock prop continuity (`"Keep the lantern in its hands"`) and close with `"Make the motion loop smoothly."`

> *Example*: `"A little monkey in an olive-green hooded coat stands in a snowy pine forest at dusk. A wooden cabin glows in the background. The monkey holds a glowing amber paper lantern at chest height, slowly lifts it, looks up and blinks, then lowers it back to its starting pose. Keep the lantern in its hands and the camera still. Make the motion loop smoothly."`

---

## 4. Photorealism & Historical Context

- **Candid photorealism** (`size="1024x1536"`, `quality="medium"`): Explicitly request `"photorealistic candid photograph"`, describe natural imperfection (`"weathered skin with visible wrinkles, pores, and sun texture"`, `"worn materials"`), specify lens/film cues (`"35mm film photograph, medium close-up at eye level, 50mm lens, soft coastal daylight, subtle film grain"`), and close with `"No glamorization, no heavy retouching."`
- **Historical / real-world context**: Name exact **place and date** (e.g., `"Bethel, New York on August 16, 1969"`) plus `"period-accurate clothing, staging, and environment"`. Remind user to inspect clothing and staging for historical accuracy.

---

## 5. Exact Text, Ads, Cards & Collectible Merchandise

- **Campaign ads**: Quote exact tagline, specify occurrence count (`"Render the tagline exactly once, clearly and legibly, integrated into the ad layout"`), and forbid stray branding (`"No extra text, no watermarks, no unrelated logos"`).
- **Holiday cards & collectible merchandise**: Use labeled sections (`Scene` / `Concept`, `Mood`, `Style`, `Constraints`, `Include ONLY this text (verbatim): "..."`). Include original/non-infringing constraints (`Original artwork/design only`, `No trademarks`, `No watermarks`, `No logos`). For 3D pop-up/photographed cards or blister packaging, specify paper layers, fibers, folds, plastic/painted-metal textures, and print clarity.

---

## 6. Diagrams, Scientific Visuals, Slides, UI Previews & Comics

- **Process infographics**: Name the exact system/process, audience, and step sequence (`from bean basket, to grinding, to scale, water tank, boiler...`). Verify factual relationships and labels after generation.
- **Scientific & educational visuals** (`size="1536x1024"`, `quality="high"`): Write like an **instructional design brief** — target grade/audience, lesson objective, flat consistent icon system, clear connecting arrows, explicit list of every required molecule/label, white space for quick scanning, and `"Avoid tiny text, extra decoration, or clutter."`
- **Slides, diagrams & charts** (`size="1536x864"`, `quality="high"`): Write like an **artifact spec** — exact deliverable (`pitch-deck slide`), title, background & font (`Inter`), every **real number, axis range, and footnote** inline in the prompt, plus `"Avoid clip art, stock photography, gradients, shadows, decorative elements."` Remind user to verify every number and check for unrequested percentages.
- **UI / app previews** (`size="1024x1536"`, `quality="medium"`): Describe the interface as a **real, shipped product** — concrete layout sections, header, list items with thumbnails/categories, color hierarchy, and device frame (`"Place the UI mockup in an iPhone frame"`), using production UI terminology rather than concept-art language.
- **Comic strips** (`size="1024x1536"`, `quality="medium"`): Define panel count, orientation (`vertical comic-style reel with 4 panels`), and one concrete, action-focused visual beat per numbered panel (`Panel 1:` … `Panel 4:`).
