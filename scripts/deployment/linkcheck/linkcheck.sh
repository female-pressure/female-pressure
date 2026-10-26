#!/bin/bash
# the nightly link check, called by cron from ~/<env>/deployment/linkcheck.
# errors are mailed with the end of the log
set -uo pipefail

here="$(cd "$(dirname "$0")" && pwd)"
envdir="$(cd "$here/../.." && pwd)"
log="$envdir/logs/linkcheck.log"
addr=error@femalepressure.net

{
  echo "== $(date '+%F_%T') start"
  . "$envdir/config/env" &&
    "$HOME/usr/bin/node" "$here/linkcheck.ts" run --from server
} >>"$log" 2>&1
status=$?
echo "== $(date '+%F_%T') end, exit $status" >>"$log"
if [ "$status" -ne 0 ]; then
  tail -n 60 "$log" | mail -r "$addr" -s "linkcheck.sh ended with error" -- "$addr"
fi
