#!/usr/bin/env bash
# Which shift this run is, and whether it should work it. Run by the
# workflow's check job (README, "A night"); prints `shift=N` and `go=…` for
# $GITHUB_OUTPUT.
#
#   bash tools/check-shift.sh <last-settle.json> <today YYYY-MM-DD>
#
# From the environment: EVENT (schedule | workflow_dispatch), SCHEDULE (the
# cron line that fired), NIGHTLY ("true" from the outside scheduler), ASKED
# (the shift a dispatch asked for), NOW (the time of day, HH:MM UTC; the
# clock's by default).
#
# A run started by hand always goes ahead. A scheduled one, or the outside
# scheduler's, stands down if its shift has settled today, and the second
# shift also waits for the first: it starts from what the first found.
set -u
settle_file=$1
today=$2

case "${SCHEDULE:-}" in
  "7 5 * * *"|"29 6 * * *") shift_no=2 ;;
  "") shift_no=${ASKED:-1} ;;
  *) shift_no=1 ;;
esac
[ "$shift_no" = 2 ] || shift_no=1

settled=""
if [ -f "$settle_file" ]; then
  settled=$(jq -r --arg today "$today" 'if .date == $today then ((.shifts // [1]) | map(tostring) | join(" ")) else "" end' "$settle_file" 2>/dev/null || true)
fi
has() { case " $settled " in *" $1 "*) return 0 ;; *) return 1 ;; esac; }

# The on-time scheduler's run is the day's next shift: one that finds the
# first already settled works the second, whatever shift it asked for. Its
# 05:07 run once arrived asking for none, and stood down as a settled first.
if [ "${NIGHTLY:-}" = true ] && [ "$shift_no" = 1 ] && has 1; then shift_no=2; fi

# GitHub can deliver a scheduled run most of a day late. One that arrives
# before its own time of day is yesterday's, and stands down: past midnight
# it would otherwise work today's shift hours early (a 02:23 backup came at
# 00:46 and worked the first shift; a 06:29 one came at 03:09 and worked the
# second), ahead of the on-time scheduler.
late=false
if [ "${EVENT:-}" = schedule ] && [ -n "${SCHEDULE:-}" ]; then
  now=${NOW:-$(date -u +%H:%M)}
  set -- $SCHEDULE
  due=$((10#$2 * 60 + 10#$1))
  at=$((10#${now%%:*} * 60 + 10#${now#*:}))
  [ "$at" -lt "$due" ] && late=true
fi

go=true
if [ "$late" = true ]; then
  echo "scheduled for $SCHEDULE but arrived at $now: yesterday's run; standing down" >&2
  go=false
elif [ "${EVENT:-}" = schedule ] || [ "${NIGHTLY:-}" = true ]; then
  if has "$shift_no"; then
    echo "shift $shift_no already settled today; standing down" >&2
    go=false
  elif [ "$shift_no" = 2 ] && ! has 1; then
    echo "shift 1 hasn't settled today, and shift 2 starts from it; standing down" >&2
    go=false
  fi
fi
echo "shift=$shift_no"
echo "go=$go"
