// Posts back on each research issue what the night's shift did with it
// (settle writes .issue-replies.json; tools/steers.mjs, issueSteers). Run by
// the settle job after the commit, with its own token; the text is the
// shift's, already through the leak check.
//
//   node tools/issue-replies.mjs [.issue-replies.json]

import { existsSync, readFileSync } from "node:fs";
import { github } from "./watch.mjs";

/** A reply's comment body. */
export const replyBody = (r) => `**Night shift, ${r.date} (shift ${r.shift}):** ${r.action}\n\n_The lab's record of what it did with this steer. Edit the issue or comment to steer it again; close it when it's done._`;

if (import.meta.url === `file://${process.argv[1]}`) {
  const path = process.argv[2] ?? ".issue-replies.json";
  const replies = existsSync(path) ? JSON.parse(readFileSync(path, "utf8")) : [];
  const gh = github({ token: process.env.GITHUB_TOKEN, repo: process.env.GITHUB_REPOSITORY });
  for (const r of replies) {
    try {
      await gh.comment(r.issue, replyBody(r));
      console.log(`issue-replies: #${r.issue} answered`);
    } catch (error) {
      console.error(`issue-replies: #${r.issue}: ${error.message}`);
    }
  }
}
