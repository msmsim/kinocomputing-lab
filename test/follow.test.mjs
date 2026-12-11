// Followed sources and mentions (tools/follow.mjs; roadmap r103). No network:
// the sources are a table.

import { test } from "node:test";
import assert from "node:assert/strict";
import { answerable, forSite, readFollowed } from "../tools/follow.mjs";
import { renderNote } from "../tools/render.mjs";
import { KINO } from "../tools/lib.mjs";

const config = { sources: [{ id: "agent", name: "An agent", list: "https://api.github.com/repos/o/agent/contents/notebook", raw: "https://raw.example/notebook/", page: "https://github.com/o/agent/blob/main/notebook/", prefixes: ["https://github.com/o/agent/"], per_night: 2 }], mentions: "https://k.example/api/mentions" };
const table = {
  [config.sources[0].list]: [{ name: "README.md" }, { name: "2026-12-08.md" }, { name: "2026-12-09.md" }, { name: "2026-12-10.md" }],
  "https://raw.example/notebook/2026-12-09.md": "# Lab Notebook — 2026-12-09\n\n*Daemon-generated entries.*\n\n---\n\n## Ossification, again\n\nProtocols harden as they succeed.",
  "https://raw.example/notebook/2026-12-10.md": `## Ideas from Discord\n\n${"word ".repeat(400)}`,
  [config.mentions]: { mentions: [{ source: "https://x.example/a", target: "https://k.example/lab-1", title: "A reply", received: "2026-12-10T09:00:00Z" }, { source: "https://x.example/old", target: "https://k.example/lab-0", title: "", received: "2026-12-01T09:00:00Z" }] },
};
const fetch = async (url, init) => {
  const body = table[url];
  if (body === undefined) return { ok: false, status: 404 };
  return { ok: true, status: 200, json: async () => body, text: async () => body, init };
};

test("followed: what's new since last time, a few a night, the newest; mentions since last time; a failure costs only that source", async () => {
  const { followed, mentions, seen } = await readFollowed(config, { agent: "2026-12-08", mentions: "2026-12-05T00:00:00Z" }, { fetch });
  assert.deepEqual(followed.map((f) => [f.date, f.title, f.url]), [
    ["2026-12-09", "Ossification, again", "https://github.com/o/agent/blob/main/notebook/2026-12-09.md"],
    ["2026-12-10", "Ideas from Discord", "https://github.com/o/agent/blob/main/notebook/2026-12-10.md"],
  ]);
  assert.equal(followed[0].excerpt, "Protocols harden as they succeed.", "headings and the boilerplate left out");
  assert.ok(followed[1].excerpt.length <= 1201 && followed[1].excerpt.endsWith("…"));
  assert.deepEqual(mentions.map((m) => m.title), ["A reply"]);
  assert.deepEqual(seen, { agent: "2026-12-10", mentions: "2026-12-10T09:00:00Z" });
  const again = await readFollowed(config, seen, { fetch });
  assert.deepEqual([again.followed, again.mentions], [[], []], "nothing new, nothing shown");
  const warned = [];
  const down = await readFollowed(config, {}, { fetch: async () => ({ ok: false, status: 503 }), warn: (w) => warned.push(w) });
  assert.deepEqual(down.followed, []);
  assert.equal(warned.length, 2);
  let auth;
  await readFollowed(config, {}, { fetch: async (url, init) => { if (url.startsWith("https://api.github.com/")) auth = init.headers.authorization; return fetch(url, init); }, token: "t0k" });
  assert.equal(auth, "Bearer t0k", "the token only to GitHub's API");
});

test("followed: a note may answer a followed source's page, and nothing else outside the lab", async () => {
  assert.equal(answerable("https://github.com/o/agent/blob/main/notebook/2026-12-10.md", "https://www.kinocomputing.com/", config), true);
  assert.equal(answerable("https://www.kinocomputing.com/some-take", "https://www.kinocomputing.com/", config), true);
  assert.equal(answerable("https://github.com/o/other/x", "https://www.kinocomputing.com/", config), false);
  assert.deepEqual(forSite(config), { sources: [{ id: "agent", name: "An agent", prefixes: ["https://github.com/o/agent/"] }] });
  const base = { markdown: "**On ossification**\n\nWe have a result that bears on it.\n", name: "lab-2026-12-12-ossification", kino: KINO, origin: "https://www.kinocomputing.com/", at: "2026-12-12T03:00:00Z", model: "m", follow: config };
  const page = await renderNote({ ...base, answers: "https://github.com/o/agent/blob/main/notebook/2026-12-10.md" });
  assert.match(page, /<p class="source"><a href="https:\/\/github\.com\/o\/agent\/blob\/main\/notebook\/2026-12-10\.md">/);
  await assert.rejects(renderNote({ ...base, answers: "https://elsewhere.example/x" }), /isn't a note on kinocomputing or a page of a source the lab follows/);
});
