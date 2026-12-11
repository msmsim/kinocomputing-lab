// Pictures that are dependable and varied (roadmap r52): the compositions,
// the new forms, and the lab's record of its plates. No model, no network.

import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { Resvg } from "@resvg/resvg-js";
import { join } from "node:path";
import { checkImage, compose, COMPOSITIONS, FORMS, imageKind, nextComposition, parseCsv, plateMarks, repeats, sketch, table } from "../tools/figure.mjs";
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
    assert.match(read("state/tonight.md"), /## Pictures lately\n\nNone recorded yet\.\n\nTonight's art[^\n]*\nFor a gist drawn with the sketch tool, a composition the lab hasn't drawn lately: `node tools\/figure\.mjs compose colony <seed> spec\.json`/);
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
    assert.match(read("MORNING.md"), /- lab-2026-11-21-second's picture is a colony again, like lab-2026-11-21-first's: vary them/);
    w.commit();
    w.node(w.lab, ["tools/prepare.mjs"], "2026-11-22T02:00:00Z");
    const tonight = read("state/tonight.md");
    assert.match(tonight, /## Pictures lately\n\n- 2026-11-21, lab-2026-11-21-second: a plate, a colony\n- 2026-11-21, lab-2026-11-21-first: a plate, a colony\n\n[^\n]*\nFor a gist drawn with the sketch tool, a composition the lab hasn't drawn lately: `node tools\/figure\.mjs compose growth/);
  } finally {
    w.dispose();
  }
});

// Art: its own ground and colours, a PNG from pixels.
const artPng = (hue = "#3a0ca3") => new Resvg(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450"><rect width="800" height="450" fill="#101820"/><circle cx="400" cy="225" r="160" fill="${hue}"/><circle cx="460" cy="200" r="60" fill="#ffd166"/></svg>`).render().asPng();

test("three kinds: art keeps its own ground and colours; a gist keeps the house rules; a table is a figure", () => {
  assert.deepEqual(["art-tide.png", "gist-wall.svg", "plate-old.svg", "fig-energy.svg", "chart.svg"].map(imageKind), ["art", "gist", "plate", "figure", "figure"]);
  const ground = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 300"><rect width="640" height="300" fill="#112233"/><path stroke="#ff00ff" d="M0 0L9 9"/></svg>';
  assert.deepEqual(checkImage(Buffer.from(ground), "art-night.svg").problems, [], "art: any palette, its own ground");
  assert.deepEqual(checkImage(artPng(), "art-x.png").problems, [], "art as a PNG, opaque");
  const gist = checkImage(Buffer.from(ground), "gist-night.svg").problems.join(" ");
  assert.match(gist, /background/);
  assert.match(gist, /outside the house palette/);
  assert.match(checkImage(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 9"><script>x</script></svg>'), "art-bad.svg").problems.join(), /has a script/, "art is still safe");
  assert.match(checkImage(Buffer.alloc(2_100_000, 1), "art-huge.png").problems.join(), /isn't a PNG|at most 2000 KB/);

  const rows = parseCsv('Model,"Energy, per run",Skill\nHRES,"1,000 kWh",—\nGraphCast,0.8 kWh,90%\n');
  assert.deepEqual(rows, [["Model", "Energy, per run", "Skill"], ["HRES", "1,000 kWh", "—"], ["GraphCast", "0.8 kWh", "90%"]]);
  const svg = table(rows, { mark: 2, note: "Source: the lab." });
  assert.deepEqual(checkImage(Buffer.from(svg), "fig-energy.svg").problems, [], "in the house style");
  assert.match(svg, /<text[^>]*text-anchor="end"[^>]*>90%<\/text>/, "numbers to the right");
  assert.match(svg, /<text[^>]*font-weight="600"[^>]*>Model<\/text>/, "the header bold");
  assert.match(svg, /<rect[^>]*fill="#c8553d"/, "the marked row");
  assert.throws(() => table([["a"]]), /header and at least one row/);
  assert.throws(() => table([["A very long header indeed", "Another very long header", "And a third long header"], ["x", "y", "z"]]), /more than the 640 of a column/);
  assert.throws(() => table([["a"], ...Array.from({ length: 15 }, () => ["1"])]), /at most 14/);
});

test("art: the brief opens with art, shown as made; how it was made is recorded, and the same way twice is named", async () => {
  const w = makeWorld();
  const read = (p) => readFileSync(join(w.lab, p), "utf8");
  const page = () => readFileSync([join(w.kino, "notes/lab-2026-11-21-brief.html"), join(w.lab, "held/notes/lab-2026-11-21-brief.html")].find((p) => existsSync(p)), "utf8");
  const art = (file, bytes, meta) => {
    mkdirSync(join(w.lab, "outbox/brief"), { recursive: true });
    writeFileSync(join(w.lab, `outbox/brief/${file}`), bytes);
    writeFileSync(join(w.lab, "outbox/brief/picture.json"), JSON.stringify({ file, alt: "A violet sun with a gold moon over a dark ground", caption: "What the day felt like.", ...meta }));
  };
  const shift = (at, env = {}) => {
    writeFileSync(join(w.lab, "MORNING.md"), "# Morning\n\nTonight the lab watched a cell remember.\n");
    writeFileSync(join(w.lab, "state/claude-output.json"), JSON.stringify({ total_cost_usd: 0.2, num_turns: 3, is_error: false }));
    w.node(w.lab, ["tools/settle.mjs"], at, env);
  };
  try {
    w.publish("2026-11-20T00:00:00Z");
    w.node(w.lab, ["tools/prepare.mjs"], "2026-11-21T02:23:00Z");
    art("art-sun.png", artPng(), { made_with: "two discs in Pillow" });
    shift("2026-11-21T03:00:00Z");
    assert.match(page(), /<figure class="art"><img src="https:\/\/www\.kinocomputing\.com\/media\/[0-9a-f]{16}\.png"/);
    const log = read("state/plates.jsonl").trim().split("\n").map((l) => JSON.parse(l));
    assert.deepEqual(log.map((p) => [p.note, p.kind, p.made_with]), [["lab-2026-11-21-brief", "art", "two discs in Pillow"]]);
    w.commit();
    w.node(w.lab, ["tools/prepare.mjs"], "2026-11-21T05:07:00Z", { LAB_SHIFT: "2" });
    assert.match(read("state/tonight.md"), /- 2026-11-21, lab-2026-11-21-brief: art, made with two discs in Pillow/);
    art("art-sun2.png", artPng("#7209b7"), { made_with: "Two discs in Pillow" });
    shift("2026-11-21T06:00:00Z", { LAB_SHIFT: "2" });
    assert.match(read("MORNING.md"), /lab-2026-11-21-brief's art is made the same way as lab-2026-11-21-brief's \(Two discs in Pillow\)/);
    w.node(w.lab, ["tools/prepare.mjs"], "2026-11-21T06:30:00Z", { LAB_SHIFT: "2" });
    art("art-sun3.png", artPng("#4361ee"), {});
    shift("2026-11-21T07:00:00Z", { LAB_SHIFT: "2" });
    assert.match(read("MORNING.md"), /The day's art doesn't say how it was made/);
    art("art-nebula.png", artPng("#560bad"), { made_with: "a Hubble image, posterised", sources: [{ url: "https://commons.wikimedia.org/wiki/File:Pillars.jpg", credit: "NASA, ESA and the Hubble Heritage Team", licence: "Public domain" }] });
    shift("2026-11-21T07:10:00Z", { LAB_SHIFT: "2" });
    assert.match(read("published/lab-2026-11-21-brief.md"), /"What the day felt like\. Made from: NASA, ESA and the Hubble Heritage Team \(Public domain\)\."\)/, "the credit in the caption");
    for (const [licence, why] of [["CC BY-NC 4.0", /public domain, CC0, CC BY or CC BY-SA only/], ["All rights reserved", /public domain, CC0, CC BY or CC BY-SA only/], ["", /without its link, credit and licence/]]) {
      art("art-bad.png", artPng("#480ca8"), { made_with: "x", sources: [{ url: "https://example.org/a.jpg", credit: "Someone", licence }] });
      shift("2026-11-21T07:20:00Z", { LAB_SHIFT: "2" });
      assert.match(read("MORNING.md"), why, licence);
    }
    art("diagram.svg", "<svg/>", {});
    shift("2026-11-21T07:30:00Z", { LAB_SHIFT: "2" });
    assert.match(read("MORNING.md"), /the day's picture is art \(art-….svg or .png\)/);
  } finally {
    w.dispose();
  }
});
