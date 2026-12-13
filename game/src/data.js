// MOONLIT TIDE data: 24 species, 4 waters, 4 weathers, 3 baits.
// Every number in the title is countable here and asserted in tests.
export const WATERS = [
  { id: "pier", name: "Lantern Pier", unlock: 0, sky: ["#1b2a4a", "#3d5a80"], water: "#16324f", accent: "#ffd166" },
  { id: "reed", name: "Reedmere", unlock: 120, sky: ["#2d4a3e", "#7fb069"], water: "#1d4038", accent: "#e9c46a" },
  { id: "falls", name: "Ember Falls", unlock: 320, sky: ["#4a2c3d", "#e07a5f"], water: "#33233d", accent: "#ffb703" },
  { id: "abyss", name: "Moon Abyss", unlock: 700, sky: ["#0d1026", "#2b2d5c"], water: "#101736", accent: "#8ecae6" },
];
export const WEATHERS = ["Calm", "Breeze", "Rain", "Storm"];
export const BAITS = [
  { id: "worm", name: "Worm", cost: 0, rareBonus: 0 },
  { id: "shrimp", name: "Glow Shrimp", cost: 8, rareBonus: 0.08 },
  { id: "lure", name: "Moon Lure", cost: 20, rareBonus: 0.18 },
];
// rarity: common | uncommon | rare | legendary
export const SPECIES = [
  { name: "Lantern Minnow", water: "pier", weather: "Calm", rarity: "common", kg: [0.1, 0.4], price: 6, color: "#ffd166" },
  { name: "Dock Perch", water: "pier", weather: "Breeze", rarity: "common", kg: [0.3, 1.1], price: 9, color: "#90be6d" },
  { name: "Brass Bream", water: "pier", weather: "Calm", rarity: "uncommon", kg: [0.8, 2.4], price: 18, color: "#f9c74f" },
  { name: "Ink Squidlet", water: "pier", weather: "Rain", rarity: "uncommon", kg: [0.5, 1.8], price: 22, color: "#9b5de5" },
  { name: "Gale Mackerel", water: "pier", weather: "Storm", rarity: "rare", kg: [1.2, 3.6], price: 55, color: "#43aa8b" },
  { name: "Harbour King", water: "pier", weather: "Storm", rarity: "legendary", kg: [6, 14], price: 240, color: "#ef476f" },
  { name: "Reed Carp", water: "reed", weather: "Calm", rarity: "common", kg: [0.6, 2.2], price: 12, color: "#a7c957" },
  { name: "Pond Dace", water: "reed", weather: "Breeze", rarity: "common", kg: [0.2, 0.7], price: 8, color: "#dde5b6" },
  { name: "Moss Pike", water: "reed", weather: "Rain", rarity: "uncommon", kg: [1.5, 4.5], price: 34, color: "#386641" },
  { name: "Firefly Trout", water: "reed", weather: "Calm", rarity: "rare", kg: [0.9, 2.6], price: 70, color: "#f2cc8f" },
  { name: "Storm Eel", water: "reed", weather: "Storm", rarity: "rare", kg: [2, 6], price: 85, color: "#577590" },
  { name: "Old Reedmother", water: "reed", weather: "Rain", rarity: "legendary", kg: [9, 20], price: 320, color: "#6a994e" },
  { name: "Ember Salmon", water: "falls", weather: "Breeze", rarity: "uncommon", kg: [1.8, 5], price: 48, color: "#e76f51" },
  { name: "Ash Char", water: "falls", weather: "Calm", rarity: "common", kg: [0.7, 2], price: 20, color: "#bc6c25" },
  { name: "Cinder Koi", water: "falls", weather: "Rain", rarity: "rare", kg: [2.5, 7], price: 120, color: "#d00000" },
  { name: "Falls Sturgeon", water: "falls", weather: "Storm", rarity: "rare", kg: [8, 22], price: 180, color: "#6d6875" },
  { name: "Magma Gar", water: "falls", weather: "Storm", rarity: "legendary", kg: [12, 30], price: 520, color: "#ff5400" },
  { name: "Mist Grayling", water: "falls", weather: "Rain", rarity: "uncommon", kg: [0.6, 1.9], price: 30, color: "#adb5bd" },
  { name: "Moon Jellyfish", water: "abyss", weather: "Calm", rarity: "uncommon", kg: [0.4, 1.5], price: 60, color: "#caf0f8" },
  { name: "Starlight Ray", water: "abyss", weather: "Breeze", rarity: "rare", kg: [4, 12], price: 210, color: "#90e0ef" },
  { name: "Void Angler", water: "abyss", weather: "Rain", rarity: "rare", kg: [3, 9], price: 260, color: "#7209b7" },
  { name: "Glass Leviathan", water: "abyss", weather: "Storm", rarity: "legendary", kg: [25, 60], price: 1200, color: "#e0fbfc" },
  { name: "Tide Oracle", water: "abyss", weather: "Calm", rarity: "legendary", kg: [5, 11], price: 800, color: "#ffd60a" },
  { name: "Abyss Lanternfish", water: "abyss", weather: "Storm", rarity: "uncommon", kg: [0.3, 1], price: 75, color: "#48cae4" },
];
export function poolFor(waterId, weather, rareBonus = 0, rand = Math.random) {
  const here = SPECIES.filter((s) => s.water === waterId);
  const weighted = here.map((s) => {
    let w = { common: 40, uncommon: 22, rare: 9, legendary: 2.5 }[s.rarity];
    if (s.weather === weather) w *= 2.6;
    if (s.rarity === "rare" || s.rarity === "legendary") w *= 1 + rareBonus * 6;
    return [s, w];
  });
  const total = weighted.reduce((a, [, w]) => a + w, 0);
  let roll = rand() * total;
  for (const [s, w] of weighted) { roll -= w; if (roll <= 0) return s; }
  return weighted[weighted.length - 1][0];
}
export function rollWeight(species, rand = Math.random) {
  const [lo, hi] = species.kg;
  return Math.round((lo + rand() * (hi - lo)) * 10) / 10;
}
