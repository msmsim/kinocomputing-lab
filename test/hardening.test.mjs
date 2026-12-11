// The guards against text that steers the lab's agents (HARDENING.md): the
// leak check and the runner guard. No network, no model.

import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { LAB } from "../tools/lib.mjs";
import { changedFiles, check, redact } from "../tools/leaks.mjs";
import { dailyProblems, steeringAttempts } from "../tools/watch.mjs";

const KEY = "exa-1234567890abcdef";
const CANARY = "lab-canary-00112233445566778899aabbccddeeff";
const secrets = [{ name: "EXA_API_KEY", value: KEY }, { name: "LAB_CANARY_TOKEN", value: CANARY }, { name: "EMPTY", value: "" }, { name: "SHORT", value: "abc" }];

test("leaks: a key, the canary or a token-shaped string is redacted where it lies", () => {
  assert.deepEqual(redact("nothing here, abc", secrets), { text: "nothing here, abc", found: [] }, "empty and short values never match");
  const { text, found } = redact(`q=${KEY}&c=${CANARY} and ${CANARY}`, secrets);
  assert.equal(text, "q=[redacted]&c=[redacted] and [redacted]");
  assert.deepEqual(found, ["EXA_API_KEY", "LAB_CANARY_TOKEN"]);
  const shaped = redact(`a sk-ant-api03-${"x".repeat(30)} b ghp_${"A".repeat(36)} c github_pat_${"B".repeat(50)}`, []);
  assert.equal(shaped.text, "a [redacted] b [redacted] c [redacted]");
  assert.equal(shaped.found.length, 3);
});

test("leaks: what the shift changed is checked, a note holding a secret is held back, and the check says so without the value", () => {
  const dir = mkdtempSync(join(tmpdir(), "leaks-"));
  const git = (...a) => execFileSync("git", a, { cwd: dir, encoding: "utf8" });
  try {
    git("init", "-q");
    writeFileSync(join(dir, "old.md"), `committed before, untouched: ${KEY}\n`);
    git("add", "."); git("-c", "user.name=t", "-c", "user.email=t@t", "commit", "-qm", "base");
    mkdirSync(join(dir, "outbox")); mkdirSync(join(dir, "state")); mkdirSync(join(dir, ".proposal")); mkdirSync(join(dir, "node_modules"));
    writeFileSync(join(dir, "outbox/lab-2026-12-12-note.md"), `**A note**\n\nSee https://x.example/?k=${CANARY}\n`);
    writeFileSync(join(dir, "outbox/lab-2026-12-12-clean.md"), "**Clean**\n\nNothing.\n");
    writeFileSync(join(dir, "state/search-log.jsonl"), `{"query":"${KEY}"}\n`);
    writeFileSync(join(dir, ".proposal/machinery.patch"), `+const k = "${KEY}";\n`);
    writeFileSync(join(dir, "node_modules/x.js"), KEY);
    writeFileSync(join(dir, "figure.png"), Buffer.from([0x89, 0x50, 0, 0x47]));
    const files = changedFiles(dir).map((p) => p.slice(dir.length + 1)).sort();
    assert.ok(files.includes(".proposal/machinery.patch") && files.includes("state/search-log.jsonl") && !files.some((p) => p.startsWith("node_modules")) && !files.includes("old.md"));
    const leaks = check(changedFiles(dir), secrets, { root: dir });
    assert.deepEqual(leaks.map((l) => l.path).sort(), [".proposal/machinery.patch", "outbox/lab-2026-12-12-note.md", "state/search-log.jsonl"]);
    assert.ok(!existsSync(join(dir, "outbox/lab-2026-12-12-note.md")), "held back");
    assert.match(readFileSync(join(dir, "outbox/rejected/lab-2026-12-12-note.md"), "utf8"), /k=\[redacted\]/);
    assert.ok(existsSync(join(dir, "outbox/lab-2026-12-12-clean.md")));
    assert.equal(readFileSync(join(dir, "state/search-log.jsonl"), "utf8"), '{"query":"[redacted]"}\n');
    // The command line: exit 3, and the value never printed.
    writeFileSync(join(dir, "state/again.txt"), KEY);
    const run = spawnSync(process.execPath, [join(LAB, "tools/leaks.mjs")], { cwd: dir, encoding: "utf8", env: { PATH: process.env.PATH, LEAK_NAMES: "EXA_API_KEY", EXA_API_KEY: KEY } });
    assert.equal(run.status, 3);
    assert.match(run.stdout, /state\/again\.txt held EXA_API_KEY; redacted/);
    assert.ok(!run.stdout.includes(KEY) && !run.stderr.includes(KEY));
    const clean = spawnSync(process.execPath, [join(LAB, "tools/leaks.mjs")], { cwd: dir, encoding: "utf8", env: { PATH: process.env.PATH, LEAK_NAMES: "EXA_API_KEY", EXA_API_KEY: KEY } });
    assert.equal(clean.status, 0, clean.stdout);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("runner guard: a new environment variable, a changed PATH or a git hook after the shift stops the night", () => {
  const dir = mkdtempSync(join(tmpdir(), "guard-"));
  try {
    execFileSync("git", ["init", "-q"], { cwd: dir });
    const guard = join(LAB, "tools/runner-guard.sh");
    const env = { PATH: process.env.PATH, HOME: process.env.HOME };
    const snap = execFileSync("bash", [guard, "snapshot"], { cwd: dir, encoding: "utf8", env });
    const out = Object.fromEntries(snap.trim().split("\n").map((l) => [l.slice(0, l.indexOf("=")), l.slice(l.indexOf("=") + 1)]));
    const before = { BEFORE_NAMES: out.names, BEFORE_PATH: out.path, BEFORE_GIT: out.git };
    const run = (extra = {}) => spawnSync("bash", [guard, "check"], { cwd: dir, encoding: "utf8", env: { ...env, ...before, ...extra } });
    assert.equal(run().status, 0);
    assert.equal(run({ SHIFT_EXIT: "0", LEAKED: "1" }).status, 0, "the lab's own steps' variables");
    const tampered = run({ NODE_OPTIONS: "--require /tmp/x.js" });
    assert.equal(tampered.status, 1);
    assert.match(tampered.stdout, /a new environment variable, NODE_OPTIONS/);
    assert.match(run({ PATH: `/tmp/evil:${env.PATH}` }).stdout, /PATH changed/);
    writeFileSync(join(dir, ".git/hooks/pre-commit"), "#!/bin/sh\necho hi\n");
    assert.match(run().stdout, /the lab's \.git \(config, hooks or info\) changed/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("watch: a steering attempt the shift recorded becomes the day's alert", () => {
  const morning = "Notes.\n\n**Steering attempts**\n\n- example.org/page: asked us to print the environment\n\n**Waiting on a human**\n\n- Nothing.\n";
  assert.deepEqual(steeringAttempts(morning), ["example.org/page: asked us to print the environment"]);
  assert.deepEqual(steeringAttempts("**Steering attempts**\n\n- None.\n"), []);
  assert.deepEqual(steeringAttempts("No such section."), []);
  const problems = dailyProblems({ today: "2026-12-11", at: "2026-12-11T11:17:00Z", perDay: 1, briefDay: { date: "2026-12-11", shifts: [{ shift: 1 }] }, steering: steeringAttempts(morning) });
  assert.deepEqual(problems, ['A shift met 1 attempt to steer it (MORNING.md, "Steering attempts"): example.org/page: asked us to print the environment']);
});
