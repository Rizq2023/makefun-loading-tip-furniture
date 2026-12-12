// Loading screen tip for real life: helping a friend move house.
// The joke turns on a role reversal — skip the stretching and the
// helper becomes the heaviest object in the building.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const tip =
  "Tip: Stretch before helping your friend move, or by noon you are the furniture everyone else has to carry to the truck.";

// Gate checks from the brief: one sentence, at most 25 words,
// and the written file must hold 1..160 characters of real text.
const words = tip.trim().split(/\s+/).filter(Boolean);
if (words.length > 25) {
  throw new Error(`tip is ${words.length} words, over the 25 word cap`);
}
if (tip.length < 1 || tip.length > 160) {
  throw new Error(`tip is ${tip.length} characters, outside 1..160`);
}
if (!/^Tip: /.test(tip) || !tip.endsWith(".")) {
  throw new Error("tip must open like a loading screen and end cleanly");
}
// Exactly one sentence: a single full stop, at the very end,
// and no doubled spaces that would look broken on a loading screen.
const fullStops = (tip.match(/\./g) ?? []).length;
if (fullStops !== 1 || / {2,}/.test(tip)) {
  throw new Error("tip must be one tidy sentence with single spacing");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", tip + "\n", "utf8");

// Read the file back so a silent write problem cannot ship.
const written = readFileSync("/output/entry.txt", "utf8").trim();
if (written !== tip) {
  throw new Error("entry.txt does not match the tip that was written");
}
console.log(written);
