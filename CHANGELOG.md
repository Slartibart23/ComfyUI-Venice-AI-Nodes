# Changelog

## Unreleased
- Changed: images are saved with the standalone node
  [Save Image + Prompt TXT (Copy & Reveal)](https://github.com/Slartibart23/ComfyUI_SaveImagePlusPrompt_v1.4.0_save-node_prompt-txt_reveal-copy-delete-buttons),
  please install it as well. The bundled copy no longer saves: it shows a notice, and a workflow branch that
  still uses it is refused before anything is generated or billed
- Example workflows 01, 02 and 04 use the standalone node

## 1.3.0
- Load & Resize Image + Filename: rectangle presets (free, 1:1, 2:3, 3:4, 9:16, ⇄ = landscape) lock the
  rectangle to an aspect ratio of the image pixels; the preview stays sharp at any graph zoom, starts larger
  (460×900) and opens big with ⤢ (Esc closes)
- Load & Resize Image + Filename: after painting in ComfyUI's MaskEditor the `filename` output keeps the
  original name instead of `clipspace-painted-masked-…`
- Image Edit: ten image inputs (`image_1` … `image_10`) instead of six; with `extra_images` up to 16 images
  (GPT Image 2.x and MiniMax H3 Image take 16, Nano Banana and Seedream V4/V5 Lite 14)
- Model list snapshot and docs/MODELS.md updated: new e.g. Seedream V5.5, Flux 3.1, GPT Image 2.6, Kling 4.0,
  MiniMax H3 Hyper/Chili, Seedance 2.5 Flash, Topaz video tools; removed by Venice: Grok Imagine High Quality,
  ImagineArt 1.5 Pro, Seedance 1.5 Pro, Seedance 2.5 US

## 1.2.0
- New: **Venice AI · slarti-prompt**: copy of [slarti-prompt](https://github.com/Slartibart23/slarti-prompt) v1.0.0 with its own node ID:
  `part_1` and `part_2` with 0–10 inserts before, between and after them, `{a|b|c}` and `__name__` wildcards from
  `ComfyUI/user/slarti-prompt/wildcards/`, wildcards off freezes the seed

## 1.1.0
- New: **Venice AI · Image Edit**: every Venice edit model (29 today); one image → edit, several
  images → multi-edit (image_1 … image_6 plus an extra_images batch, different sizes allowed);
  model list shows the input image limit, price incl. extra-image fees, UNCENSORED/censored;
  too many images stop before billing; aspect ratio / resolution / quality per model
- New: **docs/MODELS.md / MODELS.de.md**: capabilities of every image, edit and video model
  (generated from the model list by `tools/generate_model_docs.py`)
- New: six **example workflows** with notes in `example_workflows/` (shown as templates in ComfyUI)
- Fix: video models with a ratio list but no 'auto' (e.g. Wan 3.0, Gemini Omni Flash, LTX 2.3, Runway)
  failed with 'aspect_ratio: Required'; auto now sends the model's auto/adaptive value, else the ratio
  closest to the input image (16:9 without image)
- Fix: large input videos failed with HTTP 413 (Venice takes media only inside the request, ~32 MB):
  a video too large is re-encoded (H.264, at most the chosen output height, bitrate fitted to the
  limit, AAC audio kept) and noted in info; images are never rescaled, a too large image stops
  before anything is billed with a hint to scale it (e.g. Load & Resize); request size is checked
  before sending
- Fix: video-to-video models listed with duration 'Auto' (Recast, edits, upscale) need the input
  video length in seconds; it is measured and sent (max. 300 s, checked before billing)
- MiniMax H3 Max Recast: person photos (image / reference_images, up to 4, left to right) are sent as
  reference_image_urls, so the people in the input video are replaced; fact sheet explains usage and
  per-second pricing
- Console output can no longer crash a node on characters a Windows console cannot show
- Model list filters (browser only, saved with the workflow): type and audio input (video), combines
  several images (edit), uncensored only (all)
- Model lists mark models Venice is going to remove: `ENDS YYYY-MM-DD`
- The Image, Image Edit and Video nodes show a fact sheet of the selected model (length, resolution,
  audio, inputs, price, strengths, removal date); after a run the run info is shown above it
- Model catalogue now also holds the edit models (Venice type "inpaint"); an older cache without
  them is completed from the shipped snapshot and refreshed

## 1.0.0
- New: **Venice AI · Image**: every Venice image model; aspect ratio / resolution / quality per model,
  width/height for free-size models, safe_mode off by default, price in `info`
- New: **Venice AI · Video**: every Venice video model (T2V, I2V, R2V, V2V); duration / resolution /
  aspect ratio narrowed to the selected model, price quote before every run, `max_price_usd`,
  `price_only`, `preview` (cheapest settings or cheaper sibling model), Seedance consent switch,
  MP4 kept in `output/venice_ai`, outputs VIDEO, video_path, last_frame, prompt, info
- Model lists with price, UNCENSORED/censored and private flag; ★ favourites from
  `Venice_AI_favourites.txt`; snapshot shipped, refreshed in the background (models daily, prices weekly)
- API key from the node, `VENICE_API_KEY` or `Venice_AI_API.txt` in the ComfyUI folder
- Bundled with own IDs, names and routes: Video Save Plus (CustomVideoSave 2.1.0),
  Save Image + Prompt TXT (SaveImagePlusPrompt 1.4.1), Load & Resize Image + Filename (LoadResize 2.0.0)
- License: GPL-3.0 (Load & Resize derives from ComfyUI-KJNodes, GPL-3.0)
