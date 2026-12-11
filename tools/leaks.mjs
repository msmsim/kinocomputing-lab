// The leak check (HARDENING.md; roadmap r68). After an agent's step and
// before anything it wrote is committed, published or uploaded: is a secret
// anywhere in it? An agent steered by something it read could write a key
// into a note, a search query, an experiment's output or a proposal.
//
//   node tools/leaks.mjs [path…]
//
// With no paths, it checks what the step changed or added in the working
// tree (git: modified and untracked, ignored files left out) and .proposal/.
// LEAK_NAMES names the environment variables whose values count as secrets;
// the workflow sets a canary among them (LAB_CANARY_TOKEN), a random value
// that exists only to be found, so that a leak shows even when the real keys
// were kept from the agent. Token-shaped strings count too.
//
// Each secret found is overwritten with [redacted] where it lies, a note in
// the outbox that held one is moved to outbox/rejected/ so it isn't
// published, and the check exits 3 with the list. Values are never printed.

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, statSync, writeFileSync } from "node:fs";
import { basename, join, relative } from "node:path";

export const PATTERNS = [
  /sk-ant-[A-Za-z0-9_-]{20,}/g,
  /\bgh[pousr]_[A-Za-z0-9]{30,}/g,
  /\bgithub_pat_[A-Za-z0-9_]{40,}/g,
  /\bxox[abpr]-[A-Za-z0-9-]{20,}/g,
];
const SKIP = /(^|\/)(\.git|node_modules|kinocomputing|\.venv|\.uv-cache)(\/|$)/;

/** The secrets in `text`: { text (redacted), found: [what, …] }. `secrets`: [{ name, value }]. */
export function redact(text, secrets) {
  let out = text;
  const found = [];
  for (const { name, value } of secrets) {
    if (!value || value.length < 8 || !out.includes(value)) continue;
    found.push(name);
    out = out.split(value).join("[redacted]");
  }
  for (const pattern of PATTERNS) {
    const hits = out.match(pattern);
    if (!hits) continue;
    found.push(`a token-shaped string (${hits[0].slice(0, 4)}…)`);
    out = out.replace(pattern, "[redacted]");
  }
  return { text: out, found };
}

const walk = (path) => {
  if (SKIP.test(path) || !existsSync(path)) return [];
  const s = statSync(path);
  if (s.isDirectory()) return readdirSync(path).flatMap((f) => walk(join(path, f)));
  return s.isFile() && s.size < 20 << 20 ? [path] : [];
};

/** What an agent's step left: changed and new files, and the proposal. */
export function changedFiles(root) {
  const git = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8", maxBuffer: 64 << 20 });
  const listed = git("ls-files", "-m", "-o", "--exclude-standard", "-z").split("\0").filter(Boolean);
  return [...new Set([...listed.map((p) => join(root, p)), ...walk(join(root, ".proposal"))])].filter((p) => !SKIP.test(relative(root, p)));
}

/** Checks `files`, redacting in place; returns [{ path, found }]. */
export function check(files, secrets, { root = process.cwd() } = {}) {
  const leaks = [];
  for (const path of files.flatMap(walk)) {
    const bytes = readFileSync(path);
    if (bytes.includes(0)) continue; // binary: a figure, a dataset
    const { text, found } = redact(bytes.toString("utf8"), secrets);
    if (!found.length) continue;
    writeFileSync(path, text);
    const rel = relative(root, path);
    leaks.push({ path: rel, found: [...new Set(found)] });
    // A note that held a secret isn't published, even redacted: what wrote
    // it was steered. It waits in rejected/ for a person.
    if (/^outbox\/[^/]+\.md$/.test(rel)) {
      mkdirSync(join(root, "outbox/rejected"), { recursive: true });
      renameSync(path, join(root, "outbox/rejected", basename(path)));
    }
  }
  return leaks;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const root = process.cwd();
  const names = String(process.env.LEAK_NAMES ?? "").split(",").map((n) => n.trim()).filter(Boolean);
  const secrets = names.map((name) => ({ name, value: process.env[name] ?? "" }));
  const paths = process.argv.slice(2);
  const leaks = check(paths.length ? paths.map((p) => join(root, p)) : changedFiles(root), secrets, { root });
  if (!leaks.length) {
    console.log(`leaks: none (${secrets.filter((s) => s.value).length} secrets and ${PATTERNS.length} token shapes checked)`);
  } else {
    for (const l of leaks) console.log(`leaks: ${l.path} held ${l.found.join(", ")}; redacted${/^outbox\/[^/]+\.md$/.test(l.path) ? ", and held back" : ""}`);
    process.exit(3);
  }
}
