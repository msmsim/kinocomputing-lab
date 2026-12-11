// Titles (tools/titles.mjs, roadmap r90). No model, no network.

import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { overlap, titleProblems } from "../tools/titles.mjs";
import { makeWorld } from "./helpers.mjs";

const drafts = "One | Two | Three";

test("titles: the weak patterns are named; a title another note has is refused", () => {
  const others = [
    { name: "lab-2026-12-01-old-skills-claim", title: "A check against old skills kept them safe by learning nothing" },
    { name: "lab-2026-12-01-same", title: "Photonic chips beat GPUs on one task" },
  ];
  const say = (title, extra = {}) => titleProblems(title, { name: "lab-2026-12-02-new", others, drafts, ...extra });
  assert.deepEqual(say("Noisy oscillators can't match a digital reservoir, yet"), { refuse: null, notes: [] });
  assert.match(say("photonic chips beat GPUs on one task").refuse, /lab-2026-12-01-same's, word for word/, "case doesn't make it new");
  assert.equal(titleProblems("Photonic chips beat GPUs on one task", { name: "lab-2026-12-01-same", others, drafts, update: true }).refuse, null, "an update keeps its own title");
  assert.deepEqual(say("A note on reservoir computing").notes, ["opens with a label, not the finding"]);
  assert.deepEqual(say("Exploring memory in slime moulds").notes, ["opens with a label, not the finding"]);
  assert.deepEqual(say("A breakthrough in analog chips").notes, ["overclaims"]);
  assert.deepEqual(say("Some interesting results on memristors").notes, ["uses a vague word"]);
  assert.deepEqual(say("What e004 found about NARMA-10").notes, ["names a lab id readers can't look up"]);
  assert.deepEqual(say("Do reservoirs work best at the edge of chaos?").notes, ["is a question: if the note has an answer, the title should say it"]);
  assert.match(say("A check against old skills protected them by refusing to learn").notes.join("; "), /reads like lab-2026-12-01-old-skills-claim's/);
  assert.deepEqual(say("x".repeat(61)).notes, ["is 61 characters, over 60"]);
  assert.deepEqual(titleProblems("Photonic chips reach 10 fJ per operation", { others, drafts: "Only one" }).notes, ["came with 1 draft (`title_drafts:`), not 3 or more"]);
  assert.deepEqual(titleProblems("Photonic chips reach 10 fJ per operation", { others, update: true }).notes, [], "an update needn't draft again");
  assert.ok(overlap("Where today's computing sits in the World Machines", "Today's computing stack straddles two world machines") > 0.4);
  assert.ok(overlap("Thermodynamic computing: a digital chip sets the energy bar", "Photonic computing: an outside lab tested a real card") < 0.4, "a shared frame isn't a shared title");
});

test("titles: settle holds back a duplicate and reports the rest; the note still goes out", async () => {
  const w = makeWorld();
  const read = (p) => readFileSync(join(w.lab, p), "utf8");
  try {
    w.publish("2026-11-20T00:00:00Z");
    writeFileSync(join(w.lab, "published/lab-2026-11-20-chips.md"), "---\nkind: notebook\n---\n\n**Photonic chips beat GPUs on one task**\n\nIts lead.\n");
    w.commit();
    w.node(w.lab, ["tools/prepare.mjs"], "2026-11-21T02:00:00Z");
    writeFileSync(join(w.lab, "outbox/lab-2026-11-21-chips-again.md"), "---\nkind: notebook\ntitle_drafts: a | b | c\n---\n\n**Photonic chips beat GPUs on one task**\n\nThe same title.\n");
    writeFileSync(join(w.lab, "outbox/lab-2026-11-21-label.md"), "---\nkind: notebook\n---\n\n**A note on memristors**\n\nMemristors hold state in their resistance.\n");
    writeFileSync(join(w.lab, "outbox/lab-2026-11-21-good.md"), "---\nkind: notebook\ntitle_drafts: Memristor arrays drift | Drift limits memristors | Memristors drift\n---\n\n**Memristor arrays lose a tenth of their accuracy in a day**\n\nWe measured it.\n");
    writeFileSync(join(w.lab, "state/claude-output.json"), JSON.stringify({ total_cost_usd: 0.1, num_turns: 3, is_error: false }));
    w.node(w.lab, ["tools/settle.mjs"], "2026-11-21T03:00:00Z");
    const morning = read("MORNING.md");
    assert.match(morning, /Not published: lab-2026-11-21-chips-again — its title is lab-2026-11-20-chips's, word for word/);
    assert.match(morning, /- lab-2026-11-21-label's title "A note on memristors" opens with a label, not the finding; came with 0 drafts \(`title_drafts:`\), not 3 or more \(AGENT\.md, "Titles"\)\./);
    assert.ok(!/lab-2026-11-21-good's title/.test(morning), "a good title isn't mentioned");
    assert.ok(existsSync(join(w.kino, "notes/lab-2026-11-21-label.html")), "a weak title still goes out");
    assert.ok(!readFileSync(join(w.kino, "notes/lab-2026-11-21-good.html"), "utf8").includes("Drift limits"), "the drafts stay in the lab");
  } finally {
    w.dispose();
  }
});
