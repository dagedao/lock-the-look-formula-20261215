import { mkdirSync, writeFileSync } from "node:fs";

const formula = `LOCK THE LOOK (Pip, fox courier)
1 SHEET: front/side/back, 6 expressions, 4 poses, palette. Paste anchors verbatim every prompt: "Pip, round ears, cream muzzle, teal scarf, mustard satchel, 3-head proportions, flat cel shading, ink outline".
2 SHOT: "[anchors], [action], [set], [shot+lens], [light], [palette], cel animation --neg morphing face, outfit change, extra fingers, text".
3 CONTINUITY: same seed family; sheet as character reference (LoRA 0.7 if supported); log wardrobe/props/set; shot N last frame = N+1 first-frame reference; cut on action.
4 VOICE: one cloned voice, profile card (pitch, 150wpm, warmth); record all lines in one session, -14 LUFS; lip-sync to visemes, speech 4 frames after mouth opens; ambience, music -12dB under dialogue, SFX on visible actions.
5 FINISH: denoise, deflicker, 2x upscale, interpolate pans to 24fps; 1920x1080 H.264 CRF16.
FIX: drift -> raise ref weight; outfit swap -> repeat anchors; flicker -> shorten clip; lips off -> re-time audio.`;

// Gate: the entry must stay within 1,000 characters.
if (formula.length > 1000) throw new Error(`formula too long: ${formula.length}`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, formula + "\n", "utf8");
