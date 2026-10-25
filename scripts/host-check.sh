#!/usr/bin/env bash
#
# Asks one question per host: does this host answer "not found" for a page that
# does not exist? A host that answers 200 for an invented url is a soft 404, and
# every ok the link check ever gave it is worthless - rule H2 of the rules
# catalogue. The 2026-10-21 run found 55 of 435 hosts doing exactly that.
#
# Read-only: writes a tsv report and never touches the database.
#
# Usage: host-check.sh [--socks PORT] [--all] [--limit n] [--rundate YYYY-MM-DD]
#                      [--from LABEL] [--sleep SECONDS] [--out FILE]
#        --socks   send the requests through a SOCKS proxy, e.g. an ssh -D
#                  tunnel to the server, so the same script measures the other
#                  location:  ssh -p 222 -D 1080 -N femaly@<server> &
#        --all     every host of the run, not only the links with no link_sm
#        --from    label written into every row; default local, via-server with --socks
#
# PG* and .pgpass as for the other scripts here.

set -euo pipefail

socks=""; all=false; limit=0; rundate=""; from=""; pause=0.3; out=""
agent='curl/8.7.1'		# the agent brokenlinks.sh sends, so the answer transfers
token='fp-probe-9x7q2nosuch'

while [[ $# -gt 0 ]]
do	case "$1" in
		--socks)	socks="$2"; shift 2 ;;
		--all)		all=true; shift ;;
		--limit)	limit="$2"; shift 2 ;;
		--rundate)	rundate="$2"; shift 2 ;;
		--from)		from="$2"; shift 2 ;;
		--sleep)	pause="$2"; shift 2 ;;
		--out)		out="$2"; shift 2 ;;
		*)		echo "unknown option: $1"; exit 1 ;;
	esac
done

export PGUSER="${PGUSER:-fp_admin}" PGDATABASE="${PGDATABASE:-fp_db_p}"
export PGOPTIONS="-c search_path=fp_admin"
# a local run reaches the database through the ssh tunnel brokenlinks.sh uses
export PGHOST="${PGHOST:-localhost}" PGPORT="${PGPORT:-15432}"

if [[ -n "$socks" ]]
then	curlopt=(--socks5-hostname "localhost:$socks")
else	curlopt=()
fi
if [[ -z "$from" ]]
then	[[ -n "$socks" ]] && from=via-server || from=local
fi
[[ -z "$rundate" ]] && rundate=$(psql -Atc "select max(rundate) from brokenlinks where rundate <= current_date")
[[ -z "$out" ]] && out="host-check-$from-$(date '+%F').tsv"

# one representative link per host: the shortest, preferring one with a path, so a
# re-run asks about the same url. root-only links count too: a parked domain answers
# 200 for any path. the host is normalised exactly as brokenlinks.sh joins it
sql="select distinct on (host) host, link
       from (
         select regexp_replace(lower((regexp_match(link, '^https?://([^/?#]+)'))[1]),
                  '^[^@]*@|:(80|443)\$', '', 'g') as host, link,
                link ~ '^https?://[^/]+/[^/?#]' as has_path
           from brokenlinks
          where rundate = '$rundate'::date"
$all || sql="$sql and link_sm is null"
sql="$sql ) h order by host, has_path desc, length(link), link"
[[ "$limit" -gt 0 ]] && sql="$sql limit $limit"

# -L: a soft 404 that lands on a live page is judged on where it ends up, which
# is the whole point
status() {
	curl -s -o /dev/null -w '%{http_code}' -L -m 10 --connect-timeout 7 \
		-A "$agent" ${curlopt[@]+"${curlopt[@]}"} "$1" || true
}

printf 'host\tverdict\tstatus_live\tstatus_invented\tchecked_from\tchecked_on\tprobe_url\tinvented_url\n' > "$out"

while IFS=$'\t' read -r host link
do	# the invented twin: last path segment replaced, any extension kept, so the
	# server routes it the way it routes the real one. a root link has no segment
	# to replace, so the token is appended - replacing would take the hostname
	base=${link%%[?#]*}
	base=${base%/}
	if [[ "$base" =~ ^https?://[^/]+$ ]]
	then	twin="$base/$token"
	else	last=${base##*/}
		case "$last" in
			*.*)	twin="${base%/*}/$token.${last##*.}" ;;
			*)	twin="${base%/*}/$token" ;;
		esac
	fi

	live=$(status "$link")
	sleep "$pause"
	inv=$(status "$twin")
	sleep "$pause"

	# a refusal decides nothing (P2), and a control that is not 200 means the
	# pair says nothing at all about what this host does with a missing page
	case "$live:$inv" in
		200:404|200:410)				verdict=strict ;;
		200:200)					verdict=soft404 ;;
		200:401|200:403|200:406|200:429|200:999)	verdict=refuses ;;
		200:*)						verdict="other-$inv" ;;
		*)						verdict=control-failed ;;
	esac

	printf '%s\t%s\t%s\t%s\t%s\t%s\t%s\t%s\n' \
		"$host" "$verdict" "$live" "$inv" "$from" "$(date '+%F')" "$link" "$twin" >> "$out"
done < <(psql -At -F $'\t' -c "$sql")

echo "$out"
tail -n +2 "$out" | awk -F'\t' '{c[$2]++} END {for (v in c) printf "%-20s %d\n", v, c[v]}' | sort
