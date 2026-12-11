// Pictures that are dependable and varied (roadmap r52): the compositions,
// the new forms, and the lab's record of its plates. No model, no network.

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { checkImage, compose, COMPOSITIONS, FORMS, nextComposition, plateMarks, repeats, sketch } from "../tools/figure.mjs";
import { makeWorld } from "./helpers.mjs";

test("pictures: every composition draws a sound plate in the house style, the same for a seed, different across kinds", () => {
  const formsOf = new Map();
  for (const kind of Object.keys(COMPOSITIONS)) {
    for (const seed of [1, 2, 9]) {
      const spec = compose(kind, seed);
      const svg = sketch(spec);
      assert.equal(svg, sketch(compose(kind, seed)), `${kind} ${seed}: seeded`);
      assert.ok(!/NaN|undefined/.test(svg), `${kind} ${seed}: no broken numbers`);
      assert.deepEqual(checkImage(Buffer.from(svg), "plate-x.svg").problems, [], `${kind} ${seed}: in the house style, under the size limit`);
      assert.equal((svg.match(/#c8553d/gi) ?? []).length > 0, true, `${kind}: the vermilion, on what to look at`);
      const marks = plateMarks(Buffer.from(svg));
      assert.equal(marks.composition, kind);
      formsOf.set(kind, marks.forms);
    }
  }
  assert.equal(new Set(formsOf.values()).size, Object.keys(COMPOSITIONS).length, "no two kinds drawn with the same forms");
  for (const form of ["branch", "cells", "lattice", "wave", "field", "rings", "strata"]) {
    assert.ok([...formsOf.values()].some((f) => f.split(" ").includes(form)), `${form} is used by a composition`);
    assert.ok(FORMS.includes(form));
  }
  assert.throws(() => compose("collage"), /no such composition as collage/);
  assert.equal(plateMarks(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"></svg>')), null, "a plate drawn otherwise");
});

test("pictures: a plate that repeats the last kind or a recent set of forms is named; the next kind is the one drawn longest ago", () => {
  const log = [
    { note: "a", forms: "blob flow spiral trail", composition: null },
    { note: "b", forms: "branch flow blob", composition: "growth" },
    { note: "c", forms: "cells blob trail", composition: "colony" },
  ];
  assert.match(repeats({ note: "d", forms: "x", composition: "colony" }, log), /is a colony again, like c's/);
  assert.match(repeats({ note: "d", forms: "blob flow spiral trail", composition: null }, log), /same forms \(blob flow spiral trail\) as a's/);
  assert.equal(repeats({ note: "d", forms: "blob flow spiral trail", composition: null }, log, 2), null, "outside the window");
  assert.equal(repeats({ note: "d", forms: "lattice rings", composition: "network" }, log), null);
  assert.equal(nextComposition([]), "colony", "never drawn first, the old specimen last");
  assert.equal(nextComposition(log), "network", "growth and colony were drawn; the next unused in order");
  const all = Object.keys(COMPOSITIONS).map((k, i) => ({ note: `n${i}`, composition: k }));
  assert.equal(nextComposition([...all, { note: "z", composition: "colony" }]), "growth", "all drawn: the one drawn longest ago");
});

test("pictures: settle records each plate, names a repeat; the briefing shows the last ones and suggests a kind", async () => {
  const w = makeWorld();
  const read = (p) => readFileSync(join(w.lab, p), "utf8");
  try {
    w.publish("2026-11-20T00:00:00Z");
    w.node(w.lab, ["tools/prepare.mjs"], "2026-11-21T02:00:00Z");
    assert.match(read("state/tonight.md"), /## Pictures lately\n\nNone recorded yet\.\n\nFor tonight's pictures, start from a kind the lab hasn't drawn lately: `node tools\/figure\.mjs compose colony <seed> plate\.json`/);
    const note = (name, kind, seed) => {
      mkdirSync(join(w.lab, "outbox", name), { recursive: true });
      writeFileSync(join(w.lab, "outbox", name, "plate-idea.svg"), sketch(compose(kind, seed)));
      writeFileSync(join(w.lab, "outbox", `${name}.md`), `---\nkind: notebook\ntitle_drafts: a | b | c\n---\n\n**${name.replace(/-/g, " ")} reaches a result**\n\nIts lead.\n\n![A picture of the idea, for a reader who can't see it](plate-idea.svg "The idea.")\n`);
    };
    note("lab-2026-11-21-first", "colony", 1);
    note("lab-2026-11-21-second", "colony", 2);
    writeFileSync(join(w.lab, "state/claude-output.json"), JSON.stringify({ total_cost_usd: 0.1, num_turns: 3, is_error: false }));
    w.node(w.lab, ["tools/settle.mjs"], "2026-11-21T03:00:00Z");
    const log = read("state/plates.jsonl").trim().split("\n").map((l) => JSON.parse(l));
    assert.deepEqual(log.map((p) => [p.note, p.composition, p.date]), [["lab-2026-11-21-first", "colony", "2026-11-21"], ["lab-2026-11-21-second", "colony", "2026-11-21"]]);
    assert.match(read("MORNING.md"), /- lab-2026-11-21-second's plate is a colony again, like lab-2026-11-21-first's: vary the pictures/);
    w.commit();
    w.node(w.lab, ["tools/prepare.mjs"], "2026-11-22T02:00:00Z");
    const tonight = read("state/tonight.md");
    assert.match(tonight, /## Pictures lately\n\n- 2026-11-21, lab-2026-11-21-second: a colony\n- 2026-11-21, lab-2026-11-21-first: a colony\n\nFor tonight's pictures, start from a kind the lab hasn't drawn lately: `node tools\/figure\.mjs compose growth/);
  } finally {
    w.dispose();
  }
});
