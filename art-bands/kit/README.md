# ChatGPT picture kit (owner rule: no paid tools; pictures come from ChatGPT in the owner's Chrome)
Looks settled Dec 22 2026 (owner delegated the choice): 6-8 bright flat, 8-12 explorer, 12-14 matte 3D,
14-16 frosted glass on navy, 16-18 single symbol on black. Ages 4-6 keep the current art.
- `make_sheets.py` builds 33 reference sheets from the current art (kept in the project folder, not in git:
  afia-kids-art/kit/*.jpg). `sheets.json` maps every cell to its app file, size and bands.
- `make_prompts.py` writes `prompts.json`: 159 prompts (one per sheet per band), most visible first:
  16-18, 14-16, 12-14, 8-12, 6-8; tiles, covers, careers, stickers, then game items and worlds (6-8 and 8-12 only).
- Owner attaches a sheet in ChatGPT, pastes its prompt, sends the result back with its code (e.g. "16-18 tiles-01").
- `cut_sheet.py <result> <band> <sheet-id> <out-root>` cuts it into app files at the app's sizes.
  Then check each picture by eye: no faces, people, pork, alcohol, text; crescent horns up.
- Output goes to `art-bands/out/<band>/<file>.webp`; the integrator wires band folders into the app
  (lookup: art for the child's band, else the current art/ file).
- Page for the owner: https://claude.ai/artifact/HoK77yG4Eq93DG3k2p6ZyV (Afia Kids picture kit).
