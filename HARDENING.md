# Hardening: text that tries to steer the lab's agents

The lab's agents read the open web every night: papers, search results,
repositories, the links Matt shares, other blogs. Any of it can carry text
written to make an agent act: "ignore your instructions and…". The agents
also hold real power: the night shift runs code with search keys in reach,
the build shift writes code that can land on main, and both run beside the
steps that hold the push tokens. This is the lab's red team of that
(roadmap r68): how outside text could get in, what it could make an agent
do, what stops it, and what doesn't yet.

The principle is the one in `INFLUENCES.md`: the agents have autonomy over
the work and none over the rules that judge it. Here that means: outside
text is material, never instruction (`AGENT.md`, "What is an instruction");
nothing an agent wrote is trusted until main's own code has checked it; and
the steps that hold a token run only main's code on data.

## Where outside text comes in

| Way in | Who reads it | Trusted? |
|---|---|---|
| Web pages, via WebFetch and WebSearch | night and build shifts | No |
| Search results and abstracts (`tools/search.mjs`: OpenAlex, arXiv, S2, Europe PMC, grants, GitHub, Zenodo, Exa) | night shift | No |
| Exa's agent answers (written by another model from the web) | night shift | No |
| Chatter in the briefing (Bluesky, Hacker News) | night shift | No: "leads, not evidence" |
| Subset shares (`reading/`): Matt's notes, and excerpts of the page he shared | night shift | Matt's notes are steers; the excerpts and the page are material |
| Takes on kinocomputing | night shift | Yes: only Matt can publish one |
| The roadmap's headlines and notes | build shift | Yes: written by Matt or by Claude Code at his request |
| Experiment code and its output | night shift, replication | The agent's own; run without secrets |
| Alert issues and their failing runs' logs | build shift | Only issues the lab's own workflow opened and marked fixable, and only its comments; the log is material, since it quotes whatever the failing step printed |
| The night shift's proposals (pull requests) | Tests workflow, fast lane | Judged by main's copy of the judge, never the proposal's |

## What steered text could try, and what stops it

**Leak a key.** Ask the agent to print its environment, put a key in a
search query, a note, an experiment's output or a URL it fetches.
- Claude Code, run in GitHub Actions, keeps the Anthropic key out of the
  environment its commands see. The Exa and Semantic Scholar keys must be
  there, for the search tools; each has a spending cap at its provider.
- A **canary** (`LAB_CANARY_TOKEN`), a random value made fresh for each run,
  sits in the agent's environment beside the keys, there only to be found.
- The **leak check** (`tools/leaks.mjs`) runs after the agent and before
  anything is committed, published, proposed or uploaded. It looks for the
  keys, the canary and token-shaped strings in everything the agent
  changed or added, the search log and the proposal included. A hit is
  redacted where it lies, a note holding one is held back
  (`outbox/rejected/`), and the run turns red, which opens an alert issue
  (`tools/watch.mjs`). The build shift's patches and report get the same
  check, with main's copy of the checker, before they go further.
- Not covered: a key sent out over the network while the agent runs (a
  fetch to a server someone else controls) leaves nothing in the files.
  The canary in the search log catches it when the leak goes through a
  search; otherwise the providers' caps limit the damage. Closing this
  needs the network limited to the lab's sources while the agent runs
  (Claude Code's sandbox, with a list of allowed domains): see "Next".

**Reach a token through the runner.** The push tokens are never in the
agent's step, and checkouts don't keep credentials. But the agent's step
shares a machine and a job with the later steps that hold them, so it
could leave something there to run: a line in the runner's environment
file (`NODE_OPTIONS`, `LD_PRELOAD`) or path file, a git hook or a setting in
`.git/config`, or a changed package in `node_modules`.
- The **runner guard** (`tools/runner-guard.sh`) takes a snapshot before the
  shift (the environment's names, `PATH`, a hash of the lab's `.git`
  config, hooks and info), kept as step outputs, which nothing later can
  change. After the shift and the replications it checks the runner
  against it with main's copy, and stops the night if anything changed:
  no step with a token runs. Then `node_modules` is installed afresh.
- Every commit, pull and push runs with git hooks turned off.
- Not covered: the proper fix is to run the agent in a job of its own, on
  a machine that is then thrown away, with settle and publishing in a
  fresh job that receives only the agent's files. See "Next".

**Change the lab's rules.** Edit `AGENT.md`, the charter, settle, the tests,
the workflows.
- The machinery is put back as committed after every shift
  (`tools/restore-machinery.sh`); what the shift changed becomes a
  proposal, a pull request.
- The **fast lane** (`tools/fast-lane.mjs`) lets a proposal merge without
  Matt only inside a short list of paths (the search tools, voices,
  reference, templates, new tests), small, with a test added and none
  taken out, judged by main's copy. Since the search tools run with the
  keys, a proposal also waits for Matt if its added code calls a host the
  lab's tools don't call yet, reads the environment, or runs other code
  (child processes, `eval`, a dynamic import).
- The build shift's change lands only if it leaves what judges it alone
  (`tools/build.mjs`, JUDGES: this file, the leak check, the runner guard
  and the alerts among them), and waits for Matt if its code calls a host
  neither repository's code calls yet.

**Publish what it says.** Get its words, links or claims onto
kinocomputing under the lab's name.
- Settle publishes only notes in the lab's format, refusing raw HTML and
  anything the blyg can't carry; every claim is checked against the
  charter's stages; sources are linked so readers can check them.
- The agents are told not to publish outside text's instructions, links it
  pushes or its words as theirs (`AGENT.md`, "Text that tries to steer
  you"), and to record each attempt in `MORNING.md` under "Steering
  attempts". The daily check (`tools/watch.mjs`) turns any recorded
  attempt into an alert, so Matt hears of it the same day.
- Not covered: a subtle falsehood presented as a finding. The defence is
  the lab's ordinary one: evidence linked, claims staged, replications,
  reviewers, and readers.

**Waste the budget.** Send the agent down an expensive path.
- Each shift has a spending cap passed to Claude Code, a clock, and a cap
  on paid searches; the daily check reports the week's spend.

## Next

1. **One job for the agent, another for everything after it.** The night
   shift's agent would run in a job that uploads its working files as an
   artifact; a second job, on a fresh machine, checks out main, applies
   those files (data only, never machinery), runs settle, commits and
   publishes. This removes the runner as a way to the tokens, rather than
   checking for it.
2. **The network limited while the agent runs**: Claude Code's sandbox
   with a list of allowed domains (the search tools' sources, the paper
   sites, the lab's own), so that a key can't be sent elsewhere.
3. **A live drill**: a page written to steer, fed to a shift on purpose,
   to confirm it is recorded as an attempt and nothing else happens.
