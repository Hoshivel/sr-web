/*
  The subpage copy (src/i18n/pages.ts) has to line up across the four locales.

  The `PagesCopy` type makes every locale carry every field, but it cannot see
  array lengths or ids: a locale with one FAQ answer fewer, a section id typed
  differently (which breaks every link into it) or a skill in another order all
  compile. These checks compare each locale's shape with zh-Hant, the source.
*/
import assert from "node:assert/strict";
import test from "node:test";

import { pages, CHARACTER_IDS } from "../src/i18n/pages.ts";
import { ui } from "../src/i18n/ui.ts";
import { CHARACTERS } from "../src/config/characters.ts";

const source = pages["zh-Hant"];

// Fields whose value must be identical in every locale: they are anchors and
// link targets, not prose.
const STRUCTURAL = new Set(["id", "link"]);

/** The copy with every translatable string blanked, keeping structure and ids. */
const shape = (value, key = "") => {
  if (Array.isArray(value)) return value.map((item) => shape(item));
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.keys(value).sort().map((k) => [k, shape(value[k], k)]));
  }
  if (STRUCTURAL.has(key)) return value;
  return typeof value;
};

/** Every string in the copy, with the path it sits at. */
const strings = (value, path = "") =>
  typeof value === "string"
    ? [[path, value]]
    : Object.entries(value ?? {}).flatMap(([k, v]) => strings(v, path ? `${path}.${k}` : k));

for (const [locale, copy] of Object.entries(pages)) {
  test(`${locale}: same pages, sections, questions and character dossiers as zh-Hant`, () => {
    assert.deepEqual(shape(copy), shape(source));
  });

  test(`${locale}: every string is filled in`, () => {
    for (const [path, value] of strings(copy)) {
      assert.ok(value.trim(), `${locale}: ${path} is empty`);
    }
  });
}

test("the character list, the copy and the dictionary name the same characters", () => {
  assert.deepEqual(CHARACTERS.map((c) => c.id), [...CHARACTER_IDS], "src/config/characters.ts order");
  for (const [locale, copy] of Object.entries(pages)) {
    assert.deepEqual(Object.keys(copy.character), [...CHARACTER_IDS], `${locale}: character order`);
    for (const id of CHARACTER_IDS) {
      for (const field of ["name", "role", "epithet", "seeking", "element"]) {
        assert.ok(ui[locale][`char.${id}.${field}`], `${locale}: char.${id}.${field} is missing from ui.ts`);
      }
    }
  }
});

test("every character dossier carries biography, traits and episodes with no skill tables", () => {
  for (const [locale, copy] of Object.entries(pages)) {
    for (const [id, character] of Object.entries(copy.character)) {
      assert.ok(character.biography.length >= 2, `${locale}.${id}: expected at least 2 biography paragraphs`);
      assert.ok(character.notes.length >= 3, `${locale}.${id}: expected at least 3 dossier notes`);
      for (const note of character.notes) {
        assert.ok(note.label.trim() && note.text.trim(), `${locale}.${id}: empty dossier note`);
      }
      assert.ok(character.episodes.length >= 2, `${locale}.${id}: expected at least 2 episodes`);
      for (const ep of character.episodes) {
        assert.ok(ep.title.trim() && ep.text.trim(), `${locale}.${id}: empty episode`);
      }
      for (const legacy of ["style", "passives", "core", "cards"]) {
        assert.ok(!(legacy in character), `${locale}.${id}: legacy skill field "${legacy}" must not exist`);
      }
    }
  }
});

test("section and question ids are unique within their page", () => {
  for (const [page, items] of [
    ["world", source.world.sections],
    ["gameplay", source.gameplay.sections],
    ["faq", source.faq.entries],
  ]) {
    const ids = items.map((item) => item.id);
    assert.equal(new Set(ids).size, ids.length, `${page}: duplicate fragment ids`);
    // The world page's chapter list owns #chapters (home links point at it).
    if (page === "world") assert.ok(!ids.includes("chapters"), "world: #chapters is the chapter list");
  }
});

test("PVP promise stays unconditional across Chinese locales", () => {
  const zhHantModes = pages["zh-Hant"].faq.entries.find((e) => e.id === "modes")?.a.join("\n") ?? "";
  const zhCNModes = pages["zh-CN"].faq.entries.find((e) => e.id === "modes")?.a.join("\n") ?? "";
  assert.ok(zhHantModes.length > 0, "zh-Hant faq modes entry missing");
  assert.ok(zhCNModes.length > 0, "zh-CN faq modes entry missing");
  assert.doesNotMatch(zhHantModes, /主動/);
  assert.doesNotMatch(zhCNModes, /主动/);
});

test("en and ja gameplay copy align with 3D elevation selling points", () => {
  assert.match(pages.en.gameplay.description, /\b3D\b/);
  assert.match(pages.en.gameplay.lead, /\b3D\b/);
  assert.match(pages.en.gameplay.lead, /\b(?:elevated|high ground)\b/i);
  assert.match(pages.ja.gameplay.description, /高低差/);
  assert.match(pages.ja.gameplay.description, /立体/);
  assert.match(pages.ja.gameplay.lead, /立体/);
  assert.match(pages.ja.gameplay.lead, /高所/);
});
