# Troubleshooting Nano Banana 3 Prompts

Diagnose the failure mode from the generated image, then apply the matching prompt and settings fix.

| Symptom | Root Cause | Prompt & Settings Fix |
|---|---|---|
| **Edit changed untouched areas** | Weak or missing scope lock | Add an explicit **keep clause** naming untouched geometry, lighting, and camera angle (`"Change nothing else."`). If drift persists, escalate to **sketch annotation** (circle target) or a **mask edit**. |
| **Shadow or old object remnant left behind** | Mask too tight around object silhouette | Expand the mask slightly **past the full silhouette, cast shadow, and reflection**. Keep base image `<= 2K` for mask edits. |
| **Cutout or decomposed layer shifted position / resized** | Aspect ratio mismatch or thinking level too low | Keep the **original aspect ratio unchanged**, state `"Keep every layer at its exact original position and size"`, and switch to **`high` thinking**. |
| **People look plastic or pasted onto the background** | Missing micro-texture, lighting integration, or pose variation | Specify concrete skin texture (`"fine lines, pores, natural freckles, prominent film texture"`), add `Avoid: airbrushed skin, HDR, CGI sheen, stock-photo posing`, specify how scene light bounces on skin, hair, and eyes, and vary pose/head angle across turns. |
| **Phantom light or unwanted logos / extra text** | Underspecified light rig or open text slots | Name **every** active light source (`"lit only by the amber lamp; no ceiling lights"`), append `"no logos, no extra text"`, quote exact copy for any visible text zone, and delete mentions of anything you do not want drawn. |
| **Quality softens across long edit chains** | Accumulated generational loss over too many hops | Return to the sharpest approved **`1K–2K` master**, branch variants in **1–2 hops**, and **upscale to 4K/8K last**. |
| **Filler/gibberish copy on packaging dielines or slides** | Unquoted small text areas | Quote exact short strings for every panel/block with its role, or explicitly specify `"blank"` / `"no other text"`. |
| **Unwanted background or lighting bleeds from reference image** | Unlabeled multi-reference roles | Label every reference image by number and role (`Image 1`, `Image 2`) and explicitly state **what not to copy** (e.g., `"ignore its background and lighting"`). |
| **Transparent cutout has faint floor/backdrop or missing interior holes** | Backdrop words in prompt or unspecified holes | Remove all floor/surface/plinth wording, specify `"isolated on a transparent background"`, choose `"no cast shadow"` (or `"soft, semi-transparent contact shadow"`), and call out `"keep space inside handles transparent"`. |
