# Editing & Multi-Turn Consistency Workflows

Use `POST /v1/images/edits` (`client.images.edit`). Always **omit `input_fidelity`** on GPT-Image-2.6 edits. For targeted single-detail edits, consider starting with `complexity="low"` to minimize unintended drift in surrounding regions.

---

## 1. Markup-Guided Edits (`markup` parameter)

Use when pointing visually at a specific object in `image[0]` without painting a hard pixel mask.

**API rules**:
- Send `image` (base photo) + `markup` (transparent PNG overlay with the **exact same pixel dimensions** as `image[0]`).
- `markup` applies **only to the first input image**; any additional images act as references.
- **Omit `mask`** whenever `markup` is provided.
- Typical settings: `quality="medium"`, `size="auto"`, `output_format="png"`.

**Prompt pattern**:
```text
[Action] the [target object] inside the [colored shape, e.g., red circle] to [new material/color/form].
Keep [preserved object details] and the rest of the [scene] unchanged.
Remove the [colored shape] from the finished photo.
```

> *Example*: `"Recolor the striped vase inside the red circle to solid cobalt blue ceramic. Keep its shape, the dried stems, and the rest of the kitchen unchanged. Remove the red circle from the finished photo."`

---

## 2. Transparent Product Cutouts

**API rules**: Set `background="transparent"` and `output_format="png"` (or `webp`). Omit `output_compression` for PNG. Preserve the decoded alpha channel (a drawn checkerboard is NOT transparency). On any follow-up edit, **repeat** the transparent background requirement.

**Prompt pattern**:
```text
Extract the [product] from the input image and isolate it on a fully transparent background.
Output: centered product, crisp silhouette, no halos/fringing.
Preserve product geometry and label legibility exactly.
Add only light polishing. Do not add a solid backdrop, checkerboard, scenery, or shadow.
Do not restyle the product; remove the background and preserve clean alpha transparency.
```

---

## 3. Identity Preservation, Try-On & Scene Insertion

- **Preserve identity & swap clothing** (`image 1` = person, `image 2..N` = garment references):
  - Lock identity explicitly: `"Do not change her face, facial features, skin tone, body shape, pose, or identity in any way. Preserve her exact likeness, expression, hairstyle, and proportions."`
  - Constrain the edit: `"Replace only the clothing, fitting the garments naturally to her existing pose and body geometry with realistic fabric behavior. Match lighting, shadows, and color temperature to the original photo."`
  - Lock scene & exclusions: `"Do not change the background, camera angle, framing, or image quality, and do not add accessories, text, logos, or watermarks."`
- **Insert a person into a new scene**:
  - Name exact facial features/proportions to keep, specify body framing, gaze, wardrobe wear, physical action, location, time of day, and authentic lighting (`"real photograph someone could have taken; avoid cinematic lighting, dramatic color grading, or stylized composition"`).

---

## 4. Compositing, Style Transfer, Translation & Sketch-to-Render

- **Combine references** (`image 1` = scene, `image 2` = subject to insert):
  > `"Place the dog from the second image into the setting of image 1, right next to the woman, use the same style of lighting, composition and background. Do not change anything else."`
- **Transfer visual style** (`image 1` = style reference):
  - Assign the reference strictly to palette, texture, or medium, and specify the new subject + background cleanly:
  > `"Use the same style from the input image and generate a man riding a motorcycle on a white background."`
- **Translate while preserving layout** (`quality="high"`):
  > `"Translate the text in the infographic to [Target Language]. Do not change any other aspect of the image."`
  - Remind user to verify every translated term and catch any leftover source-language labels.
- **Sketch / drawing to realistic render**:
  > `"Turn this drawing into a photorealistic image. Preserve the exact layout, proportions, and perspective. Choose realistic materials and lighting consistent with the sketch intent. Do not add new elements or text."`

---

## 5. Surgical Local Edits & Object Removal

- **Single-object swap** (e.g., room furniture):
  > `"In this room photo, replace ONLY the white chairs with chairs made of wood. Preserve camera angle, room lighting, floor shadows, and surrounding objects. Keep all other aspects of the image unchanged. Photorealistic contact shadows and fabric texture."`
- **Object removal**:
  > `"Remove the flower from man's hand. Do not change anything else."`
- **Strict pixel-identical zones**: When a region must remain mathematically pixel-identical, composite the approved edit back into the original image in post-processing rather than relying on generation alone.

---

## 6. Multi-Turn Refinement & Character Consistency

- **One condition per turn**: Pass the previous output as the next edit's input and change one variable (e.g., `"Make it look like a winter evening with snowfall."`). Restate critical preservation constraints whenever earlier details start to drift.
- **Recurring character across scenes** (e.g., storybook / comic):
  1. **Turn 1 (Character anchor)**: Use labeled sections (`Character`, `Theme`, `Style`, `Constraints`) on a plain background so proportions, outfit, and palette are unambiguous.
  2. **Turn 2+ (Continue story)**: Pass the approved character image as input and include an explicit **`Character Consistency`** section repeating defining traits (`Same green hooded tunic`, `Same facial features, proportions, and color palette`, `Do not redesign the character`) alongside the new `Scene` and `Style`.
