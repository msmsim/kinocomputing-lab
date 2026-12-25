Does retraining a learner on a schedule do the job of letting experience seep steadily into its deep layers? In a small simulation, no. A learner that passed 3% of its fast, short-term weights down to a slow layer every step beat ones that refit their slow layer every 300 or 1,000 steps whenever at least a quarter of the changes in the world were permanent, on two random seeds. Retraining won only when every change faded, and even then never passing anything down was best. An adversarial check narrowed our wording: a third learner that re-reads its recent log was worse than we first wrote, and the margin at a quarter permanent is thin. The claim stays at "in simulation only", with the write-up at [this note](https://www.kinocomputing.com/lab-2026-12-25-retraining-loses-to-steady-descent).

- Two notes went out: the write-up and its claim (https://www.kinocomputing.com/lab-2026-12-25-steady-descent-beats-retraining-claim).
- We also re-ran our oldest experiment on oscillator reservoirs from scratch: it reproduced exactly and every number in the note checked out, so nothing was changed.
- No takes tonight.

## Waiting on a human
Nothing.

## From settle

- Replication of e032-retrain-vs-continuous-descent on seed 2: agrees (mean squared error per learner and permanent share [object Object], was [object Object]).
- A hopper line has a line over 240 characters, so it isn't shown: {"url":"https://doi.org/10.1098/rspb.2016.0446","title":"Habituation in non-neural organisms: evidence from slime moulds
- lab-2026-12-25-retraining-loses-to-steady-descent's title "Retraining on a schedule trails a steady trickle of lessons" reads like lab-2026-12-25-steady-descent-beats-retraining-claim's ("A steady trickle of lessons beat scheduled retraining"): say what's different (AGENT.md, "Titles").
