# Model Migration, Parameter Tuning & Result QA

## 1. Migrating to GPT-Image-2.6 & Comparing Flare vs. Sunburst

Follow a disciplined 6-step benchmark before rolling out:

1. **Save a baseline**: Gather representative prompts, reference images, and prior outputs covering tough edits, exact text, product geometry, and transparent assets.
2. **Match the tier first**: `2.5 Flare` or passing `GPT-Image-2` workflows → test `gpt-image-2.6-flare`. `2.5 Sunburst` or failing complex `GPT-Image-2` tasks → test `gpt-image-2.6-sunburst`.
3. **Hold variables constant**: Run the first comparison with identical prompt, references, `size`, `quality`, and `output_format`, leaving `complexity` at the default (`high`).
4. **Inspect full chains**: Verify text, layout, identity, and preserved details on both intermediate and final images.
5. **Tune one knob at a time**: Adjust **either** `quality` **or** `complexity`, repeat runs, and track pass rate + latency. If Sunburst passes, test Flare on the exact same inputs to check whether Flare meets the bar faster.
6. **Roll out per workflow**: Shift traffic incrementally while monitoring latency, failure/retry rate, and cost per accepted image.

---

## 2. Result Verification Checklist

Check every generated/edited asset before shipping:
- Every word is legible and matches the verbatim quote; diagram labels, numbers, and arrows are factually accurate (watch for unrequested extra percentages on charts/slides).
- Identities, product silhouettes, packaging labels, and reference details survive intact.
- Edits changed **only** the requested target; saturation, contrast, camera angle, and surrounding props stayed steady.
- Transparent outputs actually contain alpha-transparent pixels in the decoded PNG/WebP/SVG (no fake checkerboard).

---

## 3. Troubleshooting Symptom → Fix Matrix

| Symptom | Likely Cause | Prompt & API Fix |
|---|---|---|
| **Layout/composition feels cluttered or generic on an open brief** | `complexity` set too low | Use default `complexity="high"` (or switch from `flare` to `sunburst`), holding `quality` constant. |
| **Layout is right, but small text / footnotes / textures are blurry** | `quality` too low for detail density | Raise `quality` (`medium` → `high` → `xhigh`/`max`) while keeping `complexity` fixed. |
| **Local edit altered surrounding objects or lighting** | Over-planning or missing lock list | Lower `complexity="low"`, explicitly list untouched elements (`camera angle, lighting, shadows, contrast, surrounding objects`), or guide with a `markup` overlay (omitting `mask`). For strict pixel-identical zones, composite post-edit. |
| **Markup circle/arrow remains visible in edited output** | Prompt didn't instruct removal | Explicitly end prompt with `"Remove the [red circle/marks] from the finished photo."` |
| **Transparent asset shows a white box or fake checkerboard** | Missing API flag or prompt ambiguity | Set `background="transparent"` + `output_format="png"` (or `webp`/`svg`), state `"fully transparent background, no solid backdrop, checkerboard, or shadow"`, and verify decoded alpha. Repeat transparency on follow-up edits. |
| **API rejects SVG or GIF request** | Incompatible parameters sent | Omit `stream`, `partial_images`, and `output_compression`. For SVG, set `n=1`. For GIF, keep `frame_count` in `2–16`, `frame_duration_ms` in `20–2000` (10 ms steps), and reduce `frame_count`/`size`/`n` if over pixel budget. |
| **API rejects edit or custom size** | Unsupported field or invalid dimensions | Omit `input_fidelity` and `reasoning.summary`; omit `mask` when using `markup`; ensure custom `size` uses multiples of 16 within a `1:3` to `3:1` aspect ratio. |
| **Character or style drifts across multi-turn edits** | Implicit context decayed | Pass the sharpest reference/previous image, limit each turn to one change, and repeat a labeled `Character Consistency` / preservation block verbatim. |
