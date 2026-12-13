import { test } from "node:test";
import assert from "node:assert/strict";
import { WATERS, WEATHERS, BAITS, SPECIES, poolFor, rollWeight } from "../game/src/data.js";

test("title numbers are real: 24 species, 4 waters, 4 weathers, 3 baits", () => {
  assert.equal(SPECIES.length, 24);
  assert.equal(WATERS.length, 4);
  assert.equal(WEATHERS.length, 4);
  assert.equal(BAITS.length, 3);
});

test("every water has exactly 6 species incl. a legendary", () => {
  for (const w of WATERS) {
    const here = SPECIES.filter((s) => s.water === w.id);
    assert.equal(here.length, 6, w.name);
    assert.ok(here.some((s) => s.rarity === "legendary"), w.name);
    assert.ok(here.some((s) => s.weather === "Storm"), w.name);
  }
});

test("species names unique, weights and prices sane", () => {
  assert.equal(new Set(SPECIES.map((s) => s.name)).size, 24);
  for (const s of SPECIES) {
    assert.ok(s.kg[0] > 0 && s.kg[1] > s.kg[0], s.name);
    assert.ok(s.price > 0, s.name);
    assert.ok(WEATHERS.includes(s.weather), s.name);
  }
});

test("poolFor only returns fish from the chosen water", () => {
  let seed = 99; const rand = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
  for (const w of WATERS) for (let i = 0; i < 300; i++) assert.equal(poolFor(w.id, "Storm", 0.18, rand).water, w.id);
});

test("storm weather really does raise storm fish", () => {
  let seed = 7; const rand = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
  let storm = 0, calm = 0;
  for (let i = 0; i < 4000; i++) { if (poolFor("abyss", "Storm", 0, rand).weather === "Storm") storm++; }
  for (let i = 0; i < 4000; i++) { if (poolFor("abyss", "Calm", 0, rand).weather === "Storm") calm++; }
  assert.ok(storm > calm * 1.8, `storm ${storm} vs calm ${calm}`);
});

test("rollWeight stays inside the species range", () => {
  for (const s of SPECIES) for (let i = 0; i < 50; i++) {
    const kg = rollWeight(s);
    assert.ok(kg >= s.kg[0] - 0.05 && kg <= s.kg[1] + 0.05, s.name);
  }
});
