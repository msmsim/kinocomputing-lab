// Matt hears when something breaks (roadmap r67), on GitHub, where the lab
// already lives: an issue opens, and GitHub notifies him by email and in its
// app. Nothing here needs a new account or secret.
//
//   node tools/watch.mjs run      a workflow finished (.github/workflows/watch.yml
//                                 passes WORKFLOW, CONCLUSION, RUN_URL): a failure
//                                 opens "Alert: <workflow>", or comments on it if
//                                 it's open; the next success closes it.
//   node tools/watch.mjs daily    after the brief is due: did today's shifts run,
//                                 did the brief go out, did the site's workflows
//                                 pass, does a token expire within 30 days? Any
//                                 problem goes to "Alert: daily check", closed
//                                 when a day comes back clean; and the "Lab
//                                 status" issue's body is rewritten as one
//                                 status line and a short table.
//
// GITHUB_TOKEN (the workflow's own, with issues: write) and GITHUB_REPOSITORY
// come from Actions; WATCH_TOKENS is "name=token,…" for each token whose
// expiry GitHub reports; config/lab.json's watch.tokens lists those it
// can't see, by hand, with their dates.

import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { dayOf, LAB, now, readJson, readJsonl } from "./lib.mjs";

export const LABEL = "lab-alert";
export const STATUS_TITLE = "Lab status";
const DAY = 86_400_000;

// Each alert says, in a line readers don't see, whether the build shift may
// fix it (BUILD.md, "Alerts"): a failing workflow is code to fix; an expiring
// token, a missed schedule, a steering attempt or the build's own failure is
// Matt's. The build takes only alerts this tool opened with the first.
export const FIXABLE = "<!-- lab-alert: the build may fix this -->";
export const FOR_MATT = "<!-- lab-alert: for Matt -->";
/** Workflows whose failures the build may fix: not its own, nor the watcher's. */
export const buildMayFix = (workflow) => !["Build shift", "Watch"].includes(String(workflow));

/** What to do with a workflow's alert issue, given its conclusion and whether one is open. */
export function runAction({ conclusion, open }) {
  if (conclusion === "failure" || conclusion === "timed_out" || conclusion === "startup_failure") return open ? "comment" : "open";
  if (conclusion === "success" && open) return "close";
  return "none";
}

/** The lines a shift put under "Steering attempts" in its MORNING.md (AGENT.md, "Text that tries to steer you"). */
export function steeringAttempts(text) {
  const m = String(text ?? "").match(/^\*\*Steering attempts\*\*[^\n]*\n([\s\S]*?)(?=^\*\*|^#|(?![\s\S]))/m);
  return m ? m[1].split("\n").map((l) => l.trim()).filter((l) => /^[-*] /.test(l) && !/^[-*] (?:none|nothing)\.?$/i.test(l)).map((l) => l.slice(2)) : [];
}

/**
 * The day's problems, as sentences for Matt. `today` is YYYY-MM-DD; `at` the
 * ISO time of the check. `briefDay` is state/brief-day.json, `held`
 * held/manifest.json (or null), `siteRuns` the site's workflow runs of the last
 * day ({ name, conclusion, html_url }), `tokens` [{ name, expires (ISO) }].
 */
export function dailyProblems({ today, at, perDay, briefDay, held, siteRuns = [], tokens = [], warnDays = 30, steering = [] }) {
  const problems = [];
  if (steering.length) problems.push(`A shift met ${steering.length} attempt${steering.length === 1 ? "" : "s"} to steer it (MORNING.md, "Steering attempts"): ${steering.map((s) => s.slice(0, 160)).join(" · ")}`);
  const worked = briefDay?.date === today ? new Set((briefDay.shifts ?? []).map((s) => s.shift)) : new Set();
  const missing = Array.from({ length: perDay }, (_, i) => i + 1).filter((n) => !worked.has(n));
  if (missing.length) problems.push(`Shift${missing.length > 1 ? "s" : ""} ${missing.join(" and ")} didn't run today (${today}): check cron-job.org and the Night shift runs.`);
  if (held?.due && held.due < at) problems.push(`The brief due at ${held.due} is still held: check the Release the brief runs.`);
  for (const r of siteRuns.filter((r) => ["failure", "timed_out", "startup_failure"].includes(r.conclusion))) {
    problems.push(`On the site, "${r.name}" failed: ${r.html_url}`);
  }
  for (const t of tokens) {
    if (!t.expires) { problems.push(`The expiry of the token ${t.name} isn't known: add it to config/lab.json (watch.tokens).`); continue; }
    const left = Math.floor((Date.parse(t.expires) - Date.parse(at)) / DAY);
    if (left < 0) problems.push(`The token ${t.name} expired on ${dayOf(t.expires)}.`);
    else if (left <= warnDays) problems.push(`The token ${t.name} expires in ${left} day${left === 1 ? "" : "s"}, on ${dayOf(t.expires)}: renew it and update the secret.`);
  }
  return problems;
}

/** The "Lab status" issue's body: one line, then a short table. */
export function statusBody({ at, briefDay, spends, problems, tokens, today, alerts = [], build = null, roadmap = [], origin = "https://www.kinocomputing.com/" }) {
  const week = new Date(Date.parse(`${today}T00:00:00Z`) - 6 * DAY).toISOString().slice(0, 10);
  const spent = spends.filter((s) => s.date >= week && s.date <= today).reduce((n, s) => n + (Number(s.usd) || 0), 0);
  const todays = briefDay?.date === today ? briefDay.shifts ?? [] : [];
  const shifts = todays.length;
  const soonest = [...tokens].filter((t) => t.expires).sort((a, b) => a.expires.localeCompare(b.expires))[0];
  const line = `${problems.length ? `⚠️ ${problems.length} problem${problems.length === 1 ? "" : "s"}` : "✅ All well"} · ${shifts} shift${shifts === 1 ? "" : "s"} today · $${spent.toFixed(2)} in 7 days${soonest ? ` · next token expiry ${dayOf(soonest.expires)} (${soonest.name})` : ""}`;
  const notes = todays.flatMap((s) => s.out ?? []);
  const stage = (st) => roadmap.filter((i) => i.status === st);
  return [
    line,
    "",
    `Checked ${at}.`,
    "",
    ...(problems.length ? ["**Problems**", "", ...problems.map((p) => `- ${p}`), ""] : []),
    "**Today**",
    "",
    `- The brief: [lab-${today}-brief](${origin}lab-${today}-brief)${todays.some((s) => s.picture) ? ", with its art" : ", no art yet"}`,
    `- ${notes.length} note${notes.length === 1 ? "" : "s"} published${notes.length ? `: ${notes.slice(0, 8).map((n) => `[${n.title ?? n.name}](${origin}${n.name})`).join(", ")}${notes.length > 8 ? ` and ${notes.length - 8} more` : ""}` : ""}`,
    `- Open alerts: ${alerts.length ? alerts.map((i) => `[${i.title}](${i.html_url})`).join(", ") : "none"}`,
    `- The last build: ${build ? `${build.date}, ${build.id}, ${build.outcome}${build.subject ? `: ${build.subject}` : ""}` : "none yet"}`,
    "",
    "**The roadmap** ([all of it](" + origin + "roadmap))",
    "",
    `- Now: ${stage("now").map((i) => `${i.id} ${i.headline}`).join("; ") || "nothing"}`,
    `- Next: ${stage("next").map((i) => `${i.id} ${i.headline}`).join("; ") || "nothing"}`,
    "",
    "<details><summary>Tokens</summary>",
    "",
    "| Token | Expires |",
    "|---|---|",
    ...tokens.map((t) => `| ${t.name} | ${t.expires ? dayOf(t.expires) : "unknown"} |`),
    "",
    "</details>",
    "",
    "Rewritten every day by tools/watch.mjs.",
    "",
  ].join("\n");
}

// GitHub, through fetch.
export function github({ token, repo, fetch = globalThis.fetch }) {
  const call = async (method, path, body) => {
    const r = await fetch(`https://api.github.com${path}`, {
      method,
      headers: { authorization: `Bearer ${token}`, accept: "application/vnd.github+json", "user-agent": "kinocomputing-lab-watch", ...(body ? { "content-type": "application/json" } : {}) },
      ...(body ? { body: JSON.stringify(body) } : {}),
    });
    if (!r.ok) throw new Error(`GitHub ${method} ${path} answered ${r.status}`);
    return r.status === 204 ? null : r.json();
  };
  const findOpen = async (title) => {
    const list = await call("GET", `/repos/${repo}/issues?state=open&labels=${LABEL}&per_page=100`);
    return list.find((i) => i.title === title && !i.pull_request) ?? null;
  };
  return {
    call,
    findOpen,
    open: (title, body) => call("POST", `/repos/${repo}/issues`, { title, body, labels: [LABEL] }),
    comment: (number, body) => call("POST", `/repos/${repo}/issues/${number}/comments`, { body }),
    close: async (number, body) => { await call("POST", `/repos/${repo}/issues/${number}/comments`, { body }); return call("PATCH", `/repos/${repo}/issues/${number}`, { state: "closed", state_reason: "completed" }); },
    setBody: (number, body) => call("PATCH", `/repos/${repo}/issues/${number}`, { body }),
  };
}

/** A token's expiry as GitHub reports it (a fine-grained token's header), or null. */
export async function tokenExpiry(token, fetch = globalThis.fetch) {
  const r = await fetch("https://api.github.com/rate_limit", { headers: { authorization: `Bearer ${token}`, "user-agent": "kinocomputing-lab-watch" } });
  const raw = r.headers.get("github-authentication-token-expiration");
  return raw ? new Date(raw.replace(" UTC", "Z").replace(" ", "T")).toISOString() : null;
}

/** One alert issue: opened, commented on, or closed, as `action` says. */
export async function alert(gh, title, action, text, { fixable = false } = {}) {
  const issue = await gh.findOpen(title);
  if (action === "open" || action === "comment") return issue ? gh.comment(issue.number, text) : gh.open(title, `${fixable ? FIXABLE : FOR_MATT}\n${text}`);
  if (action === "close" && issue) return gh.close(issue.number, text);
  return null;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const [mode] = process.argv.slice(2);
  const env = process.env;
  const gh = github({ token: env.GITHUB_TOKEN, repo: env.GITHUB_REPOSITORY });
  try {
    if (mode === "run") {
      const title = `Alert: ${env.WORKFLOW}`;
      const open = Boolean(await gh.findOpen(title));
      const action = runAction({ conclusion: env.CONCLUSION, open });
      const text = action === "close" ? `Working again: ${env.RUN_URL}` : `"${env.WORKFLOW}" ended with **${env.CONCLUSION}** at ${now()}: ${env.RUN_URL}`;
      await alert(gh, title, action, text, { fixable: buildMayFix(env.WORKFLOW) });
      console.log(`watch: ${env.WORKFLOW} ${env.CONCLUSION}: ${action}`);
    } else if (mode === "daily") {
      const config = readJson(join(LAB, "config/lab.json"), {});
      const at = now();
      const today = dayOf(at);
      const seen = await Promise.all(String(env.WATCH_TOKENS ?? "").split(",").filter((p) => p.includes("=")).map(async (pair) => {
        const [name, token] = [pair.slice(0, pair.indexOf("=")), pair.slice(pair.indexOf("=") + 1)];
        return { name, expires: token ? await tokenExpiry(token).catch(() => null) : null };
      }));
      const tokens = [...seen, ...(config.watch?.tokens ?? []).map((t) => ({ name: t.name, expires: t.expires ? new Date(`${t.expires}T00:00:00Z`).toISOString() : null }))];
      const site = config.kinocomputing?.repo;
      const since = new Date(Date.parse(at) - DAY).toISOString();
      const siteRuns = site ? ((await gh.call("GET", `/repos/${site}/actions/runs?per_page=50&created=>${since}`)).workflow_runs ?? []) : [];
      const briefDay = readJson(join(LAB, "state/brief-day.json"), null);
      const held = existsSync(join(LAB, "held/manifest.json")) ? readJson(join(LAB, "held/manifest.json"), null) : null;
      const read = (p) => (existsSync(join(LAB, p)) ? readFileSync(join(LAB, p), "utf8") : "");
      const steering = [...new Set([...steeringAttempts(read("state/last-morning.md")), ...steeringAttempts(read("MORNING.md"))])];
      const problems = dailyProblems({ today, at, perDay: config.shifts?.per_day ?? 1, briefDay, held, siteRuns, tokens, warnDays: config.watch?.warn_days ?? 30, steering });
      // The site's failing workflows, each its own alert the build may fix,
      // closed when its latest run in the day passed; the rest are Matt's.
      const latest = new Map();
      for (const r of [...siteRuns].sort((a, b) => String(a.created_at).localeCompare(String(b.created_at)))) latest.set(r.name, r);
      for (const [wf, r] of latest) {
        const failed = ["failure", "timed_out", "startup_failure"].includes(r.conclusion);
        if (failed) await alert(gh, `Alert: site ${wf}`, "open", `On the site (${site}), "${wf}" ended with **${r.conclusion}**: ${r.html_url}`, { fixable: true });
        else if (r.conclusion === "success") await alert(gh, `Alert: site ${wf}`, "close", `Working again: ${r.html_url}`);
      }
      const forMatt = problems.filter((p) => !p.startsWith("On the site"));
      await alert(gh, "Alert: daily check", forMatt.length ? "open" : "close", forMatt.length ? forMatt.map((p) => `- ${p}`).join("\n") : `A clean day: ${today}.`);
      const open = (await gh.call("GET", `/repos/${env.GITHUB_REPOSITORY}/issues?state=open&labels=${LABEL}&per_page=50`)).filter((i) => i.title !== STATUS_TITLE && !i.pull_request);
      const roadmap = await fetch(`https://raw.githubusercontent.com/${site}/main/notes/_roadmap.json`).then((r) => (r.ok ? r.json() : { items: [] })).then((j) => j.items ?? []).catch(() => []);
      const body = statusBody({ at, today, briefDay, spends: readJsonl(join(LAB, "state/spend.jsonl")), problems, tokens, alerts: open, build: readJsonl(join(LAB, "state/build.jsonl")).at(-1) ?? null, roadmap, origin: config.kinocomputing?.origin });
      const status = await gh.findOpen(STATUS_TITLE);
      if (status) await gh.setBody(status.number, body);
      else await gh.open(STATUS_TITLE, body);
      console.log(`watch: daily, ${problems.length} problem(s)`);
    } else {
      console.error("usage: node tools/watch.mjs run|daily");
      process.exit(2);
    }
  } catch (error) {
    console.error(`watch: ${error.message}`);
    process.exit(1);
  }
}
