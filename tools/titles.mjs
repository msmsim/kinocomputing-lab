// Titles (roadmap r90). A title is most of what a reader or an agent sees of
// a note: in the stream, the feeds, share cards and search. The shift drafts
// several and picks the one that says most in fewest words without
// overclaiming (AGENT.md, "Titles"); settle checks what can be checked.
//
// Only a title another note already has is held back: two notes a reader
// can't tell apart. The rest are judgment, so they are mentioned in the
// morning report, for the next shift to learn from, and the note goes out.

const STOP = new Set("a an the of in on for to and or but is are be as at by with from its it this that than not no yet into how what why when where who does do can".split(" "));
const words = (title) => String(title).toLowerCase().replace(/[^a-z0-9%\s-]/g, " ").split(/\s+/).filter((w) => w && !STOP.has(w));

/** How alike two titles are: shared words over all words, ignoring the small ones. */
export function overlap(a, b) {
  const x = new Set(words(a));
  const y = new Set(words(b));
  if (!x.size || !y.size) return 0;
  const shared = [...x].filter((w) => y.has(w)).length;
  return shared / new Set([...x, ...y]).size;
}

export const MOST = 60;
export const CLOSE = 0.4;
export const DRAFTS = 3;

const WEAK = [
  [/^(?:a note on|notes on|on|thoughts on|some thoughts|exploring|investigating|towards?|understanding|an? (?:look|study|analysis|investigation|exploration) (?:at|of|into))\b/i, "opens with a label, not the finding"],
  [/\b(?:breakthrough|revolution(?:ary|ises|izes)?|game[- ]chang\w*|stunning|shocking|definitive(?:ly)?|ultimate|proves?|proven)\b/i, "overclaims"],
  [/\b(?:interesting|various|some things|stuff|several aspects)\b/i, "uses a vague word"],
  [/\b(?:[ecrq]-?\d{3}|r\d{2,3})\b/i, "names a lab id readers can't look up"],
];

/**
 * What to say about a new note's title. `others`: [{ name, title }] of the
 * published notes; `drafts`: the front matter's `title_drafts` (a string,
 * "one | two | three"). Returns { refuse, notes }: a reason to hold the note
 * back, or null; and the remarks for the morning report.
 */
export function titleProblems(title, { name = "", others = [], drafts = "", kind = "notebook", update = false } = {}) {
  const notes = [];
  const t = String(title ?? "").trim();
  if (!t) return { refuse: null, notes };
  const same = others.find((o) => o.name !== name && String(o.title).trim().toLowerCase() === t.toLowerCase());
  if (same) return { refuse: `— its title is ${same.name}'s, word for word: say what this note adds`, notes };
  if (t.length > MOST) notes.push(`is ${t.length} characters, over ${MOST}`);
  for (const [pattern, why] of WEAK) if (pattern.test(t)) notes.push(why);
  if (/\?$/.test(t) && kind !== "brief") notes.push("is a question: if the note has an answer, the title should say it");
  const close = others.filter((o) => o.name !== name && overlap(t, o.title) >= CLOSE).sort((a, b) => overlap(t, b.title) - overlap(t, a.title))[0];
  if (close) notes.push(`reads like ${close.name}'s ("${close.title}"): say what's different`);
  if (!update && kind !== "brief") {
    const n = String(drafts ?? "").split("|").map((d) => d.trim()).filter(Boolean).length;
    if (n < DRAFTS) notes.push(`came with ${n} draft${n === 1 ? "" : "s"} (\`title_drafts:\`), not ${DRAFTS} or more`);
  }
  return { refuse: null, notes };
}
