// MOONLIT TIDE — best fishing game entry for make.fun.
// Writes a dossier (cover screenshot + schema + text) to the output
// directory. The playable game lives in game/index.html.
import { copyFileSync, mkdirSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(join(out, "images"), { recursive: true });

const shots = ["1-cast.png", "2-catch.png", "3-dex.png", "4-storm.png"];
for (const shot of shots) {
  const src = join(here, "screenshots", shot);
  if (existsSync(src)) copyFileSync(src, join(out, "images", shot));
}
if (existsSync(join(here, "screenshots", "1-cast.png"))) {
  copyFileSync(join(here, "screenshots", "1-cast.png"), join(out, "cover.png"));
}
writeFileSync(join(out, "schema.json"), JSON.stringify({
  title: "MOONLIT TIDE — 24 fish, 4 waters, 1 storm",
  genre: "fishing",
  species: 24, waters: 4, weathers: 4, baits: 3,
  mechanics: ["hold-release cast power", "bite timing strike", "tension-zone reel fight",
    "weather-driven fish tables", "coin-unlocked waters", "24-species tide dex"],
  controls: "Hold CAST and release to throw; strike on the !; tap REEL to keep tension in the green.",
}, null, 2));
writeFileSync(join(out, "entry.txt"),
  "MOONLIT TIDE: fish four moonlit waters through calm, breeze, rain and storm. " +
  "24 species each rise in their own weather; legendaries only bite when the sky breaks. " +
  "Cast with power, strike on the bite, and win the tension fight to fill the Tide Dex.\n");
console.log("MOONLIT TIDE dossier written");
