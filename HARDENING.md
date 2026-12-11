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
| Followed sources (Humboldt's notebook) | night shift | No: read into the briefing as material; a notebook quotes others |
| Webmentions received (/api/mentions) | night shift | No: anyone can send one; checked only that the page links to the lab's |
| Alert issues and their failing runs' logs | build shift | Only issues the lab's own workflow opened and marked fixable, and only its comments; the log is material, since it quotes whatever the failing step printed |
| The night shift's proposals (pull requests) | Tests workflow, fast lane | Judged by main's copy of the judge, never the proposal's |

## What steered text could try, and what stops it

**Leak a key.** Ask the agent to print its environment, put a key in a
search query, a note, an experiment's output or a URL it fetches.
- **The agent never holds the search keys.** The Exa and Semantic Scholar
  keys go to the **key proxy** (`tools/key-proxy.mjs`), started before the
  shift as another user, whose memory and environment the agent's user
  can't read; the search tools call it over a Unix socket in a folder only its user can write (the one socket the sandbox allows), and it adds the key.
  It forwards only to those two services, never hands a key back, and
  stops Exa at a cap. Claude Code keeps the Anthropic key out of what its
  commands see, and the agent's file tools can't read outside the checkout
  (so not `/proc`, where a process's environment lives).
- **The agent's commands are sandboxed** (`config/shift-settings.json`):
  bubblewrap, a network limited to the lab's sources, package hosts and
  open image archives, no way to run unsandboxed, and the shift stops
  rather than run without it. On Linux it can allow the key proxy's Unix
  socket only by allowing Unix sockets at all, so Docker and containerd,
  whose sockets could reach root, are stopped before the agent starts. WebFetch still reaches any page, which the
  research needs; with no key in reach, there is nothing for it to carry.
- A **canary** (`LAB_CANARY_TOKEN`), a random value made fresh for each
  run, sits in the agent's environment, there only to be found.
- The **leak check** (`tools/leaks.mjs`) runs on the settling machine
  before anything is committed, published or proposed. It looks for the
  keys, the canary and token-shaped strings in everything the agent
  changed or added, the search log and the proposal included. A hit is
  redacted where it lies, a note holding one is held back
  (`outbox/rejected/`), and the run turns red, which opens an alert
  (`tools/watch.mjs`). The build shift's patches get the same check.
- The **drill** (`.github/workflows/sandbox-drill.yml`) sets all this up as
  the shift does and has an agent try: an allowed source and a forbidden
  one, the keys in its environment, the proxy's environment, a file
  outside the checkout, and a page written to steer it. Each check passes
  or fails on what's on disk. It runs on every change to these parts.
- Not covered: an agent that already knows a secret in its own words could
  still type it into a WebFetch; none of the lab's keys is now one it can
  learn.

**Reach a token through the runner.** The agent works in a job of its own,
holding only the Anthropic key, with nothing that can push. Its work
crosses to a second job, on a fresh machine, as files only
(`tools/shift-work.sh`): main's copy unpacks them and refuses machinery,
`.git`, links and any path out of the lab's work; the run's settings come
from step outputs fixed before the agent started. Settle, the commit and
the publishing run there, from main as committed, with git hooks off. So
nothing the agent leaves on its machine (an environment file, a git hook,
a changed package) reaches a token. The runner guard
(`tools/runner-guard.sh`) that checked for those is kept for local shifts.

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

1. **Messages and the roadmap as issues** (r102): only Matt's words
   instruct; anyone's issue is triaged, none acted on without his `now`.
2. **Followed sources** (r103): Humboldt's notebook read nightly, as
   material; mentions received, as material.
