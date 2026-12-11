// The agent on a machine of its own (HARDENING.md; roadmap r99): the key
// proxy, and the agent's work carried to a fresh machine. No network.

import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawn, spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { LAB } from "../tools/lib.mjs";
import { handler, route } from "../tools/key-proxy.mjs";

const keys = { exa: "exa-secret-1234567890", s2: "s2-secret-1234567890" };

test("key proxy: only its two routes, the key added there and never handed back", async () => {
  assert.equal(route("/exa/search", {}, keys).url, "https://api.exa.ai/search");
  assert.equal(route("/exa/search", {}, keys).headers["x-api-key"], keys.exa);
  assert.equal(route("/s2/graph/v1/paper/search?query=a%20b&fields=title,year", {}, keys).url, "https://api.semanticscholar.org/graph/v1/paper/search?query=a%20b&fields=title,year");
  assert.equal(route("/s2/graph/v1/paper/x", {}, { exa: "", s2: "" }).headers["x-api-key"], undefined, "S2 without a key: the public pool");
  assert.equal(route("/exa/search", {}, { exa: "", s2: "" }), null, "Exa off without its key");
  for (const bad of ["/https://evil.example/", "/exa", "/other/x", "/exa/../x?\n", "/s2/x y"]) assert.equal(route(bad, {}, keys), null, bad);
  assert.deepEqual(Object.keys(route("/exa/search", { authorization: "Bearer agent", cookie: "c", "content-type": "application/json" }, keys).headers).sort(), ["authorization", "content-type", "x-api-key"], "the caller's other headers dropped");

  const seen = [];
  const upstream = async (url, init) => { seen.push({ url, init }); return { status: 200, headers: new Map([["content-type", "application/json"]]), arrayBuffer: async () => Buffer.from(`{"echo":"${keys.exa}"}`) }; };
  const server = createServer(handler(keys, { fetch: upstream, exaRequests: 1 }));
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    const one = await fetch(`${base}/exa/search`, { method: "POST", headers: { "content-type": "application/json" }, body: "{}" });
    assert.equal(await one.text(), '{"echo":"[redacted]"}', "a key echoed back is redacted");
    assert.equal(seen[0].init.headers["x-api-key"], keys.exa);
    assert.equal((await fetch(`${base}/exa/search`, { method: "POST", body: "{}" })).status, 429, "Exa stops at its cap");
    assert.equal((await fetch(`${base}/nowhere`)).status, 404);

    // The lab's own search tool, pointed at the proxy, with no key of its own.
    // Run apart, not blocking: this process serves the proxy meanwhile.
    const out = await new Promise((resolve) => {
      const child = spawn(process.execPath, ["--input-type=module", "-e",
        `import { searchMore } from "${join(LAB, "tools/sources.mjs")}"; const r = await searchMore("s2", "reservoir", { n: 1, sleep: async () => {} }); console.log(JSON.stringify(r));`],
        { env: { PATH: process.env.PATH, LAB_KEY_PROXY: base } });
      let stderr = "";
      child.stderr.on("data", (d) => { stderr += d; });
      child.on("close", (status) => resolve({ status, stderr }));
    });
    assert.equal(out.status, 0, out.stderr);
    assert.match(seen.at(-1).url, /^https:\/\/api\.semanticscholar\.org\/graph\/v1\/paper\/search\?query=reservoir/, "through the proxy, to S2");
    assert.equal(seen.at(-1).init.headers["x-api-key"], keys.s2);
  } finally {
    server.close();
  }
});

test("shift work: what the agent changed crosses; machinery, links and .git don't; deletions follow", () => {
  const root = mkdtempSync(join(tmpdir(), "shift-work-"));
  const git = (cwd, ...a) => execFileSync("git", a, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
  const sh = (cwd, ...a) => spawnSync("bash", [join(cwd, "tools/shift-work.sh"), ...a], { cwd, encoding: "utf8" });
  try {
    const main = join(root, "main");
    mkdirSync(join(main, "tools"), { recursive: true });
    cpSync(join(LAB, "tools/shift-work.sh"), join(main, "tools/shift-work.sh"));
    cpSync(join(LAB, "tools/restore-machinery.sh"), join(main, "tools/restore-machinery.sh"));
    mkdirSync(join(main, "state")); mkdirSync(join(main, "journal"));
    writeFileSync(join(main, "state/old.json"), "{}\n");
    writeFileSync(join(main, "journal/gone.md"), "x\n");
    writeFileSync(join(main, "AGENT.md"), "rules\n");
    writeFileSync(join(main, ".gitignore"), ".proposal/\n.shift/\nstate/claude-output.json\n");
    git(main, "init", "-q"); git(main, "add", "-A"); git(main, "-c", "user.name=t", "-c", "user.email=t@t", "commit", "-qm", "main");
    const agent = join(root, "agent");
    git(root, "clone", "-q", main, agent);
    // The agent's night: notes, state, a deletion, a proposal; and, put back
    // already by the restore, nothing of the machinery.
    mkdirSync(join(agent, "outbox"));
    writeFileSync(join(agent, "outbox/lab-2026-12-12-note.md"), "**A note**\n");
    writeFileSync(join(agent, "state/old.json"), '{"n":1}\n');
    writeFileSync(join(agent, "state/claude-output.json"), '{"total_cost_usd":0.5}\n');
    rmSync(join(agent, "journal/gone.md"));
    mkdirSync(join(agent, ".proposal")); writeFileSync(join(agent, ".proposal/machinery.patch"), "+x\n");
    symlinkSync("/etc/passwd", join(agent, "state/link"));
    const tgz = join(root, "work.tgz");
    const packed = sh(agent, "pack", tgz);
    assert.equal(packed.status, 0, packed.stderr);
    assert.match(packed.stdout, /1 deletion/);

    const fresh = join(root, "fresh");
    git(root, "clone", "-q", main, fresh);
    const got = sh(fresh, "unpack", tgz);
    assert.equal(got.status, 0, got.stdout + got.stderr);
    assert.equal(readFileSync(join(fresh, "outbox/lab-2026-12-12-note.md"), "utf8"), "**A note**\n");
    assert.equal(readFileSync(join(fresh, "state/old.json"), "utf8"), '{"n":1}\n');
    assert.ok(existsSync(join(fresh, "state/claude-output.json")) && existsSync(join(fresh, ".proposal/machinery.patch")));
    assert.ok(!existsSync(join(fresh, "journal/gone.md")), "the deletion followed");
    assert.ok(!existsSync(join(fresh, "state/link")), "a link never crosses");

    // A package that carries machinery, .git or a link is refused whole.
    for (const [name, make] of [
      ["machinery", (d) => { writeFileSync(join(d, "AGENT.md"), "new rules\n"); return ["AGENT.md"]; }],
      ["git", (d) => { mkdirSync(join(d, ".git/hooks"), { recursive: true }); writeFileSync(join(d, ".git/hooks/pre-commit"), "x"); return [".git/hooks/pre-commit"]; }],
      ["link", (d) => { symlinkSync("/etc/passwd", join(d, "state/l2")); return ["state/l2"]; }],
    ]) {
      const d = join(root, `evil-${name}`);
      mkdirSync(join(d, "state"), { recursive: true });
      const files = make(d);
      const bad = join(root, `${name}.tgz`);
      execFileSync("tar", ["-czf", bad, ...files], { cwd: d });
      const before = readFileSync(join(fresh, "AGENT.md"), "utf8");
      const out = sh(fresh, "unpack", bad);
      assert.equal(out.status, 3, `${name}: ${out.stdout}`);
      assert.match(out.stdout, /refused/);
      assert.equal(readFileSync(join(fresh, "AGENT.md"), "utf8"), before, `${name}: nothing unpacked`);
    }
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("behind a proxy (the sandbox's), the search tools go through it, even to the key proxy on 127.0.0.1", async () => {
  const asked = [];
  // A stand-in for the sandbox's proxy: it answers every request itself.
  const proxy = createServer((req, res) => { asked.push(`${req.method} ${req.url} ${req.headers["content-type"] ?? ""}`); res.writeHead(201, { "content-type": "application/json" }); res.end('{"via":"proxy"}'); });
  await new Promise((r) => proxy.listen(0, "127.0.0.1", r));
  try {
    const out = await new Promise((resolve) => {
      const child = spawn(process.execPath, ["--input-type=module", "-e",
        `import { viaProxy } from "${join(LAB, "tools/sources.mjs")}"; const f = viaProxy(); const r = await f("http://127.0.0.1:8787/exa/search", { method: "POST", headers: { "content-type": "application/json" }, body: "{}" }); console.log(r.status, JSON.stringify(await r.json()));`],
        { env: { PATH: process.env.PATH, HTTP_PROXY: `http://127.0.0.1:${proxy.address().port}`, NO_PROXY: "127.0.0.1,localhost" } });
      let stdout = "";
      let stderr = "";
      child.stdout.on("data", (d) => { stdout += d; });
      child.stderr.on("data", (d) => { stderr += d; });
      child.on("close", (status) => resolve({ status, stdout, stderr }));
    });
    assert.equal(out.status, 0, out.stderr);
    assert.equal(out.stdout.trim(), '201 {"via":"proxy"}');
    assert.deepEqual(asked, ["POST http://127.0.0.1:8787/exa/search application/json"], "through the proxy, despite NO_PROXY");
  } finally {
    proxy.close();
  }
});

test("key proxy on a Unix socket, found by its file: the search tools reach it with no address in their environment", async () => {
  const dir = mkdtempSync(join(tmpdir(), "kp-"));
  const socket = join(dir, "proxy.sock");
  const seen = [];
  const upstream = async (url, init) => { seen.push({ url, init }); return { status: 200, headers: new Map([["content-type", "application/json"]]), arrayBuffer: async () => Buffer.from('{"data":[],"results":[]}') }; };
  const server = createServer(handler(keys, { fetch: upstream }));
  await new Promise((r) => server.listen(socket, r));
  writeFileSync(join(dir, "proxy.json"), JSON.stringify({ socket, exa: true }));
  try {
    const run = (code) => new Promise((resolve) => {
      const child = spawn(process.execPath, ["--input-type=module", "-e", code], { env: { PATH: process.env.PATH, LAB_KEY_PROXY_FILE: join(dir, "proxy.json") } });
      let stderr = "";
      child.stderr.on("data", (d) => { stderr += d; });
      child.on("close", (status) => resolve({ status, stderr }));
    });
    const s2 = await run(`import { searchMore } from "${join(LAB, "tools/sources.mjs")}"; await searchMore("s2", "reservoir", { n: 1, sleep: async () => {} });`);
    assert.equal(s2.status, 0, s2.stderr);
    assert.match(seen.at(-1).url, /^https:\/\/api\.semanticscholar\.org\/graph\/v1\/paper\/search/);
    const exa = await run(`import { search } from "${join(LAB, "tools/search.mjs")}"; await search("exa", "reservoir", { n: 1, run: { date: "2026-12-12", exa_usd: 1 }, log: [] });`);
    assert.equal(exa.status, 0, exa.stderr);
    assert.equal(seen.at(-1).url, "https://api.exa.ai/search");
    assert.equal(seen.at(-1).init.headers["x-api-key"], keys.exa, "the key added by the proxy, not the tool");
  } finally {
    server.close();
    rmSync(dir, { recursive: true, force: true });
  }
});
