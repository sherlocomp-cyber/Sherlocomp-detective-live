# Sherlocomp Detective LIVE — Asset Pack v0.1

Status: **CONCEPT / ART-DIRECTION REFERENCE**, not production-ready sprite atlases.

This package is intended for the Sherlocomp Detective LIVE Phaser project. It preserves the generated visual exploration sheets so the art direction can be reviewed and the final assets can be redrawn/cut out consistently.

## Visual direction
- Premium 2D cartoon / chibi detective adventure.
- Warm tan/brown trench coats, dark outfits, black accents, gold highlights, red live accent.
- Main duo: male detective Sherloco and hijab-wearing female detective partner.
- Supporting mascot: orange-and-white detective cat.
- Core environments: Detective HQ, interrogation room, crime scene, forensic lab, reveal stage.

## Included
All files are 1536x1024 except where otherwise stated. They are large reference sheets containing multiple distinct elements, not frame-perfect sprite atlases.

| File | Intended reference |
|---|---|
| `01-character-poses-expressions-mascot-ui.png` | Main character pose, expression, mouth, mascot and HUD exploration |
| `02-full-character-ui-environments.png` | Broad character, props, UI and environment reference |
| `03-detectives-suspects-props-scenes.png` | Main duo, suspects, props and scene thumbnails |
| `04-game-logo-characters-hud-backgrounds.png` | Logo, characters, expression studies, UI and backgrounds |
| `05-character-poses-props-effects.png` | Character pose, face/mouth studies, props and effects |
| `06-character-lineup-expression-reference.png` | Character lineup and expression reference |

## Important production warnings
1. These are generated concept sheets. Do not load a full sheet as one character sprite in Phaser.
2. Some images contain alpha channels, but alpha/transparency edges and visual artifacts have not been certified. Inspect them on both light and dark backgrounds before use.
3. Individual sprites still need to be separated, trimmed, cleaned, normalized to consistent scale, and given pivot/origin metadata.
4. Facial/mouth drawings are references only; create a clean, consistent viseme set for lip-sync rather than assuming each tiny drawing is animation-ready.
5. Text, logo lettering, and tiny UI labels may contain generative spelling artifacts. Rebuild production UI text in React/Phaser, not by cropping generated text.
6. Do not replace existing Phase 1 code or placeholders until each replacement sprite is reviewed in-game.

## Recommended next pipeline
1. Select one approved full-body Sherloco pose and one female detective pose as canonical models.
2. Create separate transparent character renders on a plain background with one subject per image.
3. Produce mouth/viseme sets: rest, A, E, I, O, U, closed, smile, shout.
4. Produce expression sets: neutral, happy, thinking, suspicious, surprised, serious.
5. Export individual PNGs with consistent canvas size and baseline; document anchors/pivots.
6. Add Phaser animation definitions and verify idle/talking loops at the target 9:16 layout.

## Suggested eventual runtime structure
```text
assets/
  characters/
    sherlocco/
      poses/
      expressions/
      mouth/
      animations/
    female-detective/
      poses/
      expressions/
      mouth/
      animations/
    mascot/
    suspects/
  backgrounds/
  evidence/
  ui/
  effects/
  concept-sheets/
```

## Integration note
This ZIP is structured so the repository's `upload/` workflow can place `assets/` in the repository root. Upload the ZIP into `upload/` on branch `main` using GitHub's **Add file → Upload files**. The repository workflow will process it and commit the `assets/concept-sheets/` files. Keep the ZIP below GitHub's 25 MB upload limit.
