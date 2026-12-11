// The list itself (AGENT.md; roadmap r86): the monthly review of the
// paradigm list. No model, no network.

import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { paradigmListChange, rotation } from "../tools/lib.mjs";
import { CHECKS } from "../tools/promises.mjs";
import { makeWorld } from "./helpers.mjs";

const base = { paradigms: [
  { id: "photonic", name: "Photonic", group: "Physics", last_checked: "2026-12-01" },
  { id: "quantum", name: "Quantum", group: "Physics", last_checked: "2026-12-02" },
] };

test("the list: added and retired with reasons, never deleted; a retired paradigm leaves the rotation", () => {
  const add = { paradigms: [...base.paradigms, { id: "photonic-reservoir", name: "Photonic reservoirs", group: "Physics", added: "2026-12-12", why: "A hybrid with its own results.", last_checked: null }] };
  assert.deepEqual(paradigmListChange(base, add), { problems: [], changes: ["added Photonic reservoirs (Physics): A hybrid with its own results."] });
  const retire = { paradigms: [base.paradigms[0], { ...base.paradigms[1], retired: "2026-12-12", why: "Absorbed by another." }] };
  assert.deepEqual(paradigmListChange(base, retire).changes, ["retired Quantum: Absorbed by another."]);
  assert.deepEqual(paradigmListChange(retire, base).changes, ["brought back Quantum"]);
  const bad = (list) => paradigmListChange(base, { paradigms: list }).problems.join("; ");
  assert.match(bad([base.paradigms[0]]), /quantum was taken off the list; retire it instead/);
  assert.match(bad([...base.paradigms, { id: "new", name: "New", group: "G" }]), /new is new without `added`/);
  assert.match(bad([...base.paradigms, { ...base.paradigms[0] }]), /photonic is listed twice/);
  assert.match(bad([...base.paradigms, { id: "Bad Id", name: "x", group: "y" }]), /isn't a plain id/);
  assert.match(bad([base.paradigms[0], { ...base.paradigms[1], retired: "soon" }]), /retired without a date/);
  assert.match(paradigmListChange(base, {}).problems[0], /isn't a list/);
  assert.deepEqual(rotation(retire.paradigms, 1).map((p) => p.id), ["photonic"], "the retired one comes round no more");
});

test("the list: settle puts back a broken list and reports a good change; the briefing asks for the month's review; the promise holds it", async () => {
  const w = makeWorld();
  const read = (p) => readFileSync(join(w.lab, p), "utf8");
  try {
    w.publish("2026-12-11T00:00:00Z");
    writeFileSync(join(w.lab, "state/paradigms.json"), JSON.stringify(base));
    w.commit();
    w.node(w.lab, ["tools/prepare.mjs"], "2026-12-12T02:23:00Z");
    assert.match(read("state/tonight.md"), /## The list itself: this month's review\n\n[^\n]*It's due for 2026-12\. The list has 2 paradigms in 1 groups\./);
    writeFileSync(join(w.lab, "state/paradigms.json"), JSON.stringify({ paradigms: [base.paradigms[0]] }));
    writeFileSync(join(w.lab, "state/claude-output.json"), JSON.stringify({ total_cost_usd: 0.1, num_turns: 3, is_error: false }));
    w.node(w.lab, ["tools/settle.mjs"], "2026-12-12T03:00:00Z");
    assert.match(read("MORNING.md"), /The paradigm list was put back as it was: quantum was taken off the list/);
    assert.equal(JSON.parse(read("state/paradigms.json")).paradigms.length, 2);
    w.commit();
    w.node(w.lab, ["tools/prepare.mjs"], "2026-12-13T02:23:00Z");
    writeFileSync(join(w.lab, "state/paradigms.json"), JSON.stringify({ paradigms: [base.paradigms[0], { ...base.paradigms[1], retired: "2026-12-13", why: "Absorbed by another." }] }));
    mkdirSync(join(w.lab, "audits"), { recursive: true });
    writeFileSync(join(w.lab, "audits/paradigm-list.md"), "# Reviews\n\n## 2026-12\n\nConsidered all; retired one.\n");
    w.node(w.lab, ["tools/settle.mjs"], "2026-12-13T03:00:00Z");
    assert.match(read("MORNING.md"), /The paradigm list changed: retired Quantum: Absorbed by another\./);
    const tracker = JSON.parse(readFileSync(join(w.kino, "notes/_tracker.json"), "utf8"));
    assert.deepEqual(tracker.groups.flatMap((g) => g.paradigms.map((p) => p.id)), ["photonic"], "a retired paradigm is off the tracker");
    w.commit();
    w.node(w.lab, ["tools/prepare.mjs"], "2026-12-14T02:23:00Z");
    assert.ok(!read("state/tonight.md").includes("this month's review"), "done for the month");
    assert.deepEqual(CHECKS["paradigm-review"]({ lab: w.lab, date: "2026-12-14", lastShift: true }), { outcome: "kept", detail: "done for 2026-12" });
    const missed = CHECKS["paradigm-review"]({ lab: w.lab, date: "2027-01-05", lastShift: true });
    assert.equal(missed.outcome, "missed");
    assert.match(missed.owed, /"## 2027-01" section in audits\/paradigm-list\.md/);
    assert.equal(CHECKS["paradigm-review"]({ lab: w.lab, date: "2026-12-11", lastShift: true }), null, "before it began");
  } finally {
    w.dispose();
  }
});
