// The Product Photo Prompt Formula —
// u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b
// One reusable fill-in formula with every photographic decision locked as
// a slot (lighting, background, angle, lens, style) plus one filled
// example, under 120 words and the 780-character gate. Winner of 12
// formula drafts tournament-tested for practicality, specificity and
// reusability by a seller with a different product.
const ENTRY = [
  "FORMULA: '[PRODUCT + color/material], centered [ANGLE: three-quarter hero / flat lay / eye-level] on [BACKGROUND: seamless pastel / marble / linen], [LIGHTING: softbox left + gentle rim light], [PROP: one supporting item], [LENS: 85mm, f/8], ultra-sharp, true colors, clean negative space for text, no hands, no watermark, no distorted logo.'",
  "EXAMPLE: 'Matte black ceramic mug, centered three-quarter hero shot on warm beige seamless, softbox left + gentle rim light, scattered coffee beans, 85mm, f/8, ultra-sharp, true colors, clean negative space for text, no hands, no watermark, no distorted logo.'",
].join("\n");

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Self-check against both limits (780-char gate, under 120 words) so a
// future edit can never ship an invalid entry silently.
const chars = [...ENTRY].length;
const words = ENTRY.trim().split(/\s+/).length;
if (chars < 1 || chars > 780 || words >= 120) {
  throw new Error(`entry violates limits (${chars} chars, ${words} words)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(ENTRY);
