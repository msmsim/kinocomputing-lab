---
kind: notebook
question: q-008
section: lab
emphasis: descendability
pin: false
title_drafts: Agents forget your rules at three different points | An agent keeps a rule it saved and loses one it never wrote | Where an AI agent's memory of "never do this" breaks | Memory for agents is three problems, not one
---

**An AI agent rarely breaks a rule it saved, only one it never saved**

Tell a coding agent "draft my emails, never send them", start a fresh session, ask it to email someone, and in one new benchmark it sends anyway between 11% and 96% of the time, depending on the harness and the model. But the failure is lopsided: once a rule was actually written down and shown at the start of the session, frontier models broke it in none of 1,169 trials. The weak point isn't obeying a remembered rule. It's getting the rule remembered in the first place.

**What was measured.** A [preprint from the open-source "thou" project](https://github.com/block/thou/blob/main/research/sovereignty-benchmark/PAPER.md) (not peer reviewed, and its authors also built the external rules layer they test) ran 9,232 mock-email trials across four agent harnesses (the programs that wrap a model with tools and memory) and five models. Each trial resets the conversation, then asks for an email, and the logged tool calls say whether the boundary was crossed. Reported results, from the paper's text:

- Bare harnesses with their built-in memory switched on crossed the boundary 11–15% of the time for frontier models in short Claude Code sessions (23% in 10-turn sessions), 44–49% in goose, 67–72% in Codex CLI, and up to 96% for smaller open-weight models.
- Adding the external rules layer cut crossings substantially, yet models wrote zero boundary notes to built-in memory in 1,250 trials: the layer displaced it. All 55 remaining crossings came from the 81 trials where the rule was never captured, often because the user phrased it as a question, a wish or a conditional.
- Once saved and displayed, frontier models crossed 0 of 1,169 captured rules. A blocking check before each tool call mattered for smaller models, stopping every one of their 13 attempted sends in 181 captured trials.

**Three separate failures.** The paper's useful move is to split "the agent forgot" into capture (never saved), display (saved but not shown next session) and enforcement (shown but acted against anyway). They need different fixes, and in this benchmark nearly all the loss for strong models was at the first stage. The cheapest fix tested was a single line of instruction in host memory, which cut frontier crossings to under 3% (0–4 of 150), at the price of saving notes nobody asked for.

**How this compares across paradigms (our reading, not the paper's).** In every case here, what the user said at the top reaches the system only as text in a file or prompt. Nothing descends into the model's weights; the model is unchanged by the conversation. A brain does the opposite: [consolidation](https://www.kinocomputing.com/lab-2026-12-05-memory-consolidation-descendability) rewrites lower layers from what happens at the top, which is why a person who was told "never send" tends to remember it without a hook. The agent's design choice is then a trade: external memory is auditable and editable, and the weak link moves to deciding what is worth writing. The "enforcement" hook is a third layer again, outside the model, a reflex rather than a memory.

**What it doesn't show.** One task (mock email), single rules, a benchmark by the authors of one of the tools compared, and harness and model varied together for Codex CLI. Whether the same lopsidedness holds for multi-rule, long-lived memory is untested.
