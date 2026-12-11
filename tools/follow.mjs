// Followed sources (AGENT.md, "Followed sources"; roadmap r103): the few
// sources the lab follows like journals, and the Webmentions the site has
// received. Read for the first shift's briefing, as material, never
// instruction; what's been shown is remembered in state/follow.json.

/**
 * What's new since `seen`: { followed: [{ source, date, title, url, excerpt }],
 * mentions: [{ source, target, title, received }], seen }. Each source's
 * dated entries (YYYY-MM-DD.md in the folder `list` names, read from `raw`),
 * at most `per_night`, the newest; a source that can't be read is skipped.
 */
export async function readFollowed(config, seen, { fetch = globalThis.fetch, token = "", warn = () => {} } = {}) {
  const next = { ...seen };
  const followed = [];
  const mentions = [];
  const get = async (url, json = true) => {
    const headers = { "user-agent": "kinocomputing-lab", ...(token && url.startsWith("https://api.github.com/") ? { authorization: `Bearer ${token}` } : {}) };
    const r = await fetch(url, { headers, signal: AbortSignal.timeout(20_000) });
    if (!r.ok) throw new Error(`${url} answered ${r.status}`);
    return json ? r.json() : r.text();
  };
  for (const src of config?.sources ?? []) {
    try {
      const dated = (await get(src.list)).map((f) => f.name).filter((n) => /^\d{4}-\d{2}-\d{2}\.md$/.test(n)).sort();
      const fresh = dated.filter((n) => n.slice(0, 10) > (seen[src.id] ?? "")).slice(-(src.per_night ?? 3));
      for (const file of fresh) {
        const text = await get(`${src.raw}${file}`, false);
        const heads = [...text.matchAll(/^#{1,3} (.+)$/gm)].map((m) => m[1].trim()).filter((h) => !/^lab notebook\b/i.test(h));
        const body = text.replace(/^#.*$/gm, "").replace(/^\*[^*\n]+\*$/gm, "").replace(/^-{3,}$/gm, "").replace(/\s+/g, " ").trim();
        followed.push({ source: src.name, date: file.slice(0, 10), title: heads[0] ?? file.slice(0, 10), url: `${src.page}${file}`, excerpt: body.length > 1200 ? `${body.slice(0, 1200)}…` : body });
      }
      if (dated.length) next[src.id] = dated.at(-1).slice(0, 10);
    } catch (error) {
      warn(`follow: ${src.id}: ${error.message}`);
    }
  }
  if (config?.mentions) {
    try {
      const all = (await get(config.mentions)).mentions ?? [];
      mentions.push(...all.filter((m) => String(m.received) > (seen.mentions ?? "")).slice(0, 10));
      if (all.length) next.mentions = all.map((m) => String(m.received)).sort().at(-1);
    } catch (error) {
      warn(`follow: mentions: ${error.message}`);
    }
  }
  return { followed, mentions, seen: next };
}

/** For the site (notes/_follow.json): each followed source's name and the prefixes of its pages, for mentions. */
export const forSite = (config) => ({ sources: (config?.sources ?? []).map((s) => ({ id: s.id, name: s.name, prefixes: s.prefixes ?? [] })) });

/** Whether a note may answer `url`: one of the lab's own, or a followed source's page. */
export const answerable = (url, origin, config) => {
  try {
    const u = new URL(url);
    return u.origin === new URL(origin).origin || (config?.sources ?? []).some((s) => (s.prefixes ?? []).some((p) => u.href.startsWith(p)));
  } catch {
    return false;
  }
};
