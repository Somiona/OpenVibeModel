# Precise Edits & Multi-Turn Sessions

Use the **lightest control that fits**: prompt edit for color/material/finish swaps, sketch annotation for visual placement, or mask edit when surrounding faces, products, or layouts must stay pixel-locked.

## 1. Precise Edit Formulas

### Prompt edit (color, material, finish swap)

`[Change] + [Unambiguous target] + [Material/color details] + [Keep clause]`

> `"Reupholster the cobalt sofa in this Milanese design gallery in warm terracotta bouclé (#C86D49) and swap the green marble plinth for honed travertine. Keep the amber Murano glass lamp, glass vessels, terrazzo floor, daylight, and camera angle identical. Change nothing else."`

### Sketch annotation (visual placement & multi-object swaps)

`[Annotated image] + [Meaning of each colored mark] + [Remove all marks] + [Keep clause]`

> `"Move the cognac leather tubular-chrome lounge chair inside the dashed blue circle across to the sunlit window where the blue arrow points, angled inward toward the coffee table. Replace the wooden cube circled in red with an arched brushed-chrome floor lamp. Remove all drawn marks and match the room's daylight and shadows. Keep the walls, window frames, rug, and camera angle identical."`

- Assign a distinct color/shape per action (circle = select/replace, arrow = move destination, callout = note).
- Always include `"Remove all drawn marks"` so annotations never persist in the output.

### Mask edit (pixel-locked surrounding regions)

`[Base image] + [Same-size mask] + [Product/subject reference] + [What fills the masked area] + [Keep clause]`

> `"Replace only the masked jeans with the pleated black wool midi skirt from image 2. Keep the leather trench coat, pose, and concrete steps locked."`

**Mask rules**:
- Expand the mask slightly past the entire old object **plus its full cast shadow and reflection** so no hem, fringe, or shadow remnant survives.
- Keep the base image at **`2K` or under** for mask edits; upscale afterward if needed.
- **Fast mask generation**: Run a `1K`, `minimal`-thinking draft pass to output a black-and-white silhouette mask or extract the subject onto transparency, then use (or invert) that silhouette as the mask instead of hand-painting.

---

## 2. Multi-Turn Sessions & Reference Discipline

Nano Banana 3 maintains room geometry, product proportions, brand palettes, and talent likeness across long sessions when each turn stays disciplined.

### Formula per turn

`[One clear incremental addition or revision] + [Exact keep clause locking architecture, camera, and prior edits]`

**Chained build-out pattern** (e.g., empty room → finished styled interior across 6–8 turns):
- Isolate **one change per turn** (fixtures → shelving → seating → lighting fixtures → finish swap → morning styling → evening lighting). This keeps earlier details crisp and makes client rollbacks clean.
- Repeat a consistent keep clause every turn: `"Keep the exact camera angle, window frames, walls, and all previously placed fixtures identical. Change nothing else."`
- **Vary people naturally across turns**: When reusing talent across multiple shots, vary pose and head angle slightly while describing how the new scene's light bounces on skin, hair, and eyes so they never look pasted in.

### Branching vs. deep chaining

- Once you reach a sharp approved **master** (`1K–2K`), branch colorways, angles, or campaign assets in **1–2 hops directly from that master** instead of stacking long sequential edit chains (which gradually soften fine detail).
- Upscale to `4K`/`8K` only on locked finals.

### Role-labeled reference images

When attaching multiple reference images, explicitly bind each numbered image to its role **and** declare what not to borrow so unwanted backgrounds or lighting cannot bleed in:

```text
Image 1 (Base scene): use room geometry, window light, and camera angle only.
Image 2 (Product): use the ceramic bottle shape and label graphics only; ignore its studio backdrop and lighting.
Image 3 (Palette/material): match the terracotta #C86D49 finish only.
```

### Spark-to-brand expansion

Start with two lightweight anchors—a tactile **mood/material spark** (materials + HEX accents) plus a **locked master brand mark**—then branch in 1–2 hops across posters, flat packaging dielines, retail signage, and coordinated product lines while keeping the mark and palette locked.
