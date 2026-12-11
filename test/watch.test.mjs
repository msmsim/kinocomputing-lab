// Matt hears when something breaks (tools/watch.mjs). No network: GitHub is a fake.

import { test } from "node:test";
import assert from "node:assert/strict";
import { alert, dailyProblems, FIXABLE, FOR_MATT, github, runAction, statusBody, tokenExpiry, LABEL } from "../tools/watch.mjs";

test("watch: a failed workflow opens an alert, a repeat comments on it, the next success closes it", async () => {
  assert.equal(runAction({ conclusion: "failure", open: false }), "open");
  assert.equal(runAction({ conclusion: "timed_out", open: true }), "comment");
  assert.equal(runAction({ conclusion: "success", open: true }), "close");
  assert.equal(runAction({ conclusion: "success", open: false }), "none");
  assert.equal(runAction({ conclusion: "cancelled", open: true }), "none", "a cancelled run (a backup standing down) is no news");
  assert.equal(runAction({ conclusion: "skipped", open: false }), "none");

  const issues = [];
  const calls = [];
  const fetch = async (url, init = {}) => {
    calls.push(`${init.method} ${url.replace("https://api.github.com", "")}`);
    const body = init.body ? JSON.parse(init.body) : null;
    let out = null;
    if (init.method === "GET") out = issues.filter((i) => i.state === "open");
    else if (/\/issues$/.test(url)) { out = { number: issues.length + 1, state: "open", comments: [], ...body }; issues.push(out); }
    else if (/\/comments$/.test(url)) { const n = Number(url.match(/issues\/(\d+)/)[1]); issues[n - 1].comments.push(body.body); out = {}; }
    else if (init.method === "PATCH") { const n = Number(url.match(/issues\/(\d+)/)[1]); Object.assign(issues[n - 1], body); out = {}; }
    return { ok: true, status: 200, json: async () => out };
  };
  const gh = github({ token: "t", repo: "o/lab", fetch });
  await alert(gh, "Alert: Night shift", "open", "failed once");
  await alert(gh, "Alert: Night shift", "comment", "failed again");
  assert.equal(issues.length, 1, "one issue per workflow");
  assert.deepEqual(issues[0].labels, [LABEL]);
  assert.deepEqual(issues[0].comments, ["failed again"]);
  await alert(gh, "Alert: Night shift", "close", "working again");
  assert.equal(issues[0].state, "closed");
  assert.equal(await alert(gh, "Alert: Night shift", "close", "x"), null, "nothing open, nothing to close");
  await alert(gh, "Alert: Night shift", "open", "a new failure");
  assert.equal(issues.length, 2, "after one closes, a new failure opens a new issue");
  assert.ok(issues[1].body.startsWith(FOR_MATT), "Matt's, unless said otherwise");
  await alert(gh, "Alert: Tests", "open", "failed", { fixable: true });
  assert.ok(issues[2].body.startsWith(`${FIXABLE}\nfailed`), "a fixable one says so, first");
  assert.ok(calls.every((c) => c.includes("/repos/o/lab/")));
});

test("watch: the daily check names missing shifts, a held brief, the site's failures and tokens near expiry", async () => {
  const base = { today: "2026-12-11", at: "2026-12-11T11:17:00Z", perDay: 2 };
  const clean = dailyProblems({ ...base, briefDay: { date: "2026-12-11", shifts: [{ shift: 1 }, { shift: 2 }] }, held: null,
    siteRuns: [{ name: "Build blyg state", conclusion: "success" }], tokens: [{ name: "push", expires: "2027-02-22T19:46:50.000Z" }] });
  assert.deepEqual(clean, []);
  const bad = dailyProblems({ ...base, briefDay: { date: "2026-12-11", shifts: [{ shift: 1 }] }, held: { due: "2026-12-11T08:45:00Z" },
    siteRuns: [{ name: "Send mentions", conclusion: "failure", html_url: "https://github.com/o/site/actions/runs/1" }],
    tokens: [{ name: "push", expires: "2026-12-31T00:00:00.000Z" }, { name: "old", expires: "2026-12-01T00:00:00.000Z" }, { name: "cron", expires: null }] });
  assert.deepEqual(bad, [
    "Shift 2 didn't run today (2026-12-11): check cron-job.org and the Night shift runs.",
    "The brief due at 2026-12-11T08:45:00Z is still held: check the Release the brief runs.",
    'On the site, "Send mentions" failed: https://github.com/o/site/actions/runs/1',
    "The token push expires in 19 days, on 2026-12-31: renew it and update the secret.",
    "The token old expired on 2026-12-01.",
    "The expiry of the token cron isn't known: add it to config/lab.json (watch.tokens).",
  ]);
  assert.deepEqual(dailyProblems({ ...base, briefDay: { date: "2026-12-10", shifts: [{ shift: 1 }, { shift: 2 }] } }),
    ["Shifts 1 and 2 didn't run today (2026-12-11): check cron-job.org and the Night shift runs."], "yesterday's shifts don't count");
  assert.deepEqual(dailyProblems({ ...base, briefDay: { date: "2026-12-11", shifts: [{ shift: 1 }, { shift: 2 }] }, held: { due: "2026-12-12T08:45:00Z" } }), [], "tomorrow's brief, held, is fine");

  const body = statusBody({ at: base.at, today: base.today, briefDay: { date: "2026-12-11", shifts: [{ shift: 1 }, { shift: 2 }] },
    spends: [{ date: "2026-12-11", usd: 1 }, { date: "2026-12-05", usd: 0.5 }, { date: "2026-12-04", usd: 9 }], problems: [],
    tokens: [{ name: "b", expires: "2027-05-01T00:00:00.000Z" }, { name: "a", expires: "2027-02-22T00:00:00.000Z" }, { name: "c", expires: null }] });
  assert.match(body, /^✅ All well · 2 shifts today · \$1\.50 in 7 days · next token expiry 2027-02-22 \(a\)\n/);
  assert.match(body, /\| c \| unknown \|/);
  assert.match(statusBody({ at: base.at, today: base.today, briefDay: null, spends: [], problems: ["x"], tokens: [] }), /^⚠️ 1 problem · 0 shifts today · \$0\.00 in 7 days\n[\s\S]*- x/);

  const header = (v) => async () => ({ headers: { get: (k) => (k === "github-authentication-token-expiration" ? v : null) } });
  assert.equal(await tokenExpiry("t", header("2027-02-22 19:46:50 UTC")), "2027-02-22T19:46:50.000Z");
  assert.equal(await tokenExpiry("t", header(null)), null, "a token without an expiry");
});

test("watch: the status issue is a broad update: today's brief and notes, open alerts, the last build, Now and Next", () => {
  const body = statusBody({ at: "2026-12-12T11:17:00Z", today: "2026-12-12", problems: [], spends: [], tokens: [{ name: "a", expires: "2027-02-19T00:00:00.000Z" }],
    briefDay: { date: "2026-12-12", shifts: [{ shift: 1, out: [{ name: "lab-2026-12-12-x", title: "A cell remembers" }], picture: { file: "f.png" } }] },
    alerts: [{ title: "Alert: Tests", html_url: "https://github.com/o/lab/issues/9" }],
    build: { date: "2026-12-12", id: "a9", outcome: "landed", subject: "Settle copes" },
    roadmap: [{ id: "r99", headline: "A machine of its own", status: "next" }, { id: "r1", headline: "Old", status: "done" }], origin: "https://k.example/" });
  assert.match(body, /- The brief: \[lab-2026-12-12-brief\]\(https:\/\/k\.example\/lab-2026-12-12-brief\), with its art/);
  assert.match(body, /- 1 note published: \[A cell remembers\]\(https:\/\/k\.example\/lab-2026-12-12-x\)/);
  assert.match(body, /- Open alerts: \[Alert: Tests\]\(https:\/\/github\.com\/o\/lab\/issues\/9\)/);
  assert.match(body, /- The last build: 2026-12-12, a9, landed: Settle copes/);
  assert.match(body, /- Now: nothing\n- Next: r99 A machine of its own/);
  assert.match(body, /<details><summary>Tokens<\/summary>[\s\S]*\| a \| 2027-02-19 \|/);
});
