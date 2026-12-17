# Transparent Cutouts, Layer Decomposition & Layered SVG

All three workflows require **pairing the dedicated output mode** in the caller/tool with explicit reinforcement in the prompt.

---

## 1. Transparent Images & Cutouts (True Alpha PNG)

**Settings**: Output mode = Transparent PNG; Aspect ratio = match source for extractions; Thinking = `medium` (or `high` for intricate hair/text).

### Formula

`[Subject, sticker, or extraction target] + [Isolated on a transparent background] + [Border, margin, and edges] + [Reconstruction or alignment rule]`

### Patterns

- **In-place catalog extraction** (pull garments/items out of a lifestyle photo):
  > `"Extract each apparel item from this candid street-style shot onto a transparent background, reconstructing hidden sections ghost-mannequin style with crisp edges and no cast shadow."`
- **Die-cut stickers**:
  > `"Die-cut matte vinyl sticker for a cloud platform: circular Swiss-grid badge in electric cobalt (#1626C7) and white with a vermilion (#FF4D00) dot, reading \"99.99% UPTIME\" and \"GLOBAL CLOUD\", surrounded by a thick even white die-cut contour. Crisp edges, generous margin on all sides, isolated on a transparent background. No cast shadow."`

### Key rules

- **Keep the background purely transparent**: State `"isolated on a transparent background"` and omit backdrop nouns (floor, table, studio sweep, plinth) that compete with alpha transparency.
- **Choose shadow behavior explicitly**:
  - Clean catalog/sticker asset → `"no cast shadow"` (add shadows later in design tools).
  - Drop-in grounded asset → `"soft, semi-transparent contact shadow"` (uses full-range alpha transparency).
- **Die-cut silhouettes**: Explicitly specify `"thick even white die-cut vinyl contour"` and `"generous margin on all sides"` to prevent clipped edges.
- **Interior holes & occluded parts**: Call out `"keep space inside handles transparent"` or `"reconstruct hidden sections ghost-mannequin style"` for worn garments.

---

## 2. Layer Decomposition (Multi-Layer PNG Stack)

Split a composite scene or finished ad into a cleanly inpainted background plate plus aligned transparent foreground layers (for ad re-layout or 2.5D parallax animation).

**Settings**: Output mode = Multi-layer PNG; Aspect ratio = **unchanged from source**; Thinking = **`high`** (mandatory for coordinate alignment—lower thinking can return enlarged, centered cutouts).

### Formula

`[Decompose this image] + [Clean inpainted background] + [Named object or depth layers] + [Rebuild hidden parts] + [Preserve positions]`

### Patterns

- **Ad remix / marketing re-composition**:
  > `"Decompose this 16:9 poster into 4 aligned layers on the original canvas: Layer 1 clean inpainted warm plaster wall with the diagonal window shadow; Layer 2 transparent PNG of ONLY the giant bold \"MOTION\" headline with the hidden middle letters \"O\", \"T\", and \"I\" fully restored behind the shoe; Layer 3 transparent PNG of ONLY the floating sculptural running shoe; Layer 4 transparent PNG of the corner metadata text. Keep every layer at its exact original position and size."`
- **2.5D parallax (gaming / film / animation)**:
  > `"Decompose this 16:9 adventure-game key art into 4 aligned depth layers for 2.5D parallax: Layer 1 clean inpainted golden sky, mountains, and valley with the bridge, traveler, and pine trees removed; Layer 2 transparent PNG of ONLY the ancient sandstone viaduct with the hidden stone arch behind the traveler reconstructed; Layer 3 transparent PNG of ONLY the traveler in the orange cloak and mossy cliff ledge; Layer 4 transparent PNG of ONLY the right-edge foreground pine tree and ferns. Keep exact original positions and scale."`

### Key rules

- **Name every object or depth plane**: Unnamed items remain baked into the background. Group small co-moving props explicitly (`"traveler and mossy cliff ledge as one layer"`).
- **Prefix isolated layers with `"transparent PNG of ONLY ..."`** to prevent bleed between layers.
- **Spell out hidden-area reconstruction**: Explicitly name occluded letters or architectural geometry to rebuild (`"hidden middle letters 'O', 'T', and 'I' fully restored"`).
- **Lock canvas geometry**: Always close with `"Keep every layer at its exact original position and size"` and preserve the original aspect ratio.

---

## 3. Layered SVG with Editable Text

Generate or rebuild ads, posters, and slides as an SVG with live editable vector text layers and movable image plates.

**Settings**: Output mode = Layered SVG; Thinking = `medium` or `high` (use `high` for dense text or complex grids).

### Formula

`[Layered design + format] + [Each quoted text string + role] + [Font style and HEX colors] + [Clean imagery]`

### Patterns

- **New layered campaign ad from an existing photo**:
  > `"Turn this editorial portrait wearing over-ear headphones into a layered 16:9 campaign ad with editable vector text layers. Left side in warm white (#FAF5EE) Google Sans Display: \"In your own world.\"; smaller subline beneath: \"Noise-canceling headphones\". Keep the subject, burgundy knit polo, armchair, lamp, vinyl shelves, and warm wood lighting untouched. No other text."`
- **Convert an existing slide**:
  > `"Rebuild this slide as a layered SVG with live editable text layers for the headline, stat, and labels, keeping the sourdough photograph on its own layer."`

### Key rules

- Explicitly include `"layered"` and `"editable text"` (or `"editable vector text layers"`) in the prompt.
- **Quote every text block separately with its role** (headline, subline, stat, label, CTA) and append `"No other text"` to block filler copy.
- **Specify standard or web-available fonts** (e.g., `Google Sans Display`, `Inter`, `Helvetica Neue`); proprietary fonts fall back to the closest visual match.
- Frame image-to-SVG conversion as a **structured rebuild**, not a pixel trace.
