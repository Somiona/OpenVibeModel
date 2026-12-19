# Nano Banana 3 Reference

**Contents**: [1. Settings & Mode Matrix](#1-settings--mode-matrix) · [2. Prompt Foundations & Optics](#2-prompt-foundations--optics) · [3. Transparent Cutouts & Stickers](#3-transparent-cutouts--stickers-true-alpha-png) · [4. Multi-Layer PNG Decomposition](#4-multi-layer-png-decomposition) · [5. Layered SVG with Editable Text](#5-layered-svg-with-editable-text) · [6. Brand Control, Grounding & 8K Upscaling](#6-brand-control-grounding--8k-upscaling) · [7. Troubleshooting](#7-troubleshooting)

> For prompt edits, sketch annotations, mask edits, multi-turn sessions, and role-labeled multi-reference workflows, also load `references/editing-and-consistency.md` from `SKILL.md`.

---

## 1. Settings & Mode Matrix

| Parameter | Options | When to choose |
| :--- | :--- | :--- |
| **Inputs** | Text; multiple images (`PNG`, `JPEG`, `WEBP`, `HEIC`, `HEIF`); video (`MP4`, YouTube URL); `PDF` | Attach numbered references by role; attach media for grounded visuals. |
| **Output Mode** | Standard / Transparent PNG / Multi-layer PNG / Layered SVG | Turn on dedicated tool mode **AND** reinforce it explicitly in prompt text. |
| **Resolution** | Native `1K`, `2K`; Upscale `2K`, `4K`, `8K` | Draft and mask-edit at `1K–2K`; upscale locked hero assets to `4K`/`8K` last (no prompt needed). |
| **Aspect Ratio** | 14 presets (`1:1`, `4:5`, `16:9`, `9:16`, `21:9`, ultra-wide/tall) + custom (`2:1`) | Match final placement; keep ratio **unchanged** for cutouts, masks, and layer decomposition. |
| **Thinking Level** | `minimal` / `medium` (default) / `high` | `minimal`: fast drafts, quick 1K silhouette masks. `medium`: everyday scenes/edits. `high`: dense text, fine detail, complex layouts, curved packaging localization, aligned layer decomposition. |
| **Grounding** | Gemini world knowledge + Web Search toggle | Enable Web Search for live facts, timings/stats, or real-world visual references; verify facts before publishing. |

---

## 2. Prompt Foundations & Optics

### Narrative scene (default generation formula)

`[Subject] + [Action] + [Location/context] + [Composition] + [Style/specs]`

> `"A matte ceramic espresso cup with a thin gold rim, steam rising from fresh crema, resting solidly on a travertine counter in morning window light. Low angle, cup in the left third with clean space on the right for copy."`

### Photographer's brief (photorealism)

Specify camera, lens, film stock, named light sources, imperfect physical texture, and a tight `Avoid:` list:

> `"Shot on a medium-format 6x7 film camera, 105mm lens, warm 400-speed color negative film, natural window light. Visible skin pores, natural fabric weave, and creases. Avoid: airbrushed skin, HDR, CGI sheen, stock-photo posing."`

### Lighting, optics & medium transfer

- **Lighting & mood**: Direct lighting, surface material, and film cues together to shift campaign mood without altering the subject. Name **every** active light source (`"lit only by the amber lamp; no ceiling lights"`) to stop phantom illumination.
- **Optics & medium transfer**: From one approved `50mm` anchor shot, shift focal length (`"24mm low-angle wide"`, `"85mm shallow-depth close-up"`) or medium (`"editorial risograph screenprint"`) independently while locking likeness and wardrobe with an explicit keep clause.

---

## 3. Transparent Cutouts & Stickers (True Alpha PNG)

> All three asset workflows below (§3 Transparent Cutouts, §4 Multi-Layer PNG, §5 Layered SVG) require **pairing the dedicated output mode** in the caller/tool with explicit reinforcement in the prompt.

- **Settings**: Output mode = Transparent PNG; Aspect ratio = match source for extractions; Thinking = `medium` (or `high` for intricate hair/text).
- **Formula**: `[Subject, sticker, or extraction target] + [Isolated on a transparent background] + [Border, margin, and edges] + [Reconstruction or alignment rule]`
- **In-place catalog extraction** (pull garments/items out of a lifestyle photo):
  > `"Extract each apparel item from this candid street-style shot onto a transparent background, reconstructing hidden sections ghost-mannequin style with crisp edges and no cast shadow."`
- **Die-cut stickers**:
  > `"Die-cut matte vinyl sticker for a cloud platform: circular Swiss-grid badge in electric cobalt (#1626C7) and white with a vermilion (#FF4D00) dot, reading \"99.99% UPTIME\" and \"GLOBAL CLOUD\", surrounded by a thick even white die-cut contour. Crisp edges, generous margin on all sides, isolated on a transparent background. No cast shadow."`
- **Key rules**:
  - **Keep the background purely transparent**: State `"isolated on a transparent background"` and **omit backdrop nouns** (floor, table, studio sweep, plinth) that compete with alpha transparency.
  - **Choose shadow behavior explicitly**:
    - Clean catalog/sticker asset → `"no cast shadow"` (add shadows later in design tools).
    - Drop-in grounded asset → `"soft, semi-transparent contact shadow"` (uses full-range alpha transparency).
  - **Die-cut silhouettes**: Explicitly specify `"thick even white die-cut vinyl contour"` and `"generous margin on all sides"` to prevent clipped edges.
  - **Interior holes & occluded parts**: Call out `"keep space inside handles transparent"` or `"reconstruct hidden sections ghost-mannequin style"` for worn garments.

---

## 4. Multi-Layer PNG Decomposition

Split a composite scene or finished ad into a cleanly inpainted background plate plus aligned transparent foreground layers (for ad re-layout or 2.5D parallax animation).

- **Settings**: Output mode = Multi-layer PNG; Aspect ratio = **unchanged from source**; Thinking = **`high`** (mandatory for coordinate alignment—lower thinking can return enlarged, centered cutouts).
- **Formula**: `[Decompose this image] + [Clean inpainted background] + [Named object or depth layers] + [Rebuild hidden parts] + [Preserve positions]`
- **Ad remix / marketing re-composition**:
  > `"Decompose this 16:9 poster into 4 aligned layers on the original canvas: Layer 1 clean inpainted warm plaster wall with the diagonal window shadow; Layer 2 transparent PNG of ONLY the giant bold \"MOTION\" headline with the hidden middle letters \"O\", \"T\", and \"I\" fully restored behind the shoe; Layer 3 transparent PNG of ONLY the floating sculptural running shoe; Layer 4 transparent PNG of the corner metadata text. Keep every layer at its exact original position and size."`
- **2.5D parallax (gaming / film / animation)**:
  > `"Decompose this 16:9 adventure-game key art into 4 aligned depth layers for 2.5D parallax: Layer 1 clean inpainted golden sky, mountains, and valley with the bridge, traveler, and pine trees removed; Layer 2 transparent PNG of ONLY the ancient sandstone viaduct with the hidden stone arch behind the traveler reconstructed; Layer 3 transparent PNG of ONLY the traveler in the orange cloak and mossy cliff ledge; Layer 4 transparent PNG of ONLY the right-edge foreground pine tree and ferns. Keep exact original positions and scale."`
- **Key rules**:
  - **Name every object or depth plane**: Unnamed items remain baked into the background. Group small co-moving props explicitly (`"traveler and mossy cliff ledge as one layer"`).
  - **Prefix isolated layers with `"transparent PNG of ONLY ..."`** to prevent bleed between layers.
  - **Spell out hidden-area reconstruction**: Explicitly name occluded letters or architectural geometry to rebuild (`"hidden middle letters 'O', 'T', and 'I' fully restored"`).
  - **Lock canvas geometry**: Always close with `"Keep every layer at its exact original position and size"` and preserve the original aspect ratio.

---

## 5. Layered SVG with Editable Text

Generate or rebuild ads, posters, and slides as an SVG with live editable vector text layers and movable image plates.

- **Settings**: Output mode = Layered SVG; Thinking = `medium` or `high` (use `high` for dense text or complex grids).
- **Formula**: `[Layered design + format] + [Each quoted text string + role] + [Font style and HEX colors] + [Clean imagery]`
- **New layered campaign ad from an existing photo**:
  > `"Turn this editorial portrait wearing over-ear headphones into a layered 16:9 campaign ad with editable vector text layers. Left side in warm white (#FAF5EE) Google Sans Display: \"In your own world.\"; smaller subline beneath: \"Noise-canceling headphones\". Keep the subject, burgundy knit polo, armchair, lamp, vinyl shelves, and warm wood lighting untouched. No other text."`
- **Convert an existing slide**:
  > `"Rebuild this slide as a layered SVG with live editable text layers for the headline, stat, and labels, keeping the sourdough photograph on its own layer."`
- **Key rules**:
  - Explicitly include `"layered"` and `"editable text"` (or `"editable vector text layers"`) in the prompt.
  - **Quote every text block separately with its role** (headline, subline, stat, label, CTA) and append `"No other text"` to block filler copy.
  - **Specify standard or web-available fonts** (e.g., `Google Sans Display`, `Inter`, `Helvetica Neue`); proprietary fonts fall back to the closest visual match.
  - Frame image-to-SVG conversion as a **structured rebuild**, not a pixel trace.

---

## 6. Brand Control, Grounding & 8K Upscaling

### Brand control: exact HEX, 3D packaging, fonts & localization

Replace vague descriptors (`"brand red"`, `"clean serif"`) with exact HEX values (`#1626C7`), named fonts, uploaded typeface specimens, or flat label artwork:

- **3D curved & crumpled packaging wrap**: Start from an evenly lit blank product (`image 1`) + flat label artwork (`image 2`). Describe surface physics (cylindrical/creased perspective, matte/satin/gloss sheen, exposed rims, condensation):
  - *Step 1*: `"Wrap the label from image 2 around the blank aluminum can in image 1 in satin #E2F13B ink with cobalt #1626C7 text, leaving the silver lid exposed and bending the wavy lettering under the water droplets."`
  - *Step 2 (1-hop HEX & deformation branch)*: `"Branch Tart Cherry (#E62429), Matcha Mint (#25B567), and a finished, popped-tab Wild Berry (#8C52FF) can heavily squeezed sideways so every letter creases across the crushed metal."`
- **Flat packaging dielines**: Nano Banana 3 accurately constructs carton flaps, crease lines, and color calibration bars, but leaving small panels unspecified invites gibberish filler copy. Quote exact short strings for **every** panel (front, back, side notes, net weight, barcode/metadata area).
- **Reference font matching**: Upload a base image (`image 1`) and a typeface specimen (`image 2`), name the exact words to re-set, and lock surrounding typography and lighting:
  > `"Re-set only the headline words \"NEXT\" and \"RISE\" in image 1 to match the heavy slab-serif specimen in image 2, keeping height, color, milestones, and lighting identical."`
- **Multilingual localization**: Quote **every** translated string—including tiny printed hardware or packaging labels—and lock layout geometry and lighting. Use **`high` thinking** when localizing text on curved packaging:
  > `"Localize all English text on this Swiss-grid cloud platform slide into Spanish (\"PLATAFORMA CLOUD · 2026\", \"LANZA MÁS RÁPIDO. CERO CAÍDAS.\", \"12 ms red global · SLA 99.99%\", and the tiny printed \"RED GLOBAL\" label on the white anodized aluminum telemetry dial). Keep the drafting grid, vermilion rotary knob, and studio shadow identical."`

### Spark-to-brand expansion

Start with two lightweight anchors—a tactile **mood/material spark** (materials + HEX accents) plus a **locked master brand mark**—then branch in 1–2 hops across posters, flat packaging dielines, retail signage, and coordinated product lines while keeping the mark and palette locked.

### Real-world grounding (Web Search, Video & PDF)

- Enable **Web Search** toggle for live facts or visual references; attach `MP4`, YouTube URL, or `PDF` for media grounding; use **`high` thinking** for data-dense infographics or executive slides.
- **Formula**: `[Source] + [What to pull] + [Visual format + brand HEX/layout specs]`
- *Search infographic*: `"Search for typical fermentation, roasting, conching, and tempering times and temperatures for single-origin dark chocolate, then design a 16:9 five-stage process slide titled \"BEAN TO BAR\" with rounded photo cards and verified timings and temperatures beneath each stage."`
- *PDF/Video summary*: `"Summarize the three Q3 growth drivers from this PDF into a clean 16:9 executive slide in #1A73E8 and #1F1F1F."`
- Always remind the user to double-check generated dates, figures, and citations before publishing.

### 4K / 8K upscaling & specialized single-prompt workflows

- **Upscaling**: Draft and approve composition/text/edits at native `1K–2K`, then run **upscaling (`2K` / `4K` / `8K`)** as a separate final step (skips generative edits, preserves micro-details like hairs/translucency/typography, **no prompt required**).
- **CAD wireframe-to-photo split**: Specify the exact split line between technical CAD wireframe/blueprint geometry and photorealistic rendered materials, locking perspective and daylight across both halves.
- **Multi-panel film / animation storyboard**: Specify panel count, aspect ratio, locked character silhouette/wardrobe across panels, and per-panel camera notes (wide establishing, over-the-shoulder, 85mm close-up) in one prompt.

---

## 7. Troubleshooting

| Symptom | Root Cause | Prompt & Settings Fix |
| :--- | :--- | :--- |
| **Edit changed untouched areas** | Weak or missing scope lock | Add an explicit **keep clause** naming untouched geometry, lighting, and camera angle (`"Change nothing else."`). If drift persists, escalate to **sketch annotation** (circle target) or a **mask edit**. |
| **Shadow or old object remnant left behind** | Mask too tight around object silhouette | Expand mask slightly **past full silhouette, cast shadow, and reflection**. Keep base image `<= 2K` for mask edits. |
| **Cutout or decomposed layer shifted position / resized** | Aspect ratio mismatch or thinking too low | Keep **original aspect ratio unchanged**, state `"Keep every layer at its exact original position and size"`, and switch to **`high` thinking**. |
| **People look plastic or pasted onto background** | Missing micro-texture, light bounce, or pose variation | Specify concrete skin texture (`"fine lines, pores, natural freckles, prominent film texture"`), add `Avoid: airbrushed skin, HDR, CGI sheen, stock-photo posing`, describe scene light bouncing on skin/hair/eyes, and vary pose/head angle slightly across turns. |
| **Phantom light or unwanted logos / extra text** | Underspecified light rig or open text slots | Name **every** active light source (`"lit only by the amber lamp; no ceiling lights"`), append `"no logos, no extra text"`, quote exact copy for visible text zones, and delete mentions of undesired objects. |
| **Quality softens across long edit chains** | Generational loss over too many sequential hops | Return to the sharpest approved **`1K–2K` master**, branch variants in **1–2 hops**, and **upscale to 4K/8K last**. |
| **Filler/gibberish copy on dielines or slides** | Unquoted small text areas | Quote exact short strings for every panel/block with its role, or explicitly specify `"blank"` / `"no other text"`. |
| **Unwanted background or lighting bleeds from reference** | Unlabeled multi-reference roles | Label every reference by number and role (`Image 1`, `Image 2`) and explicitly state **what not to copy** (`"ignore its background and lighting"`). |
| **Transparent cutout has faint floor/backdrop or filled interior holes** | Backdrop words in prompt or unspecified holes | Remove all floor/surface/plinth wording, specify `"isolated on a transparent background"`, choose `"no cast shadow"` (or `"soft, semi-transparent contact shadow"`), and call out `"keep space inside handles transparent"`. |
