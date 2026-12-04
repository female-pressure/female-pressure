#!/bin/bash
# the nightly link check, called by cron from ~/<env>/deployment/scripts/linkcheck.
# errors are mailed with the end of the log, a finished run with its summary
set -uo pipefail

here="$(cd "$(dirname "$0")" && pwd)"
envdir="$(cd "$here/../../.." && pwd)"
log="$envdir/logs/linkcheck.log"
addr=error@femalepressure.net
report=links@femalepressure.net

start=$({ wc -l <"$log"; } 2>/dev/null || echo 0)
{
  echo "== $(date '+%F_%T') start"
  . "$envdir/config/env" &&
    . "$envdir/config/secrets" &&
    "$HOME/usr/bin/node" "$here/linkcheck.ts" run --from server &&
    # the rules page, where the server's env names a file for it
    { [ -z "${RULES_PAGE:-}" ] ||
      "$HOME/usr/bin/node" "$here/rules-page.ts" --out "$RULES_PAGE"; }
} >>"$log" 2>&1
status=$?
echo "== $(date '+%F_%T') end, exit $status" >>"$log"
if [ "$status" -ne 0 ]; then
  tail -n 60 "$log" | mail -r "$addr" -s "linkcheck.sh ended with error" -- "$addr"
else
  tail -n +"$((start + 1))" "$log" | grep -E '^(run from|skipped)' |
    mail -r "$report" -s "link check done" -- "$report"
fi
