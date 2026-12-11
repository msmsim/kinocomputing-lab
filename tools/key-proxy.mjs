// The key proxy (HARDENING.md; roadmap r99). The search tools need the Exa
// and Semantic Scholar keys, and an agent steered by something it read could
// send a key it can see anywhere WebFetch reaches. So the agent never sees
// them: this small server holds them, started before the shift as another
// user (whose memory and environment the agent's user can't read), and the
// search tools call it on localhost (LAB_KEY_PROXY) instead of the services.
//
//   node tools/key-proxy.mjs <socket path | port>    reads {"exa": "...", "s2": "...", "exa_requests": 60}
//                                      as JSON on stdin, then serves:
//     /exa/<path>  → https://api.exa.ai/<path>, with the Exa key
//     /s2/<path>   → https://api.semanticscholar.org/<path>, with the S2 key if there is one
//
// Nothing else is forwarded, the keys are never in a response, and Exa calls
// stop at `exa_requests` (the key's own limit at Exa is the backstop).

import { chmodSync, rmSync } from "node:fs";
import { createServer } from "node:http";

export const ROUTES = {
  exa: { origin: "https://api.exa.ai", key: "exa" },
  s2: { origin: "https://api.semanticscholar.org", key: "s2" },
};

/** Where a request goes, with which headers; or null if it may not go anywhere. */
export function route(url, headers, keys) {
  const m = String(url).match(/^\/(exa|s2)(\/[A-Za-z0-9/_.\-?=&%:,+()!*'~]*)$/);
  if (!m) return null;
  const r = ROUTES[m[1]];
  const key = keys[r.key];
  if (m[1] === "exa" && !key) return null;
  const out = {};
  for (const [k, v] of Object.entries(headers)) {
    if (["content-type", "accept"].includes(k.toLowerCase())) out[k.toLowerCase()] = v;
  }
  if (key) {
    out["x-api-key"] = key;
    if (m[1] === "exa") out.authorization = `Bearer ${key}`;
  }
  return { url: `${r.origin}${m[2]}`, headers: out, service: m[1] };
}

/** The proxy, as a request handler: `keys` from stdin, `fetch` to the services. */
export function handler(keys, { fetch = globalThis.fetch, exaRequests = 60 } = {}) {
  let exaUsed = 0;
  return async (req, res) => {
    const body = await new Promise((resolve) => { const parts = []; req.on("data", (c) => parts.push(c)); req.on("end", () => resolve(Buffer.concat(parts))); });
    const to = route(req.url, req.headers, keys);
    if (!to) { res.writeHead(404, { "content-type": "text/plain" }); return res.end("not a route the key proxy serves\n"); }
    if (to.service === "exa" && ++exaUsed > exaRequests) { res.writeHead(429, { "content-type": "text/plain" }); return res.end(`the key proxy's ${exaRequests} Exa requests for this run are used\n`); }
    try {
      const r = await fetch(to.url, { method: req.method, headers: to.headers, ...(["GET", "HEAD"].includes(req.method) ? {} : { body }), signal: AbortSignal.timeout(120_000) });
      const text = Buffer.from(await r.arrayBuffer());
      res.writeHead(r.status, { "content-type": r.headers.get("content-type") ?? "application/octet-stream" });
      // A service that echoed a key back would hand it to the agent: never.
      let out = text.toString("utf8");
      for (const k of Object.values(keys)) if (typeof k === "string" && k.length >= 8) out = out.split(k).join("[redacted]");
      res.end(out);
    } catch (error) {
      res.writeHead(502, { "content-type": "text/plain" });
      res.end(`the key proxy couldn't reach ${to.service}: ${error.message}\n`);
    }
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const where = process.argv[2] ?? "8787";
  const chunks = [];
  process.stdin.on("data", (c) => chunks.push(c));
  process.stdin.on("end", () => {
    const given = JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}");
    const keys = { exa: given.exa || "", s2: given.s2 || "" };
    const server = createServer(handler(keys, { exaRequests: Number(given.exa_requests) || 60 }));
    const ready = () => console.log(`key-proxy: on ${where}, Exa ${keys.exa ? "on" : "off"}, S2 ${keys.s2 ? "keyed" : "public pool"}`);
    // A path is a Unix socket, which the agent's user may connect to but not
    // replace (its folder is the proxy user's); a number is a local port.
    if (String(where).startsWith("/")) {
      rmSync(where, { force: true });
      server.listen(where, () => { chmodSync(where, 0o666); ready(); });
    } else server.listen(Number(where), "127.0.0.1", ready);
  });
}
