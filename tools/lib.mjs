// Shared, side-effect-free pieces of the lab's deterministic tooling: the
// parts that decide money, steers and what gets published are here so they
// can be tested without a model, a network or a git repository.

import { createHash } from "node:crypto";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

export const LAB = resolve(new URL("..", import.meta.url).pathname);
export const KINO = resolve(process.env.KINO_DIR ?? resolve(LAB, "..", "kinocomputing"));

/** Now, or LAB_NOW when a test pins the clock. Whole seconds, UTC. */
export const now = () => new Date(process.env.LAB_NOW ?? Date.now()).toISOString().replace(/\.\d{3}Z$/, "Z");
export const dayOf = (iso) => iso.slice(0, 10);
export const hash8 = (text) => createHash("sha256").update(text).digest("hex").slice(0, 8);

export const readJson = (path, fallback) => (existsSync(path) ? JSON.parse(readFileSync(path, "utf8")) : fallback);
export const readJsonl = (path) => (existsSync(path)
  ? readFileSync(path, "utf8").split("\n").filter((line) => line.trim()).map((line) => JSON.parse(line))
  : []);
export const json = (value) => `${JSON.stringify(value, null, 2)}\n`;

/**
 * Front matter: the `---` block at the top of a markdown file, one `key: value`
 * per line. Values are strings, except true/false and plain integers. Enough
 * for the lab's own files; anything richer belongs in JSON.
 */
export function frontMatter(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) return { data: {}, body: text };
  const data = {};
  for (const line of m[1].split("\n")) {
    const kv = line.match(/^([\w-]+):\s*(.*)$/);
    if (!kv) continue;
    let value = kv[2].trim();
    if (value === "true" || value === "false") value = value === "true";
    else if (/^-?\d+$/.test(value)) value = Number(value);
    else value = value.replace(/^(["'])((?:(?!\1).)*)\1$/, "$2"); // one quoted string, not `"a" OR "b"`
    data[kv[1]] = value;
  }
  return { data, body: m[2] };
}

/**
 * Tonight's budget. The allowance accrues daily and banks when unspent, up to
 * a cap, so quiet nights save for a deep one. Every recorded spend comes off
 * the bank on the day it happened.
 *
 * Returns the bank, the run kind (deep when the bank can afford one), and the
 * most tonight's run may spend — or skip when that is too little to be worth
 * starting.
 */
export function allowance(budget, spends, today, start) {
  const spentOn = new Map();
  // A shift run locally (tools/local-shift.sh) is billed to whoever ran it,
  // not to the lab's key: logged, but not the bank's.
  for (const s of spends) if (s.account !== "local") spentOn.set(s.date, (spentOn.get(s.date) ?? 0) + s.usd);
  let bank = 0;
  for (let d = new Date(`${start}T00:00:00Z`); dayOf(d.toISOString()) <= today; d.setUTCDate(d.getUTCDate() + 1)) {
    const day = dayOf(d.toISOString());
    bank = Math.min(budget.bank_cap_usd, bank + budget.daily_usd) - (spentOn.get(day) ?? 0);
  }
  bank = Math.round(bank * 100) / 100;
  const kind = bank >= budget.deep_run_threshold_usd ? "deep" : "light";
  const maxUsd = Math.round(Math.max(0, Math.min(bank, kind === "deep" ? budget.deep_run_max_usd : budget.light_run_max_usd)) * 100) / 100;
  return { bank, kind, maxUsd, skip: maxUsd < budget.min_run_usd };
}

/**
 * Tonight's paradigms: enough a night to go round every paradigm in
 * `cycleDays`, taking those looked at longest ago, never-looked-at first,
 * ties in the tracker's own order.
 */
export function rotation(all, cycleDays) {
  // A retired paradigm (the monthly review, AGENT.md "The list itself") stays
  // on record but comes round no more.
  const paradigms = all.filter((p) => !p.retired);
  if (!paradigms.length) return [];
  const perNight = Math.ceil(paradigms.length / Math.max(1, cycleDays));
  return paradigms
    .map((p, i) => ({ p, i }))
    .sort((a, b) => (a.p.last_checked ?? "").localeCompare(b.p.last_checked ?? "") || a.i - b.i)
    .slice(0, perNight)
    .map(({ p }) => p);
}

/** Plain text from a fragment of HTML, entities decoded enough to read. */
export function textOf(html) {
  return html
    .replace(/<(?:br|\/p|\/li|\/h\d|\/blockquote)[^>]*>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#39;|&rsquo;|&#8217;/g, "’").replace(/&nbsp;/g, " ")
    .replace(/[ \t]+/g, " ").replace(/\n\s*\n+/g, "\n").trim();
}

/** An origin as an identity string: lowercase host, one trailing slash (§15.4). */
export function normalizeOrigin(origin) {
  const url = new URL(origin);
  const path = url.pathname.endsWith("/") ? url.pathname : `${url.pathname}/`;
  return `${url.protocol}//${url.host}${path}`;
}

/**
 * Tonight's regional lens: the regions in turn, one a night, the same night
 * for every paradigm, so a cycle of the rotation sees each region at least
 * once without any one pass carrying more than one extra query.
 */
export function regionFor(date, regions) {
  if (!regions?.length) return null;
  const days = Math.floor(Date.parse(`${date}T00:00:00Z`) / 86_400_000);
  return regions[((days % regions.length) + regions.length) % regions.length];
}

/**
 * A Sunday's plan (AGENT.md, "Sundays"), or null on any other day. The first
 * shift writes the week in review; the second, a deep dive in one voice and a
 * roundtable of all five, in alternate weeks, counted from the first Sunday
 * (`sunday.first`), the deep dives' voices taken in turn.
 */
export function sundayPlan(date, sunday) {
  if (!sunday?.first || new Date(`${date}T00:00:00Z`).getUTCDay() !== 0) return null;
  const n = Math.round((Date.parse(`${date}T00:00:00Z`) - Date.parse(`${sunday.first}T00:00:00Z`)) / (7 * 86_400_000));
  if (n < 0) return null;
  const deepDive = n % 2 === 0;
  const voices = sunday.voices ?? [];
  return {
    number: n + 1,
    format: deepDive ? "deep-dive" : "roundtable",
    voice: deepDive && voices.length ? voices[(n / 2) % voices.length] : null,
  };
}

/**
 * Papers a note cites that a citation trail can start from, as ids
 * `openalex-cites` takes: DOIs (not Zenodo's, which are data and code), and
 * arXiv papers by their DataCite DOI. The first three, in order.
 */
export function trailPapers(text) {
  const ids = [...String(text).matchAll(/doi\.org\/(10\.\d{4,9}\/[^\s)\]>"]+)|arxiv\.org\/(?:abs|pdf)\/(\d{4}\.\d{4,5})/gi)]
    .map((m) => (m[1] ? m[1].replace(/[.,;]+$/, "") : `10.48550/arXiv.${m[2]}`))
    .filter((id) => !id.startsWith("10.5281/"));
  return [...new Set(ids)].slice(0, 3);
}

/**
 * A change to the paradigm list (state/paradigms.json), checked against the
 * list as committed: ids unique and plain, each with a name and a group; a
 * new one says when and why it was added; a retired one says why; none
 * vanishes (retire it instead). Returns { problems, changes }: lines for the
 * report.
 */
export function paradigmListChange(before, after) {
  const problems = [];
  const changes = [];
  const was = new Map((before?.paradigms ?? []).map((p) => [p.id, p]));
  const now = after?.paradigms;
  if (!Array.isArray(now)) return { problems: ["it isn't a list of paradigms"], changes };
  const seen = new Set();
  for (const p of now) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(String(p?.id ?? ""))) { problems.push(`"${p?.id}" isn't a plain id`); continue; }
    if (seen.has(p.id)) problems.push(`${p.id} is listed twice`);
    seen.add(p.id);
    if (!String(p.name ?? "").trim() || !String(p.group ?? "").trim()) problems.push(`${p.id} has no name or group`);
    const old = was.get(p.id);
    if (!old) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(String(p.added ?? "")) || !String(p.why ?? "").trim()) problems.push(`${p.id} is new without \`added\` (a date) and \`why\``);
      else changes.push(`added ${p.name} (${p.group}): ${p.why}`);
    }
    if (p.retired && !old?.retired) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(String(p.retired)) || !String(p.why ?? "").trim()) problems.push(`${p.id} is retired without a date and \`why\``);
      else changes.push(`retired ${p.name}: ${p.why}`);
    }
    if (old?.retired && !p.retired) changes.push(`brought back ${p.name}`);
  }
  for (const id of was.keys()) if (!seen.has(id)) problems.push(`${id} was taken off the list; retire it instead, with a reason`);
  return { problems, changes };
}
