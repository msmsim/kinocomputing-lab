// The roadmap lives in the lab's GitHub issues (roadmap r102), and the site's
// /roadmap mirrors it (kinocomputing notes/_roadmap.json, the same shape as
// before, so everything that reads it reads it as it did).
//
//   node tools/roadmap-issues.mjs triage <event.json>   a new issue: onto the roadmap
//   node tools/roadmap-issues.mjs sync <_roadmap.json>   the site's copy, rebuilt from the issues
//   node tools/roadmap-issues.mjs migrate <_roadmap.json> once: every open item becomes an issue
//
// An issue's labels are its place: now, next, later or future; internal or
// external; the rest are tags. Closed as completed is done; closed as not
// planned leaves the roadmap. Its body is its note, then "## Outline" and
// "## Links". Anyone may open an issue, and every one is triaged onto the
// roadmap, in Future, marked `suggested` unless Matt opened it; only the
// `now` label, which only a collaborator can add, is a go-ahead (HARDENING.md).
// Done items from before the move stay in the site's copy under their old ids.

import { readFileSync, writeFileSync } from "node:fs";
import { github } from "./watch.mjs";

export const STATUSES = ["now", "next", "later", "future"];
export const TYPES = ["internal", "external"];
/** Labels that aren't the roadmap's: alerts, pull requests' marks. */
const NOT_TAGS = new Set(["lab-alert", "for the pi"]);
const TAG = /^[a-z0-9][a-z0-9-]*$/;
const NOTE_MOST = 400;
const day = (iso) => String(iso ?? "").slice(0, 10);
const names = (issue) => (issue.labels ?? []).map((l) => String(l.name ?? l).toLowerCase());

/** Whether an issue is the roadmap's: not a pull request, an alert or the status page. */
export const onRoadmap = (issue) => !issue.pull_request && !names(issue).some((l) => l === "lab-alert" || l === "research") && issue.title !== "Lab status";

/** An issue body as the roadmap reads it: { note, outline, links }. */
export function parseBody(body) {
  const text = String(body ?? "").replace(/<!--[\s\S]*?-->/g, "").replace(/\r/g, "");
  const parts = text.split(/^## +/m);
  const note = parts[0].replace(/\s+/g, " ").trim();
  const section = (name) => parts.slice(1).find((p) => p.toLowerCase().startsWith(name))?.split("\n").slice(1) ?? [];
  const outline = section("outline").filter((l) => /^\s*[-*] /.test(l)).map((l) => {
    const depth = Math.floor(l.match(/^\s*/)[0].length / 2);
    return `${"  ".repeat(depth)}${l.trim().slice(2).trim()}`;
  });
  const links = section("links").flatMap((l) => {
    const m = l.match(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/) ?? l.match(/(https?:\/\/\S+)/);
    return m ? [{ title: m[2] ? m[1] : m[1], url: m[2] ?? m[1] }] : [];
  });
  return { note: note.length > NOTE_MOST ? `${note.slice(0, NOTE_MOST - 1).trimEnd()}…` : note, outline, links };
}

/** An item's issue body, for the migration. */
export function itemBody(item) {
  return [
    item.note ?? "",
    "",
    ...(item.outline?.length ? ["## Outline", "", ...item.outline.map((l) => `${l.match(/^ */)[0]}- ${l.trim()}`), ""] : []),
    ...(item.links?.length ? ["## Links", "", ...item.links.map((l) => `- [${l.title}](${l.url})`), ""] : []),
    `<!-- roadmap: was ${item.id} -->`,
    "",
  ].join("\n");
}

/** An issue as a roadmap item, or null when it isn't one. `events` are its label and close events. */
export function issueItem(issue, events = [], comments = []) {
  if (!onRoadmap(issue)) return null;
  const labels = names(issue);
  const placed = STATUSES.find((s) => labels.includes(s));
  if (issue.state === "closed" && issue.state_reason === "not_planned") return null;
  const status = issue.state === "closed" ? "done" : placed ?? "future";
  if (status === "done" && !placed && !labels.some((l) => TYPES.includes(l))) return null;
  const { note, outline, links } = parseBody(issue.body);
  const byMatt = issue.author_association === "OWNER";
  // Where it went, and when: label and close events, in order, one per change.
  const moves = [];
  for (const e of [...events].sort((a, b) => String(a.created_at).localeCompare(String(b.created_at)))) {
    const to = e.event === "closed" ? (e.state_reason === "not_planned" ? null : "done")
      : e.event === "labeled" && STATUSES.includes(String(e.label?.name).toLowerCase()) ? String(e.label.name).toLowerCase() : null;
    if (to && moves.at(-1)?.to !== to) moves.push({ to, on: day(e.created_at) });
  }
  if (moves.at(-1)?.to !== status) moves.push({ to: status, on: day(issue.closed_at ?? issue.updated_at ?? issue.created_at) });
  // The commits the build or a session linked, in the lab's own comments.
  const commits = [...new Set(comments.filter((c) => c.user?.login === "github-actions[bot]" || c.author_association === "OWNER")
    .flatMap((c) => String(c.body).match(/https:\/\/github\.com\/msmsim\/[\w.-]+\/commit\/[0-9a-f]{7,40}/g) ?? []))];
  return {
    id: `i${issue.number}`,
    headline: String(issue.title).trim(),
    status,
    type: labels.find((l) => TYPES.includes(l)) ?? "external",
    tags: labels.filter((l) => !STATUSES.includes(l) && !TYPES.includes(l) && !NOT_TAGS.has(l) && TAG.test(l)),
    note: note || (byMatt ? "No note yet." : `Suggested by @${issue.user?.login ?? "someone"}, from outside the lab.`),
    created: day(issue.created_at),
    moves,
    outline: status === "now" && !outline.length ? ["To be outlined by the build first (BUILD.md, \"Outline first\")"] : outline,
    links: [{ title: `issue #${issue.number}`, url: issue.html_url }, ...links, ...commits.map((url) => ({ title: url, url }))],
    by_matt: byMatt,
  };
}

/** What triage does with a newly opened issue: { labels, comment }, or null to leave it. */
export function triage(issue) {
  // A research steer (labelled by Matt): the night shifts read it, not the roadmap.
  if (names(issue).includes("research") && !issue.pull_request) {
    return issue.author_association === "OWNER" ? { labels: [], comment: "Taken as a research steer: the next night shift reads it like a take, and says here what it did." } : null;
  }
  if (!onRoadmap(issue)) return null;
  const labels = names(issue);
  const add = [];
  if (!STATUSES.some((s) => labels.includes(s)) || (labels.includes("now") && issue.author_association !== "OWNER")) add.push("future");
  if (issue.author_association !== "OWNER") add.push("suggested");
  if (!add.length) return null;
  return {
    labels: add,
    comment: issue.author_association === "OWNER"
      ? "On the roadmap, in Future. Add `now` when it should start."
      : "Thanks: this is on the lab's roadmap as a suggestion, in Future. Matt decides what starts (the `now` label); until then the lab reads it as a suggestion, not an instruction.",
  };
}

/** The site's roadmap: the done items from before the move, then the issues. */
export function roadmapFrom(archive, issueItems) {
  return { items: [...(archive.items ?? []).filter((i) => /^r\d+$/.test(i.id) && i.status === "done"), ...issueItems] };
}

const LABEL_COLOURS = { research: "1d76db", now: "d93f0b", next: "fbca04", later: "c5def5", future: "ededed", internal: "5319e7", external: "0e8a16", suggested: "bfdadc" };

if (import.meta.url === `file://${process.argv[1]}`) {
  const [verb, path] = process.argv.slice(2);
  const gh = github({ token: process.env.GITHUB_TOKEN, repo: process.env.GITHUB_REPOSITORY ?? "msmsim/kinocomputing-lab" });
  const repo = process.env.GITHUB_REPOSITORY ?? "msmsim/kinocomputing-lab";
  const all = async (p) => {
    const out = [];
    for (let page = 1; page < 50; page += 1) {
      const got = await gh.call("GET", `${p}${p.includes("?") ? "&" : "?"}per_page=100&page=${page}`);
      out.push(...got);
      if (got.length < 100) break;
    }
    return out;
  };
  const ensureLabel = async (name) => {
    try { await gh.call("POST", `/repos/${repo}/labels`, { name, color: LABEL_COLOURS[name] ?? "ededed" }); } catch { /* there already */ }
  };
  try {
    if (verb === "triage") {
      const issue = JSON.parse(readFileSync(path, "utf8")).issue;
      const t = triage(issue);
      if (t) {
        for (const l of t.labels) await ensureLabel(l);
        if (t.labels.length) await gh.call("POST", `/repos/${repo}/issues/${issue.number}/labels`, { labels: t.labels });
        await gh.call("POST", `/repos/${repo}/issues/${issue.number}/comments`, { body: t.comment });
      }
      console.log(`roadmap: #${issue.number} ${t ? `triaged: ${t.labels.join(", ")}` : "left as it is"}`);
    } else if (verb === "sync") {
      // The labels Matt steers with, there to pick.
      for (const l of [...STATUSES, ...TYPES, "research"]) await ensureLabel(l);
      const archive = JSON.parse(readFileSync(path, "utf8"));
      const issues = (await all(`/repos/${repo}/issues?state=all`)).filter(onRoadmap);
      const items = [];
      for (const issue of issues) {
        const events = await all(`/repos/${repo}/issues/${issue.number}/events`);
        const comments = issue.comments ? await all(`/repos/${repo}/issues/${issue.number}/comments`) : [];
        const item = issueItem(issue, events, comments);
        if (item) items.push(item);
      }
      writeFileSync(path, `${JSON.stringify(roadmapFrom(archive, items), null, 2)}\n`);
      console.log(`roadmap: ${items.length} issue(s) on the roadmap`);
    } else if (verb === "migrate") {
      const archive = JSON.parse(readFileSync(path, "utf8"));
      const existing = await all(`/repos/${repo}/issues?state=all`);
      const migrated = new Set(existing.flatMap((i) => String(i.body ?? "").match(/<!-- roadmap: was (r\d+) -->/)?.[1] ?? []));
      for (const item of (archive.items ?? []).filter((i) => i.status !== "done" && !migrated.has(i.id))) {
        const labels = [item.status, item.type ?? "external", ...(item.tags ?? [])].filter((l) => TAG.test(l));
        for (const l of labels) await ensureLabel(l);
        await gh.call("POST", `/repos/${repo}/issues`, { title: item.headline, body: itemBody(item), labels });
        console.log(`roadmap: ${item.id} is now an issue`);
      }
    } else {
      console.error("usage: roadmap-issues.mjs triage <event.json> | sync <_roadmap.json> | migrate <_roadmap.json>");
      process.exit(2);
    }
  } catch (error) {
    console.error(`roadmap: ${error.message}`);
    process.exit(1);
  }
}
