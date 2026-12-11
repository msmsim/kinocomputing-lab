#!/usr/bin/env bash
# The agent's work, carried from its machine to a fresh one (HARDENING.md;
# roadmap r99). The night shift's agent runs in a job of its own; settle,
# commit and publish run in another, on a machine the agent never touched,
# from main as committed. Only the agent's files cross, never its machinery.
#
#   bash tools/shift-work.sh pack <out.tgz>     on the agent's machine, after the
#                                                machinery is restored: what the
#                                                shift changed, added or deleted
#   bash tools/shift-work.sh unpack <in.tgz>    on the fresh machine, main's copy
#                                                of this script: refuses machinery,
#                                                .git, links, absolute paths and
#                                                anything climbing out
set -euo pipefail

# The machinery, as tools/restore-machinery.sh lists it: never carried.
machinery() {
  local line
  line=$(grep -m1 '^MACHINERY=(' tools/restore-machinery.sh)
  line=${line#MACHINERY=(}
  echo "${line%)}"
}

carried() { # is this path one the agent's work may carry?
  local path=$1 m
  case "$path" in
    /*|..|../*|*/..|*/../*|.git|.git/*|*/.git/*|node_modules/*|kinocomputing/*|held/*) return 1 ;;
  esac
  for m in $(machinery); do
    [ "$path" = "$m" ] && return 1
    case "$path" in "$m"/*) return 1 ;; esac
  done
  return 0
}

case "${1:-}" in
  pack)
    out=$2
    list=$(mktemp)
    mkdir -p .shift
    : > .shift/deleted.txt
    # Plain ifs throughout: under set -e, a test that's false at the end of a
    # loop or a list would end the script.
    while IFS= read -r -d '' f; do
      if carried "$f"; then printf '%s\n' "$f" >> .shift/deleted.txt; fi
    done < <(git ls-files -d -z)
    while IFS= read -r -d '' f; do
      if [ -e "$f" ] && [ ! -L "$f" ] && carried "$f"; then printf '%s\0' "$f" >> "$list"; fi
    done < <(git ls-files -m -o --exclude-standard -z)
    # Not committed, but settle reads them: the shift's cost, and what the
    # restore kept as a proposal.
    for f in state/claude-output.json .shift/deleted.txt; do
      if [ -f "$f" ]; then printf '%s\0' "$f" >> "$list"; fi
    done
    if [ -d .proposal ]; then find .proposal -type f -print0 >> "$list"; fi
    tar --null -T "$list" -czf "$out"
    echo "shift-work: packed $(tr -cd '\0' < "$list" | wc -c | tr -d ' ') file(s), $(wc -l < .shift/deleted.txt | tr -d ' ') deletion(s)"
    ;;
  unpack)
    in=$2
    bad=0
    # Each member a plain file or folder, on a path the agent may write. The
    # long listing gives the type; the short one the exact path, in the same order.
    types=$(mktemp); paths=$(mktemp)
    tar -tvzf "$in" | cut -c1 > "$types"
    tar -tzf "$in" > "$paths"
    [ "$(wc -l < "$types")" = "$(wc -l < "$paths")" ] || { echo "shift-work: refused: a path with a line break in it"; exit 3; }
    while IFS= read -r type <&3 && IFS= read -r path <&4; do
      case "$type" in -|d) ;; *) echo "shift-work: refused $path: not a plain file"; bad=1; continue ;; esac
      case "$path" in .proposal/*|.shift/*|state/claude-output.json) continue ;; esac
      carried "${path%/}" || { echo "shift-work: refused $path: machinery or outside the lab's work"; bad=1; }
    done 3< "$types" 4< "$paths"
    [ "$bad" = 0 ] || { echo "shift-work: nothing unpacked (HARDENING.md)"; exit 3; }
    tar -xzf "$in" --no-same-owner
    if [ -f .shift/deleted.txt ]; then
      while IFS= read -r f; do
        [ -n "$f" ] || continue
        if carried "$f" && [ -f "$f" ] && [ ! -L "$f" ]; then rm -f -- "$f"; fi
      done < .shift/deleted.txt
    fi
    echo "shift-work: unpacked"
    ;;
  *) echo "usage: shift-work.sh pack <out.tgz> | unpack <in.tgz>" >&2; exit 2 ;;
esac
