import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const RECIPE = `Inspired-by Black Opium — 30g beginner batch (not the original)
Weigh perfume-grade oils/absolutes on a 0.01g scale:
Perfumer's alcohol (190-proof ethanol): 24.00g
Black coffee absolute/accord: 1.50g
Vanilla absolute (or 10% vanillin in alcohol): 1.20g
Jasmine absolute/accord: 0.90g
Orange blossom absolute/accord: 0.70g
Pear accord: 0.60g
Pink pepper oil: 0.30g
Patchouli oil: 0.40g
Cedarwood oil: 0.40g
Total 30.00g (20% fragrance).
Mix: In a clean glass bottle add patchouli, cedar, coffee, vanilla; swirl. Add jasmine, orange blossom, pear, pink pepper. Pour in alcohol, cap, shake gently 1 minute; label with date.
Macerate/cure: Keep dark and cool 14 days, shaking daily, then rest 7 days before use. If harsh, wait another week.
Safety: Patch-test 1 drop on inner elbow; wait 24h, stop if redness/itching. Avoid eyes and broken skin; do not ingest. Flammable—keep from flames, heat and children.
`;

function outputPath(): string {
  const arg = process.argv[2];
  if (arg) return arg.endsWith(".txt") ? arg : join(arg, "entry.txt");
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  if (dir) return join(dir, "entry.txt");
  return "/output/entry.txt";
}

// Gate: UTF-8 text of 1..1000 characters, not only white space.
const charCount = [...RECIPE].length;
if (charCount < 1 || charCount > 1000 || RECIPE.trim().length === 0) {
  throw new Error(`recipe must be 1..1000 chars, got ${charCount}`);
}
for (const note of ["coffee", "Vanilla", "Jasmine", "Orange blossom", "Pear", "Pink pepper", "Patchouli", "Cedarwood"]) {
  if (!RECIPE.includes(note)) throw new Error(`missing public note: ${note}`);
}

const path = outputPath();
mkdirSync(dirname(path), { recursive: true });
writeFileSync(path, RECIPE, "utf8");

// Read back and byte-compare so a truncated or altered write fails loudly.
const written = readFileSync(path);
const expected = Buffer.from(RECIPE, "utf8");
if (!written.equals(expected)) {
  throw new Error(`read-back mismatch: ${written.length} bytes vs ${expected.length}`);
}
console.log(`wrote ${charCount} chars (${written.length} bytes) to ${path}`);
