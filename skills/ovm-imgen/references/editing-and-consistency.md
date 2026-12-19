# Precision Editing, Multi-Reference & Multi-Turn Consistency

**Contents**: [1. Control Escalation Ladder](#1-control-escalation-ladder) · [2. Surgical Prompt-Only Edits](#2-surgical-prompt-only-edits) · [3. Markup & Sketch Annotations](#3-markup--sketch-annotations) · [4. Mask Edits](#4-mask-edits) · [5. Transparent Cutouts & Identity-Preserving Try-On](#5-transparent-cutouts--identity-preserving-try-on) · [6. Multi-Reference Compositing, Style Transfer, Translation & Paint-Over](#6-multi-reference-compositing-style-transfer-translation--paint-over) · [7. Multi-Turn Sessions & Character Consistency](#7-multi-turn-sessions--character-consistency)

> Applies to both **GPT-Image-2.6** (`POST /v1/images/edits` / `client.images.edit`, always **omit `input_fidelity`**, consider starting targeted single-detail edits with `complexity="low"` to minimize unintended drift in surrounding regions) and **Nano Banana 3**. Backend-specific parameters are marked inline.

---

## 1. Control Escalation Ladder

Pick the **lightest control that locks the untouched image cleanly**:

1. **Prompt-only edit**: Color, material, finish swap, single-object removal, or lighting/season shift with an unambiguous target.
2. **Markup / sketch annotation**: Visual pointing, spatial repositioning, or multi-object swaps without painting a pixel mask.
3. **Mask edit**: Surrounding faces, products, layouts, or framing must remain strictly pixel-locked.
4. **Post-composite**: When a region must remain **mathematically pixel-identical**, composite the approved edit back into the original image in post-processing rather than relying on generation alone.

---

## 2. Surgical Prompt-Only Edits

**Formula**: `[Change ONLY X] + [Unambiguous target] + [Material/HEX/form details] + [Explicit keep clause]`

Target one unambiguous element by **position** (`"the pendant lamp on the left"`), **reference number** (`"image 2"`), or **colored annotation** (`"circled in red"`). Escalate to a mask whenever surrounding pixels must stay locked.

- **Material & HEX finish swap**:
  > `"Reupholster the cobalt sofa in this Milanese design gallery in warm terracotta bouclé (#C86D49) and swap the green marble plinth for honed travertine. Keep the amber Murano glass lamp, glass vessels, terrazzo floor, daylight, and camera angle identical. Change nothing else."`
- **Single-object swap**:
  > `"In this room photo, replace ONLY the white chairs with chairs made of wood. Preserve camera angle, room lighting, floor shadows, and surrounding objects. Keep all other aspects of the image unchanged. Photorealistic contact shadows and fabric texture."`
- **Object removal**:
  > `"Remove the flower from man's hand. Do not change anything else."`

---

## 3. Markup & Sketch Annotations

### GPT-Image-2.6 `markup` parameter

- **API rules**: Send `image` (base photo) + `markup` (transparent PNG overlay with the **exact same pixel dimensions** as `image[0]`). `markup` applies **only to `image[0]`** (additional images act as references). **Omit `mask`** whenever `markup` is provided; omit `input_fidelity`. Typical settings: `quality="medium"`, `complexity="low"`, `size="auto"`, `output_format="png"`.
- **Prompt pattern**:
```text
[Action] the [target object] inside the [colored shape, e.g., red circle] to [new material/color/form].
Keep [preserved object details] and the rest of the [scene] unchanged.
Remove the [colored shape] from the finished photo.
```
- *Example*: `"Recolor the striped vase inside the red circle to solid cobalt blue ceramic. Keep its shape, the dried stems, and the rest of the kitchen unchanged. Remove the red circle from the finished photo."`

### Nano Banana 3 sketch annotations

- **Formula**: `[Annotated image] + [Meaning of each colored mark] + [Remove all marks] + [Keep clause]`
- Assign a distinct color/shape per action (`dashed blue circle` + `blue arrow` = move destination, `red circle` = select/replace, callout = note) and always end with `"Remove all drawn marks"`.
- *Example*: `"Move the cognac leather tubular-chrome lounge chair inside the dashed blue circle across to the sunlit window where the blue arrow points, angled inward toward the coffee table. Replace the wooden cube circled in red with an arched brushed-chrome floor lamp. Remove all drawn marks and match the room's daylight and shadows. Keep the walls, window frames, rug, and camera angle identical."`

---

## 4. Mask Edits

Best when surrounding faces, products, or layouts must remain pixel-locked (Nano Banana 3 native mask edit; on GPT-Image-2.6 use `mask` only when `markup` is omitted).

- **Formula**: `[Base image] + [Same-size mask] + [Product/subject reference] + [What fills the masked area] + [Keep clause]`
- *Example*: `"Replace only the masked jeans with the pleated black wool midi skirt from image 2. Keep the leather trench coat, pose, and concrete steps locked."`
- **Critical mask rules**:
  - Expand the mask slightly **past the entire old object plus its full cast shadow and reflection** so no hem, fringe, or shadow remnant survives.
  - Keep base image **`<= 2K`** for mask edits (Nano Banana 3); upscale afterward if needed.
  - **Fast mask generation trick** (Nano Banana 3): Run a `1K`, `minimal`-thinking draft pass to output a black-and-white silhouette mask (or transparent extraction), then use or invert that silhouette instead of hand-painting.

---

## 5. Transparent Cutouts & Identity-Preserving Try-On

### Transparent product cutouts (GPT-Image-2.6 edit)

- **API rules**: Set `background="transparent"` and `output_format="png"` (or `webp`; omit `output_compression` for PNG). Verify real decoded alpha (a drawn checkerboard is **not** transparency). **Repeat** the transparent background requirement on every follow-up edit.
```text
Extract the [product] from the input image and isolate it on a fully transparent background.
Output: centered product, crisp silhouette, no halos/fringing.
Preserve product geometry and label legibility exactly.
Add only light polishing. Do not add a solid backdrop, checkerboard, scenery, or shadow.
Do not restyle the product; remove the background and preserve clean alpha transparency.
```

### Identity-preserving garment swap & scene insertion

- **Clothing swap (`Image 1` = person, `Image 2..N` = garment references)**:
  - Lock likeness explicitly: `"Do not change her face, facial features, skin tone, body shape, pose, or identity in any way. Preserve her exact likeness, expression, hairstyle, and proportions."`
  - Constrain garment fit: `"Replace only the clothing, fitting the garments naturally to her existing pose and body geometry with realistic fabric behavior. Match lighting, shadows, and color temperature to the original photo."`
  - Lock exclusions: `"Do not change the background, camera angle, framing, or image quality, and do not add accessories, text, logos, or watermarks."`
- **Scene insertion**: Name exact facial features/proportions to keep, specify body framing, gaze, wardrobe wear, physical action, location, time of day, and authentic lighting (`"real photograph someone could have taken; avoid cinematic lighting, dramatic color grading, or stylized composition"`).

---

## 6. Multi-Reference Compositing, Style Transfer, Translation & Paint-Over

### Role-labeled multi-reference map (explicitly state what NOT to borrow)

```text
Image 1 (Base scene): use room geometry, window light, and camera angle only.
Image 2 (Product / subject): use the ceramic bottle shape and label graphics only; ignore its studio backdrop and lighting.
Image 3 (Palette / material): match the terracotta #C86D49 finish only.
```

- **Simple composite**: `"Place the dog from the second image into the setting of image 1, right next to the woman, use the same style of lighting, composition and background. Do not change anything else."`
- **Style transfer (`Image 1` = style reference)**: Assign `Image 1` strictly to palette/texture/medium and specify the new subject and clean background: `"Use the same style from the input image and generate a man riding a motorcycle on a white background."`
- **Layout-preserving translation** (`quality="high"` on GPT-Image-2.6 / `high` thinking on Nano Banana 3): `"Translate the text in the infographic to [Target Language]. Do not change any other aspect of the image."` Remind the user to **verify every translated term** and catch any leftover source-language labels.
- **Sketch or 3D clay blockout → Paint-Over**:
  - Single sketch to render: `"Turn this drawing into a photorealistic image. Preserve the exact layout, proportions, and perspective. Choose realistic materials and lighting consistent with the sketch intent. Do not add new elements or text."`
  - **3D ortho clay render + concept art Paint-Over** (for 3D modeling reference turnaround): Assign `Image 1` strictly as geometry/proportion/pose/ground-line lock (`"Preserve the exact orthographic front/side/back silhouettes, head-to-body ratio, limb placement, and horizontal landmark alignment of Image 1"`) and `Image 2` strictly as identity/palette/markings/costume/material source (`"Transfer only the character identity, markings, color hierarchy, and outfit/surface details from Image 2; ignore Image 2's dynamic pose and perspective"`).

---

## 7. Multi-Turn Sessions & Character Consistency

Nano Banana 3 maintains room geometry, product proportions, brand palettes, and talent likeness across long sessions when each turn stays disciplined; GPT-Image-2.6 likewise stays sharpest when passing the previous approved output with one condition per turn.

### Formula per turn

`[One clear incremental addition or revision] + [Exact keep clause locking architecture, camera, and prior edits]`

- **Chained build-out pattern** (e.g., empty room → finished styled interior across 6–8 turns, or lighting/season progression such as `"Make it look like a winter evening with snowfall."`):
  - Isolate **one change per turn** (fixtures → shelving → seating → lighting fixtures → finish swap → morning styling → evening lighting). **This keeps earlier details crisp and makes client rollbacks clean.**
  - Repeat a consistent keep clause every turn (`"Keep the exact camera angle, window frames, walls, and all previously placed fixtures identical. Change nothing else."`), restating critical preservation constraints whenever earlier details start to drift.
- **Recurring character anchor pattern**:
  1. **Turn 1 (Character anchor)**: Use labeled sections (`Character`, `Theme`, `Style`, `Constraints`) on a clean plain background so proportions, outfit, and palette are unambiguous.
  2. **Turn 2+ (Continue scenes / variants)**: Pass the approved anchor image and include an explicit **`Character Consistency`** section repeating defining traits (`Same green hooded tunic`, `Same facial features, proportions, and color palette`, `Do not redesign the character`) alongside the new `Scene` and `Style`.
  3. **Vary people naturally across turns**: When reusing talent across multiple shots, vary pose and head angle slightly while describing how the new scene's light bounces on skin, hair, and eyes so they never look pasted in.

### Branching vs. deep chaining

- Once you reach a sharp approved **master** (`1K–2K`), branch colorways, angles, outfits, or campaign assets in **1–2 hops directly from that master** instead of stacking long sequential edit chains (which gradually soften fine detail).
- Upscale to `4K`/`8K` only on locked finals (**lock-then-upscale**).

### Spark-to-brand expansion

Start with two lightweight anchors—a tactile **mood/material spark** (materials + HEX accents) plus a **locked master brand mark**—then branch in 1–2 hops across posters, flat packaging dielines, retail signage, and coordinated product lines while keeping the mark and palette locked.
