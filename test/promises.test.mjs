// The lab's promises (README, "Promises"): each broken on purpose is caught
// against the record; a miss is owed work in the next briefing; two running
// go to Matt; the ledger is settle's alone; the week in review counts them.

import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { CHECKS, checkPromises, escalated, missedRunning, owed, owedSection, weekOf } from "../tools/promises.mjs";
import { LAB } from "../tools/lib.mjs";
import { makeWorld } from "./helpers.mjs";

const CONFIG = JSON.parse(readFileSync(join(LAB, "config/lab.json"), "utf8"));
const REGION = CONFIG.regions[0];

function scratch(files = {}) {
  const lab = mkdtempSync(join(tmpdir(), "promises-"));
  for (const [path, text] of Object.entries(files)) {
    mkdirSync(join(lab, path, ".."), { recursive: true });
    writeFileSync(join(lab, path), text);
  }
  return lab;
}

test("the regional lens: one regional search per paradigm looked at, or it's owed, naming the region's countries and the paradigms", () => {
  const at = { config: CONFIG, run: { region: REGION.name }, looked: ["photonic", "reversible"] };
  const regional = { source: "openalex", country: REGION.countries.join(",") };
  assert.equal(CHECKS["regional-lens"]({ ...at, searched: [regional, { source: "ukri" }] }).outcome, "kept");
  const missed = CHECKS["regional-lens"]({ ...at, searched: [regional, { source: "openalex" }] });
  assert.equal(missed.outcome, "missed");
  assert.equal(missed.detail, `1 regional search (${REGION.name}) for 2 paradigms looked at`);
  assert.match(missed.owed, new RegExp(`--country ${REGION.countries.join(",")}\`\\) for each of photonic, reversible`));
  assert.equal(CHECKS["regional-lens"]({ ...at, looked: [], searched: [] }), null, "no paradigms, no promise");
  assert.equal(CHECKS["regional-lens"]({ ...at, run: {}, searched: [] }), null, "no region, no promise");
});

test("the kinds of search: each one skipped is named and owed", () => {
  const all = [{ source: "s2" }, { source: "openalex-cites" }, { source: "openalex", country: "jp" }, { source: "nsf" }, { source: "github" }];
  assert.equal(CHECKS["kinds-of-search"]({ looked: ["photonic"], searched: all }).outcome, "kept");
  const missed = CHECKS["kinds-of-search"]({ looked: ["photonic"], searched: all.slice(0, 3) });
  assert.equal(missed.detail, "skipped money, what an outsider can use");
  assert.match(missed.owed, /\(money; what an outsider can use\) for photonic/);
});

test("the rotation: a paradigm past its cycle is late, oldest first; one never looked at is late only once the first cycle is out", () => {
  const list = (paradigms) => scratch({ "state/paradigms.json": JSON.stringify({ paradigms }) });
  const young = list([{ id: "a", name: "A", last_checked: "2026-11-20" }, { id: "b", name: "B", last_checked: null }]);
  const old = list([{ id: "a", name: "A", last_checked: "2026-11-10" }, { id: "b", name: "B", last_checked: null }, { id: "c", name: "C", last_checked: "2026-11-24" }]);
  try {
    const at = { config: CONFIG, lastShift: true };
    assert.equal(CHECKS.rotation({ ...at, lab: young, date: "2026-11-30" }).outcome, "kept", "ten days into the first cycle");
    const late = CHECKS.rotation({ ...at, lab: old, date: "2026-11-30" });
    assert.equal(late.detail, "1 of 3 within 14 days");
    assert.match(late.owed, /oldest first: B \(never\), A \(2026-11-10\)\./);
    assert.equal(CHECKS.rotation({ ...at, lastShift: false, lab: old, date: "2026-11-30" }), null, "the day's, at its last shift");
  } finally {
    rmSync(young, { recursive: true, force: true });
    rmSync(old, { recursive: true, force: true });
  }
});

test("the emphases: one running a week or more needs its notes in seven days; a new one isn't behind yet", () => {
  const lab = scratch({
    "emphases/seam.md": "---\ntitle: The seam\nfrom: 2026-11-01\n---\n\nWhy.\n",
    "emphases/fresh.md": "---\ntitle: Fresh\nfrom: 2026-11-27\n---\n\nWhy.\n",
    "published/lab-2026-11-28-one.md": "---\nkind: notebook\nemphasis: seam\n---\n\n**One**\n",
  });
  try {
    const missed = CHECKS.emphases({ lab, date: "2026-11-29", lastShift: true });
    assert.equal(missed.outcome, "missed");
    assert.equal(missed.detail, "seam 1", "the new one isn't counted");
    assert.match(missed.owed, /A note on The seam \(`emphasis: seam`, 1 in seven days\)\./);
    writeFileSync(join(lab, "published/lab-2026-11-29-two.md"), "---\nkind: notebook\nemphasis: seam\n---\n\n**Two**\n");
    assert.equal(CHECKS.emphases({ lab, date: "2026-11-29", lastShift: true }).outcome, "kept");
  } finally {
    rmSync(lab, { recursive: true, force: true });
  }
});

test("images: half the week's notebooks, experiments and analyses carry one, counted from when the promise began; claims and briefs don't count; an embedded claim isn't an image", () => {
  const note = (body, kind = "notebook") => `---\nkind: ${kind}\n---\n\n**T**\n\nLead.\n\n${body}\n`;
  const lab = scratch({
    "published/lab-2026-11-29-before.md": note("No picture."),
    "published/lab-2026-11-30-chart.md": note('![A chart](fig-rate.svg "Caption.")', "experiment"),
    "published/lab-2026-11-30-embed.md": note("![[lab-2026-11-30-some-claim]]"),
    "published/lab-2026-11-30-claim.md": note("A claim.", "claim"),
  });
  try {
    assert.equal(CHECKS.images({ lab, date: "2026-11-29", lastShift: true }), null, "before it began");
    assert.equal(CHECKS.images({ lab, date: "2026-11-30", lastShift: false }), null, "the day's, at its last shift");
    assert.deepEqual(CHECKS.images({ lab, date: "2026-11-30", lastShift: true }), { outcome: "kept", detail: "1 of 2 with an image" });
    writeFileSync(join(lab, "published/lab-2026-12-01-plain.md"), note("Words only.", "analysis"));
    const missed = CHECKS.images({ lab, date: "2026-12-01", lastShift: true });
    assert.equal(missed.detail, "1 of 3 with an image");
    assert.match(missed.owed, /`change_note:`\): lab-2026-12-01-plain, lab-2026-11-30-embed\.$/);
    assert.equal(CHECKS.images({ lab, date: "2026-12-07", lastShift: true }).detail, "0 of 1 with an image", "seven days, not eight");
  } finally {
    rmSync(lab, { recursive: true, force: true });
  }
});

test("maths: two notes in seven days, as the site would draw it; a price or code isn't maths; not behind before a week has passed", () => {
  const note = (body) => `---\nkind: notebook\n---\n\n**T**\n\n${body}\n`;
  const lab = scratch({
    "published/lab-2026-11-29-before.md": note("Energy $E = mc^2$."),
    "published/lab-2026-11-30-price.md": note("It costs $5 and $10, and `$x$` in code."),
    "published/lab-2026-11-30-inline.md": note("The bound is $k_B T \\ln 2$ per bit."),
  });
  try {
    assert.equal(CHECKS.maths({ lab, date: "2026-11-29", lastShift: true }), null, "before it began");
    assert.equal(CHECKS.maths({ lab, date: "2026-12-02", lastShift: true }), null, "one, but the week isn't out");
    const missed = CHECKS.maths({ lab, date: "2026-12-06", lastShift: true });
    assert.equal(missed.outcome, "missed");
    assert.equal(missed.detail, "1 of 2 with maths");
    assert.match(missed.owed, /1 more this week keeps the promise\./);
    writeFileSync(join(lab, "published/lab-2026-12-01-display.md"), note("$$\\frac{a}{b}$$"));
    assert.deepEqual(CHECKS.maths({ lab, date: "2026-12-01", lastShift: true }), { outcome: "kept", detail: "2 of 3 with maths" }, "kept as soon as it's met");
  } finally {
    rmSync(lab, { recursive: true, force: true });
  }
});

test("the floor and the monthly visibility check", () => {
  assert.deepEqual(CHECKS["daily-floor"]({ lastShift: true, dayTotal: 3, floor: 5 }), { outcome: "missed", detail: "3 of 5" });
  assert.equal(CHECKS["daily-floor"]({ lastShift: true, dayTotal: 5, floor: 5 }).outcome, "kept");
  const lab = scratch({ "audits/visibility.md": "# Visibility log\n\n- 2026-11-02: q1, not found\n" });
  try {
    assert.equal(CHECKS["visibility-check"]({ lab, date: "2026-11-20", lastShift: true }).outcome, "kept");
    const missed = CHECKS["visibility-check"]({ lab, date: "2026-12-01", lastShift: true });
    assert.equal(missed.outcome, "missed");
    assert.match(missed.owed, /The monthly visibility check for December 2026/);
  } finally {
    rmSync(lab, { recursive: true, force: true });
  }
});

test("the ledger: what's owed is each promise's latest miss; two running is for Matt; a kept one clears it; the week counts both", () => {
  const line = (date, id, outcome, owedText = "do it") => ({ date, shift: 1, id, outcome, detail: "d", ...(outcome === "missed" && owedText ? { owed: owedText } : {}) });
  const ledger = [
    line("2026-11-20", "regional-lens", "missed"),
    line("2026-11-21", "regional-lens", "missed", "the latest"),
    line("2026-11-20", "rotation", "missed"),
    line("2026-11-21", "rotation", "kept"),
    line("2026-11-14", "daily-floor", "missed", null),
  ];
  assert.equal(missedRunning(ledger, "regional-lens"), 2);
  assert.equal(missedRunning(ledger, "rotation"), 0);
  assert.deepEqual(owed(ledger).map((o) => [o.id, o.owed, o.running]), [["regional-lens", "the latest", 2]]);
  assert.deepEqual(escalated(ledger).map((e) => e.id), ["regional-lens"]);
  assert.deepEqual(weekOf(ledger, "2026-11-15").map((p) => [p.id, p.kept, p.missed]), [["regional-lens", 0, 2], ["rotation", 1, 1]], "the week's, not before");
  const section = owedSection(ledger).join("\n");
  assert.match(section, /^## Owed\n\n/);
  assert.match(section, /- \*\*every paradigm looked at gets a search in the night's region\*\* \(missed 2026-11-21, shift 1; 2 checks running, so Matt has been told\): the latest/);
  assert.deepEqual(owedSection([]), []);
  assert.deepEqual(checkPromises({ config: CONFIG, run: {}, date: "2026-11-21", shift: 1, lastShift: false, looked: [], searched: [], dayTotal: 0, floor: 5 }), [], "nothing applies, nothing recorded");
});

test("through the nights: a miss is owed first thing next shift; a shift's edit to the ledger is put back; two running reach the brief and the week's asks; kept clears it", () => {
  const w = makeWorld();
  const read = (p) => readFileSync(join(w.lab, p), "utf8");
  const write = (p, s) => writeFileSync(join(w.lab, p), s);
  const ledger = () => read("state/promises.jsonl").trim().split("\n").map((l) => JSON.parse(l));
  const shift = (date, n, { looked = [], searches = [] } = {}) => {
    w.node(w.lab, ["tools/prepare.mjs"], `${date}T0${n === 1 ? 2 : 5}:00:00Z`, n === 2 ? { LAB_SHIFT: "2" } : {});
    const run = JSON.parse(read("state/run.json"));
    write("state/run.json", JSON.stringify({ ...run, paradigms: looked }));
    for (const id of looked) write(`outbox/lab-${date}-paradigm-${id}-${n}.md`, `---\nkind: paradigm\nparadigm: ${id}\n---\n\n**${id}**\n\nNothing new.\n`);
    write("state/search-log.jsonl", searches.map((s) => JSON.stringify({ date, shift: n, query: "q", ...s })).join("\n") + (searches.length ? "\n" : ""));
    write("MORNING.md", "The shift.\n");
    write("state/claude-output.json", JSON.stringify({ total_cost_usd: 0.1, num_turns: 3, is_error: false }));
    return run;
  };
  const settle = (date, n) => {
    w.node(w.lab, ["tools/settle.mjs"], `${date}T0${n === 1 ? 3 : 6}:00:00Z`, n === 2 ? { LAB_SHIFT: "2" } : {});
    w.commit();
  };
  try {
    w.publish("2026-11-20T00:00:00Z");
    write("state/paradigms.json", JSON.stringify({ paradigms: ["photonic", "reversible"].map((id) => ({ id, name: `Paradigm ${id}`, group: "G", last_checked: null })) }));
    w.commit();

    const first = shift("2026-11-21", 1, { looked: ["photonic"], searches: [{ source: "openalex" }] });
    settle("2026-11-21", 1);
    const missed = ledger().find((l) => l.id === "regional-lens");
    assert.equal(missed.outcome, "missed");
    assert.match(read("MORNING.md"), /- Promise missed: every paradigm looked at gets a search in the night's region \(0 regional searches/);

    shift("2026-11-21", 2);
    const briefing = read("state/tonight.md");
    assert.ok(briefing.indexOf("## Owed") > 0 && briefing.indexOf("## Owed") < briefing.indexOf("Run kind:"), "owed work opens the briefing, after the mission");
    assert.match(briefing, new RegExp(`- \\*\\*every paradigm looked at gets a search in the night's region\\*\\* \\(missed 2026-11-21, shift 1\\): The regional lens for ${first.region}`));
    const before = read("state/promises.jsonl");
    write("state/promises.jsonl", "");
    settle("2026-11-21", 2);
    assert.ok(read("state/promises.jsonl").startsWith(before), "the shift's edit put back");
    assert.match(read("MORNING.md"), /The promises ledger \(state\/promises\.jsonl\) was edited during the shift; put back\./);
    assert.ok(ledger().some((l) => l.date === "2026-11-21" && l.shift === 2 && l.id === "daily-floor"), "the day's own checks at its last shift");

    shift("2026-11-22", 1, { looked: ["reversible"], searches: [{ source: "openalex" }] });
    settle("2026-11-22", 1);
    const ask = /The lab has missed a promise 2 checks running: every paradigm looked at gets a search in the night's region/;
    assert.match(read("published/lab-2026-11-22-brief.md"), ask, "in the brief");
    const attention = read("state/attention.jsonl").trim().split("\n").map((l) => JSON.parse(l)).at(-1);
    assert.ok(attention.asks.some((a) => ask.test(a)), "among the asks the week in review reports");

    shift("2026-11-23", 1, { looked: ["photonic"], searches: [{ source: "openalex", country: "jp" }] });
    settle("2026-11-23", 1);
    shift("2026-11-23", 2);
    assert.ok(!/in the night's region\*\*/.test(read("state/tonight.md")), "kept: no longer owed");
  } finally {
    w.dispose();
  }
});

test("figures: a third of the week's notebooks, experiments and analyses carry a chart, a table or a diagram; art and gists don't count for it", () => {
  const note = (body, kind = "notebook") => `---\nkind: ${kind}\n---\n\n**T**\n\nLead.\n\n${body}\n`;
  const lab = scratch({
    "published/lab-2026-12-11-before.md": note("No chart."),
    "published/lab-2026-12-12-table.md": note('![A table of energies](fig-energy.svg "Caption.")', "analysis"),
    "published/lab-2026-12-12-art.md": note('![An artwork](art-tide.png "Caption.")'),
    "published/lab-2026-12-12-gist.md": note('![A gist](gist-wall.svg "Caption.")'),
  });
  try {
    assert.equal(CHECKS.figures({ lab, date: "2026-12-11", lastShift: true }), null, "before it began");
    assert.deepEqual(CHECKS.figures({ lab, date: "2026-12-12", lastShift: true }), { outcome: "kept", detail: "1 of 3 with a chart, table or diagram" });
    writeFileSync(join(lab, "published/lab-2026-12-13-plain.md"), note("Words.", "experiment"));
    const missed = CHECKS.figures({ lab, date: "2026-12-13", lastShift: true });
    assert.equal(missed.outcome, "missed");
    assert.match(missed.owed, /figure\.mjs table/);
  } finally {
    rmSync(lab, { recursive: true, force: true });
  }
});
