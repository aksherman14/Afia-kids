# Afia Kids art by age band (draft for owner approval)

Owner's ask (Dec 22 2026, voice): current pictures are fine up to about 4-6; then different art for 6-8, 8-12,
12-14, 14-16, 16-18. Older bands: fewer or no characters, a unique high-tech look that impresses Gen Z.
Nothing here replaces any picture until the owner approves a style. Samples: `samples/<band>_<subject>.webp`.

## Rules for every band
- No faces at all: no people, no hands, no characters; animals only as silhouettes or shapes with no eyes or mouth.
- No pork, no alcohol, nothing that looks like them (no wine glasses, bottles, bacon, ham).
- The Islamic crescent always has both horns pointing up. A moon in a sky scene is either the same horns-up
  crescent or left out (the model draws sideways moons unless told "stars only, no moon").
- No text, letters or numbers inside pictures (the app draws its own labels in four languages).
- Check every picture by eye before it ships.

## Styles
| Band | Name | Look |
|---|---|---|
| 4-6 | Current | Glossy 3D cartoon stickers on cream (kept as is). |
| 6-8 | Bright flat | Flat vector, bold simple shapes, confident outlines; deep green, soft gold, cream, coral; paper grain. Friendly, not babyish. |
| 8-12 | Explorer lab | Semi-flat vector with cel shading and depth, three-quarter angle; teal, amber, deep green; maker-lab and adventure-map feel. |
| 12-14 | Clean 3D | Isometric 3D, matte clay, soft studio light; sage, sand, slate, one gold accent; lots of empty space. |
| 14-16 | Glass tech | Frosted glass 3D objects with inner glow; teal-to-violet light, small gold accent; dark navy background. |
| 16-18 | Dark premium | Minimal 3D render on matte black; one hero object; thin gold and cyan hologram lines; rim light. |

## Generator
Owner rule (Dec 22): no paid tools. Pictures come from ChatGPT in the owner's Chrome with these prompts, or are drawn as SVG in code. The 25 samples were made with Higgsfield before that rule.

## Prompt template
`<band style sentence> Subject: <subject>. Strict rules: no people, no human figures, no faces, no hands, no animals,
no text, no letters, no numbers, no logos, no pork, no alcohol.` Add "starry sky with stars only, no moon" to night
scenes. Band style sentences are in `prompts.json`.

## Sizes (match the current files)
stickers 256 px tall, subject tiles 360x281, careers 256x256, story covers 720x720, worlds 1400x575; all WebP.
