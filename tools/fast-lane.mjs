// Whether a proposal from the night shift may merge itself (README,
// "Proposals"): small, away from everything that judges or publishes, with a
// test added and none taken out, once the Tests workflow has passed it and
// the mutants its change could reach. Anything else waits for the PI.
//
//   node tools/fast-lane.mjs <base> [<head>]   prints fast=true|false and why=…
//
// Run from main's own copy, by main's own Tests workflow: never the
// proposal's, which could rewrite it.
//
// The agent has autonomy over its work and none over the rules that judge it
// (INFLUENCES.md): so the lane is a list of what may change, not of what may
// not, and a change to the lane is itself a change to a judge.

import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

/** Paths a proposal may change and still merge itself. */
export const LANE = [
  "tools/search.mjs", "tools/sources.mjs", "tools/week.mjs",
  "voices/", "reference/", "experiments/_template/", "analyses/_template/",
  // The tests themselves, but not what judges them: the mutant runner, its
  // memory and the test lab stay the PI's.
  /^test\/[a-z0-9-]+\.test\.mjs$/,
];
const inLane = (path) => LANE.some((p) => (p instanceof RegExp ? p.test(path) : p.endsWith("/") ? path.startsWith(p) : path === p));
/** At most this many lines added and removed, all told. */
export const MOST_LINES = 80;

/** The hosts named in some text's URLs. */
export const hostsIn = (text) => [...String(text).matchAll(/https?:\/\/([a-z0-9.-]+)/gi)].map((m) => m[1].toLowerCase());

/**
 * What in a change's added code (tests aside) is for the PI to see, however
 * small: the search tools hold the lab's keys, so a proposal steered by
 * something a shift read could send them somewhere new (HARDENING.md).
 * `added`: the added lines; `knownHosts`: hosts main's tools already call.
 */
export function reach(added, knownHosts) {
  const text = added.join("\n");
  const known = new Set(knownHosts);
  const fresh = [...new Set(hostsIn(text))].filter((h) => !known.has(h));
  if (fresh.length) return `it calls ${fresh.join(", ")}, which the lab's tools don't call yet`;
  if (/process\.env\b|\bDeno\.env\b|import\.meta\.env\b/.test(text)) return "it reads the environment, where the keys are";
  if (/child_process|\bexec(?:Sync|File|FileSync)?\(|\bspawn(?:Sync)?\(|\beval\(|new Function\(|\bimport\(/.test(text)) return "it runs other code (child processes, eval or a dynamic import)";
  return null;
}

/**
 * The verdict on a change: `files` from `git diff --numstat` ({ path, added,
 * removed }), how many lines it removes from the tests, and the lines it adds
 * outside the tests with the hosts main's tools already call.
 */
export function judge(files, testLinesRemoved, { added = [], knownHosts = [] } = {}) {
  if (!files.length) return { fast: false, why: "it changes nothing" };
  const off = files.filter((f) => !inLane(f.path));
  if (off.length) return { fast: false, why: `it changes ${off.map((f) => f.path).join(", ")}, which the fast lane doesn't cover: the lab's judges and publishing are the PI's to change` };
  if (testLinesRemoved) return { fast: false, why: `it takes ${testLinesRemoved} line(s) out of the tests` };
  const reaching = reach(added, knownHosts);
  if (reaching) return { fast: false, why: `${reaching}: that is for the PI to see` };
  const size = files.reduce((n, f) => n + f.added + f.removed, 0);
  if (size > MOST_LINES) return { fast: false, why: `it changes ${size} lines, more than the fast lane's ${MOST_LINES}` };
  const code = files.some((f) => !f.path.startsWith("test/") && f.path.endsWith(".mjs"));
  const tested = files.some((f) => f.path.startsWith("test/") && f.added > 0);
  if (code && !tested) return { fast: false, why: "it changes code without adding a test" };
  return { fast: true, why: `${size} lines in ${files.map((f) => f.path).join(", ")}, tests added, none taken out` };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [base, head = "HEAD"] = process.argv.slice(2);
  const git = (...args) => execFileSync("git", args, { encoding: "utf8", maxBuffer: 64 << 20 });
  const files = git("diff", "--numstat", base, head).split("\n").filter(Boolean).map((l) => {
    const [added, removed, path] = l.split("\t");
    return { path, added: Number(added) || 0, removed: Number(removed) || 0 };
  });
  const testLinesRemoved = git("diff", "-U0", base, head, "--", "test/").split("\n").filter((l) => l.startsWith("-") && !l.startsWith("---")).length;
  const added = git("diff", "-U0", base, head, "--", ".", ":!test/").split("\n").filter((l) => l.startsWith("+") && !l.startsWith("+++")).map((l) => l.slice(1));
  const tools = git("ls-tree", "-r", "--name-only", base, "--", "tools/").split("\n").filter((p) => p.endsWith(".mjs"));
  const knownHosts = [...new Set(tools.flatMap((p) => hostsIn(git("show", `${base}:${p}`))))];
  const { fast, why } = judge(files, testLinesRemoved, { added, knownHosts });
  console.log(`fast=${fast}`);
  console.log(`why=${why.replace(/\n/g, " ")}`);
}
