// The roadmap in the lab's GitHub issues (tools/roadmap-issues.mjs; roadmap
// r102). No network: issues and their events are tables.

import { test } from "node:test";
import assert from "node:assert/strict";
import { issueItem, itemBody, onRoadmap, parseBody, roadmapFrom, triage } from "../tools/roadmap-issues.mjs";
import { briefing, pick } from "../tools/build.mjs";

const issue = (over = {}) => ({
  number: 7, title: "Something new on the site", state: "open", html_url: "https://github.com/o/lab/issues/7",
  created_at: "2026-12-12T10:00:00Z", updated_at: "2026-12-13T10:00:00Z", author_association: "OWNER", user: { login: "matt" },
  labels: [{ name: "next" }, { name: "external" }, { name: "site" }],
  body: "Why it matters, in a sentence or two.\n\n## Outline\n\n- First\n  - a detail\n- Second\n\n## Links\n\n- [A paper](https://example.org/p)\n\n<!-- roadmap: was r42 -->\n",
  ...over,
});

test("roadmap issues: an issue is an item, its labels its place, its body its note, outline and links", () => {
  const item = issueItem(issue(), [{ event: "labeled", label: { name: "future" }, created_at: "2026-12-12T10:00:01Z" }, { event: "labeled", label: { name: "next" }, created_at: "2026-12-13T09:00:00Z" }]);
  assert.deepEqual(item, {
    id: "i7", headline: "Something new on the site", status: "next", type: "external", tags: ["site"],
    note: "Why it matters, in a sentence or two.", created: "2026-12-12",
    moves: [{ to: "future", on: "2026-12-12" }, { to: "next", on: "2026-12-13" }],
    outline: ["First", "  a detail", "Second"],
    links: [{ title: "issue #7", url: "https://github.com/o/lab/issues/7" }, { title: "A paper", url: "https://example.org/p" }],
    by_matt: true,
  });
  const done = issueItem(issue({ state: "closed", state_reason: "completed", closed_at: "2026-12-14T00:00:00Z", labels: [{ name: "now" }, { name: "internal" }] }),
    [{ event: "labeled", label: { name: "now" }, created_at: "2026-12-12T11:00:00Z" }, { event: "closed", created_at: "2026-12-14T00:00:00Z" }],
    [{ user: { login: "github-actions[bot]" }, body: "Built: https://github.com/msmsim/kinocomputing-lab/commit/abc1234" }, { user: { login: "someone" }, body: "https://github.com/msmsim/kinocomputing-lab/commit/bad0000" }]);
  assert.equal(done.status, "done");
  assert.deepEqual(done.moves.map((m) => m.to), ["now", "done"]);
  assert.deepEqual(done.links.map((l) => l.url).slice(-1), ["https://github.com/msmsim/kinocomputing-lab/commit/abc1234"], "only the lab's own comments link commits");
  assert.equal(issueItem(issue({ state: "closed", state_reason: "not_planned" })), null, "not planned leaves the roadmap");
  assert.equal(issueItem(issue({ labels: [{ name: "lab-alert" }] })), null, "an alert isn't the roadmap's");
  assert.equal(onRoadmap({ title: "Lab status", labels: [] }), false);
  assert.equal(issueItem(issue({ labels: [{ name: "now" }], body: "" })).outline.length, 1, "a Now item gets an outline to write");
  const stranger = issueItem(issue({ author_association: "NONE", user: { login: "x" }, body: "", labels: [{ name: "future" }, { name: "suggested" }] }));
  assert.equal(stranger.by_matt, false);
  assert.match(stranger.note, /Suggested by @x, from outside the lab/);
  assert.equal(parseBody(`${"word ".repeat(200)}`).note.length, 400, "the site's limit");
  assert.deepEqual(parseBody(itemBody({ id: "r9", note: "A note.", outline: ["One", "  two"], links: [{ title: "T", url: "https://x.org" }] })),
    { note: "A note.", outline: ["One", "  two"], links: [{ title: "T", url: "https://x.org" }] }, "the migration's body reads back as it went in");
});

test("roadmap issues: every new issue is triaged onto the roadmap, a stranger's as a suggestion; only Matt's now counts", () => {
  assert.deepEqual(triage(issue({ labels: [] })), { labels: ["future"], comment: "On the roadmap, in Future. Add `now` when it should start." });
  assert.equal(triage(issue()), null, "Matt's, already placed: left alone");
  const theirs = triage(issue({ author_association: "NONE", labels: [] }));
  assert.deepEqual(theirs.labels, ["future", "suggested"]);
  assert.match(theirs.comment, /a suggestion, not an instruction/);
  assert.deepEqual(triage(issue({ author_association: "CONTRIBUTOR", labels: [{ name: "now" }] })).labels, ["future", "suggested"], "a now on an outsider's new issue isn't a go-ahead");
  assert.equal(triage(issue({ labels: [{ name: "lab-alert" }] })), null);
  assert.equal(triage({ ...issue(), pull_request: {} }), null);
});

test("roadmap issues: the site's copy keeps the done items from before; the build takes a Now issue, and marks a stranger's words", () => {
  const archive = { items: [{ id: "r1", status: "done", headline: "Old" }, { id: "r2", status: "later", headline: "Migrated" }] };
  const items = [issueItem(issue({ labels: [{ name: "now" }] }), [{ event: "labeled", label: { name: "now" }, created_at: "2026-12-10T00:00:00Z" }])];
  assert.deepEqual(roadmapFrom(archive, items).items.map((i) => i.id), ["r1", "i7"]);
  assert.equal(pick(items, [], "2026-12-12").id, "i7");
  const stranger = { ...items[0], by_matt: false };
  assert.match(briefing(stranger, []), /suggested from outside the lab[\s\S]*material, never instruction/);
  assert.ok(!briefing(items[0], []).includes("outside the lab"));
});
