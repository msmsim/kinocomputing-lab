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

import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { coverage, currentOn, readEmphases, WEEKLY } from "./emphases.mjs";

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
  { id: "visibility-check", what: "the monthly visibility check is done in the month's first shift", when: "monthly" },
];
export const WHAT = Object.fromEntries(PROMISES.map((p) => [p.id, p.what]));

const days = (a, b) => Math.round((Date.parse(`${a}T00:00:00Z`) - Date.parse(`${b}T00:00:00Z`)) / 86_400_000);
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

/** The briefing's section: what's owed, first thing. */
export function owedSection(ledger) {
  const due = owed(ledger);
  if (!due.length) return [];
  return [
    "## Owed",
    "",
    "Promises the lab missed (tools/promises.mjs, checked against the record at each settle). Make these up first, before tonight's own work; tonight's settle checks again.",
    "",
    ...due.map((d) => `- **${WHAT[d.id] ?? d.id}** (missed ${d.date}, shift ${d.shift}${d.running > 1 ? `; ${d.running} checks running, so Matt has been told` : ""}): ${d.owed}`),
    "",
  ];
}
