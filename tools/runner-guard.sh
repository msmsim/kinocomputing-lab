#!/usr/bin/env bash
# The runner guard (HARDENING.md; roadmap r68). The agent works in the same
# job as the steps that later hold the push tokens, so what it leaves behind
# on the runner could run in them: a line in the runner's environment file
# ($GITHUB_ENV: NODE_OPTIONS, say) or path file ($GITHUB_PATH), or a git hook
# or setting in the lab's .git. Before the shift this takes a snapshot, as
# step outputs (which nothing later can change); after the shift and the
# replications, it checks the runner against it, and stops the night if
# anything changed: nothing then runs with a token.
#
#   bash tools/runner-guard.sh snapshot >> "$GITHUB_OUTPUT"
#   BEFORE_NAMES=… BEFORE_PATH=… BEFORE_GIT=… bash tools/runner-guard.sh check
set -euo pipefail

# Names the lab's own steps add to the environment after the snapshot, and
# this check's own inputs.
ALLOWED="SHIFT_EXIT LEAKED SETTLE_EXIT BEFORE_NAMES BEFORE_PATH BEFORE_GIT"

names() { env -0 | tr '\0' '\n' | grep -o '^[A-Za-z_][A-Za-z0-9_]*=' | tr -d '=' | sort -u | tr '\n' ' '; }
gitstate() {
  { cat .git/config; find .git/hooks .git/info -type f 2>/dev/null | LC_ALL=C sort | while read -r f; do echo "$f"; cat "$f"; done; } | sha256sum | cut -c1-64
}

case "${1:-}" in
  snapshot)
    echo "names=$(names)"
    echo "path=$PATH"
    echo "git=$(gitstate)"
    ;;
  check)
    problems=()
    for n in $(names); do
      case " $BEFORE_NAMES $ALLOWED " in *" $n "*) ;; *) problems+=("a new environment variable, $n") ;; esac
    done
    [ "$PATH" = "$BEFORE_PATH" ] || problems+=("PATH changed")
    [ "$(gitstate)" = "$BEFORE_GIT" ] || problems+=("the lab's .git (config, hooks or info) changed")
    if [ ${#problems[@]} -gt 0 ]; then
      printf 'runner guard: %s\n' "${problems[@]}"
      echo "runner guard: the night stops here; nothing runs with a token (HARDENING.md)"
      exit 1
    fi
    echo "runner guard: the runner is as it was before the shift"
    ;;
  *) echo "usage: runner-guard.sh snapshot|check" >&2; exit 2 ;;
esac
