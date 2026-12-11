// The lab's promises (README, "Promises"): what it owes, and how often, each
// checked by settle against the record (the search log, the paradigm list,
// what's published, the audits), never against what the shift says it did.
//
// Each check gives kept or missed, and for a miss, what's owed: the next
// shift's briefing opens with it (tools/prepare.mjs, "Owed"). A promise
// missed at two checks running goes to Matt, in the brief and among the
// week's asks. Every check is a line in state/promises.jsonl, the ledger,
// which settle keeps append-only, so a slipping promise shows over weeks.
//
// To add one: a line in PROMISES, its check in CHECKS, and a test that
// breaks it on purpose (test/promises.test.mjs).

import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { coverage, currentOn, readEmphases, WEEKLY } from "./emphases.mjs";
import { frontMatter } from "./lib.mjs";
import { hasMaths } from "./render.mjs";

/** The kinds of note a picture usually helps (claims, paradigm entries and the brief have their own rules). */
export const ILLUSTRATED = ["notebook", "experiment", "analysis"];
/** At least this share of the week's notebooks, experiments and analyses carry a figure or a plate. */
export const IMAGE_SHARE = 0.5;
/** At least this many of the week's notes use maths. */
export const MATHS_WEEKLY = 2;
/** At least this share of the same notes carry a chart, a table or a diagram (a `fig-` image): the pragmatic kind. */
export const FIGURE_SHARE = 1 / 3;
/** That promise began on this day. */
export const FIGURES_FROM = "2026-12-12";
/** The monthly review of the paradigm list began on this day. */
export const REVIEWS_FROM = "2026-12-12";
/** Whether the paradigm list was reviewed in `month` (YYYY-MM): a section for it in audits/paradigm-list.md. */
export const reviewedIn = (lab, month) => {
  const path = join(lab, "audits/paradigm-list.md");
  return existsSync(path) && new RegExp(`^## ${month}\\b`, "m").test(readFileSync(path, "utf8"));
};
/** Both began on this day: notes from before it don't count for or against them. */
export const PICTURES_FROM = "2026-11-30";

/** The kinds of looking a paradigm pass owes (AGENT.md, "Where to look"), each as how the search log shows it. */
export const KINDS = {
  "literature beyond OpenAlex and arXiv": (s) => ["s2", "europepmc"].includes(s.source),
  "a citation trail": (s) => /-(?:cites|refs)$/.test(s.source),
  "the regional lens": (s) => Boolean(s.country) || ["ukri", "openaire"].includes(s.source),
  "money": (s) => ["nsf", "nih", "ukri", "openaire", "edgar"].includes(s.source),
  "what an outsider can use": (s) => ["github", "zenodo"].includes(s.source) || s.patents,
};

export const PROMISES = [
  { id: "regional-lens", what: "every paradigm looked at gets a search in the night's region", when: "each shift that looks at paradigms" },
  { id: "kinds-of-search", what: "a paradigm pass uses every kind of looking", when: "each shift that looks at paradigms" },
  { id: "rotation", what: "every paradigm is looked at within its cycle", when: "daily" },
  { id: "emphases", what: `each emphasis running a week or more gets at least ${WEEKLY} notes in any seven days`, when: "daily" },
  { id: "daily-floor", what: "the day publishes at least its floor of notes", when: "daily" },
  { id: "images", what: `at least ${IMAGE_SHARE * 100}% of the notebooks, experiments and analyses in any seven days carry a figure or a plate`, when: "daily" },
  { id: "figures", what: `at least a third of the notebooks, experiments and analyses in any seven days carry a chart, a table or a diagram`, when: "daily" },
  { id: "maths", what: `at least ${MATHS_WEEKLY} notes in any seven days put a quantity or a relation as maths`, when: "daily" },
  { id: "paradigm-review", what: "the list of paradigms is reviewed, and the spaces between them searched, each month", when: "monthly" },
  { id: "visibility-check", what: "the monthly visibility check is done in the month's first shift", when: "monthly" },
];
export const WHAT = Object.fromEntries(PROMISES.map((p) => [p.id, p.what]));

const days = (a, b) => Math.round((Date.parse(`${a}T00:00:00Z`) - Date.parse(`${b}T00:00:00Z`)) / 86_400_000);
const IMAGE = /^!\[[^\]]*\]\(/m;
const FIGURE = /^!\[[^\]]*\]\(\s*fig-/m;

/** The published notes of the seven days to `date`: { name, kind, day, body }. */
export function weekNotes(lab, date, from = "") {
  const dir = join(lab, "published");
  if (!existsSync(dir)) return [];
  return readdirSync(dir).filter((f) => f.endsWith(".md")).flatMap((file) => {
    const day = file.match(/^lab-(\d{4}-\d{2}-\d{2})-/)?.[1];
    if (!day || day > date || day < from || days(date, day) >= 7) return [];
    const { data, body } = frontMatter(readFileSync(join(dir, file), "utf8"));
    return [{ name: file.replace(/\.md$/, ""), kind: data.kind, day, body }];
  });
}

const list = (names, most = 8) => (names.length > most ? `${names.slice(0, most).join(", ")} and ${names.length - most} more` : names.join(", "));

/**
 * Tonight's checks. `at`: { lab, config, run, date, shift, lastShift,
 * looked (paradigm ids published this shift), searched (this shift's search
 * log), dayTotal, floor }. Each check returns null when it doesn't apply
 * tonight, or { outcome, detail, owed }.
 */
export const CHECKS = {
  "regional-lens": ({ config, run, looked, searched }) => {
    const region = (config.regions ?? []).find((r) => r.name === run.region);
    if (!region || !looked.length) return null;
    const regional = searched.filter(KINDS["the regional lens"]).length;
    const detail = `${regional} regional search${regional === 1 ? "" : "es"} (${region.name}) for ${looked.length} paradigm${looked.length === 1 ? "" : "s"} looked at`;
    if (regional >= looked.length) return { outcome: "kept", detail };
    return { outcome: "missed", detail, owed: `The regional lens for ${region.name}: an OpenAlex search limited to its institutions (\`--country ${region.countries.join(",")}\`) for each of ${list(looked)}, and anything it changes in their entries.` };
  },
  "kinds-of-search": ({ looked, searched }) => {
    if (!looked.length) return null;
    const skipped = Object.entries(KINDS).filter(([, is]) => !searched.some(is)).map(([kind]) => kind);
    if (!skipped.length) return { outcome: "kept", detail: "every kind" };
    return { outcome: "missed", detail: `skipped ${skipped.join(", ")}`, owed: `Searches the last paradigm pass skipped (${skipped.join("; ")}) for ${list(looked)} (AGENT.md, "Where to look").` };
  },
  rotation: ({ lab, config, date, lastShift }) => {
    if (!lastShift) return null;
    const cycle = config.paradigms?.cycle_days ?? 14;
    const path = join(lab, "state/paradigms.json");
    const paradigms = existsSync(path) ? JSON.parse(readFileSync(path, "utf8")).paradigms ?? [] : [];
    const dates = paradigms.map((p) => p.last_checked).filter(Boolean).sort();
    if (!dates.length) return null;
    // Before the first cycle is out, one never looked at isn't late yet.
    const late = paradigms.filter((p) => days(date, p.last_checked ?? dates[0]) > cycle);
    const detail = `${paradigms.length - late.length} of ${paradigms.length} within ${cycle} days`;
    if (!late.length) return { outcome: "kept", detail };
    return { outcome: "missed", detail, owed: `Paradigms past their ${cycle}-day cycle, oldest first: ${list(late.sort((a, b) => (a.last_checked ?? "").localeCompare(b.last_checked ?? "")).map((p) => `${p.name} (${p.last_checked ?? "never"})`))}.` };
  },
  emphases: ({ lab, date, lastShift }) => {
    if (!lastShift) return null;
    const running = currentOn(readEmphases(lab).all, date).filter((e) => days(date, e.from) >= 7);
    if (!running.length) return null;
    const counts = coverage(lab, running, date);
    const behind = running.filter((e) => (counts[e.id]?.week ?? 0) < WEEKLY);
    const detail = running.map((e) => `${e.id} ${counts[e.id]?.week ?? 0}`).join(", ");
    if (!behind.length) return { outcome: "kept", detail };
    return { outcome: "missed", detail, owed: `A note on ${behind.map((e) => `${e.title} (\`emphasis: ${e.id}\`, ${counts[e.id]?.week ?? 0} in seven days)`).join("; ")}.` };
  },
  "daily-floor": ({ lastShift, dayTotal, floor }) => {
    if (!lastShift || !floor) return null;
    const detail = `${dayTotal} of ${floor}`;
    return dayTotal >= floor ? { outcome: "kept", detail } : { outcome: "missed", detail };
  },
  images: ({ lab, date, lastShift }) => {
    if (!lastShift) return null;
    const notes = weekNotes(lab, date, PICTURES_FROM).filter((n) => ILLUSTRATED.includes(n.kind));
    if (!notes.length) return null;
    const without = notes.filter((n) => !IMAGE.test(n.body));
    const detail = `${notes.length - without.length} of ${notes.length} with an image`;
    if (notes.length - without.length >= IMAGE_SHARE * notes.length) return { outcome: "kept", detail };
    return { outcome: "missed", detail, owed: `Images: tonight's notebooks, experiments and analyses each with a figure or a plate (AGENT.md, "Images"): a chart of the numbers, a diagram of the mechanism, a plate for the idea. This week's without one, any of which can take one in an update (\`change_note:\`): ${list(without.sort((a, b) => b.day.localeCompare(a.day)).map((n) => n.name))}.` };
  },
  figures: ({ lab, date, lastShift }) => {
    if (!lastShift) return null;
    const notes = weekNotes(lab, date, FIGURES_FROM).filter((n) => ILLUSTRATED.includes(n.kind));
    if (!notes.length) return null;
    const without = notes.filter((n) => !FIGURE.test(n.body));
    const detail = `${notes.length - without.length} of ${notes.length} with a chart, table or diagram`;
    if (notes.length - without.length >= FIGURE_SHARE * notes.length) return { outcome: "kept", detail };
    return { outcome: "missed", detail, owed: `Charts and tables: tonight's notebooks, experiments and analyses with numbers each with one (\`fig-…\`: matplotlib, or \`node tools/figure.mjs table\`). This week's without one, any of which can take one in an update (\`change_note:\`): ${list(without.sort((a, b) => b.day.localeCompare(a.day)).map((n) => n.name))}.` };
  },
  maths: ({ lab, date, lastShift }) => {
    if (!lastShift || date < PICTURES_FROM) return null;
    const notes = weekNotes(lab, date, PICTURES_FROM);
    const using = notes.filter((n) => hasMaths(n.body)).length;
    const detail = `${using} of ${notes.length} with maths`;
    if (using >= MATHS_WEEKLY) return { outcome: "kept", detail };
    // A count over seven days can't be behind before it has had seven.
    if (days(date, PICTURES_FROM) < 6) return null;
    return { outcome: "missed", detail, owed: `Maths: tonight's notes, wherever a quantity, a rate, a bound or a relation is the point, put it as a formula (\`$…$\` inline, \`$$…$$\` displayed) and say in words what it says (AGENT.md, "Maths when it helps"). ${MATHS_WEEKLY - using} more this week keeps the promise.` };
  },
  "paradigm-review": ({ lab, date, lastShift }) => {
    if (!lastShift || date < REVIEWS_FROM) return null;
    const month = date.slice(0, 7);
    if (reviewedIn(lab, month)) return { outcome: "kept", detail: `done for ${month}` };
    const name = new Date(`${date}T12:00:00Z`).toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
    return { outcome: "missed", detail: `not done for ${month}`, owed: `The monthly review of the paradigm list for ${name} (AGENT.md, "The list itself"): what to add, merge, split or retire, the spaces between paradigms searched, and a "## ${month}" section in audits/paradigm-list.md.` };
  },
  "visibility-check": ({ lab, date, lastShift }) => {
    if (!lastShift) return null;
    const path = join(lab, "audits/visibility.md");
    const month = date.slice(0, 7);
    const done = existsSync(path) && readFileSync(path, "utf8").includes(`${month}-`);
    if (done) return { outcome: "kept", detail: `done for ${month}` };
    const name = new Date(`${date}T12:00:00Z`).toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
    return { outcome: "missed", detail: `not done for ${month}`, owed: `The monthly visibility check for ${name} (AGENT.md, "Being found"): each of q-012's questions searched with Exa, a dated line each in audits/visibility.md.` };
  },
};

/** Tonight's checks, as ledger lines. */
export function checkPromises(at) {
  return PROMISES.flatMap(({ id }) => {
    const result = CHECKS[id](at);
    return result ? [{ date: at.date, shift: at.shift, id, ...result }] : [];
  });
}

/** The ledger, oldest first. */
export function readLedger(lab) {
  const path = join(lab, "state/promises.jsonl");
  if (!existsSync(path)) return [];
  return readFileSync(path, "utf8").split("\n").filter(Boolean).flatMap((l) => { try { return [JSON.parse(l)]; } catch { return []; } });
}

/** How many of a promise's latest checks in a row were misses. */
export function missedRunning(ledger, id) {
  let n = 0;
  for (const line of [...ledger].reverse()) {
    if (line.id !== id) continue;
    if (line.outcome !== "missed") break;
    n += 1;
  }
  return n;
}

/** What's owed now: each promise whose latest check was a miss with work to make up, and how many checks it's been missed. */
export function owed(ledger) {
  const latest = new Map();
  for (const line of ledger) latest.set(line.id, line);
  return [...latest.values()].filter((l) => l.outcome === "missed" && l.owed).map((l) => ({ ...l, running: missedRunning(ledger, l.id) }));
}

/** Promises missed at two checks or more running: for Matt. */
export function escalated(ledger) {
  const ids = [...new Set(ledger.map((l) => l.id))];
  return ids.map((id) => ({ id, running: missedRunning(ledger, id), last: [...ledger].reverse().find((l) => l.id === id) }))
    .filter((p) => p.running >= 2);
}

/** The week's record: for each promise checked in the seven days to `date`, kept and missed. */
export function weekOf(ledger, since) {
  const week = ledger.filter((l) => l.date >= since);
  return PROMISES.map((p) => {
    const lines = week.filter((l) => l.id === p.id);
    return { id: p.id, what: p.what, kept: lines.filter((l) => l.outcome === "kept").length, missed: lines.filter((l) => l.outcome === "missed").length };
  }).filter((p) => p.kept + p.missed);
}

/**
 * Notes settle held back, and why: { file, date, why }. One leaves the list
 * when its file leaves outbox/rejected/: sent again, or deleted as not worth it.
 */
export function readHeldBack(lab) {
  const path = join(lab, "state/held-back.json");
  if (!existsSync(path)) return [];
  let all;
  try { all = JSON.parse(readFileSync(path, "utf8")); } catch { return []; }
  return (Array.isArray(all) ? all : []).filter((h) => h?.file && existsSync(join(lab, "outbox/rejected", h.file)));
}

/** The briefing's section: what's owed, first thing. */
export function owedSection(ledger, heldBack = []) {
  const due = owed(ledger);
  if (!due.length && !heldBack.length) return [];
  const notes = heldBack.length ? [
    "Notes settle held back. Fix each and move it from outbox/rejected/ to the outbox, or delete it if it isn't worth sending:",
    "",
    ...heldBack.map((h) => `- \`outbox/rejected/${h.file}\` (${h.date}): ${h.why.replace(/^— /, "")}`),
    "",
  ] : [];
  if (!due.length) return ["## Owed", "", ...notes];
  return [
    "## Owed",
    "",
    "Promises the lab missed (tools/promises.mjs, checked against the record at each settle). Make these up first, before tonight's own work; tonight's settle checks again.",
    "",
    ...due.map((d) => `- **${WHAT[d.id] ?? d.id}** (missed ${d.date}, shift ${d.shift}${d.running > 1 ? `; ${d.running} checks running, so Matt has been told` : ""}): ${d.owed}`),
    "",
    ...notes,
  ];
}
