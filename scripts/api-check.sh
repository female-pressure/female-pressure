#!/usr/bin/env bash
#
# Decides links on the platforms that answer an api or a second url of their
# own, where the header rules in brokenlinks.awk cannot: the answer tells a page
# that exists from one that does not, whatever the page itself serves.
#
# Four answer rules: the status code decides, a marker in the answer does where
# the api answers 200 either way, only a 200 does where the api cannot see every
# kind of page a platform serves (facebook), or the size does where a platform
# serves one fixed shell for every page it will not render (instagram).
#
# Read-only: it writes a tsv report and never touches the database. The five
# oembed endpoints were verified from Susanne's mac and from the server
# 2026-09-12, everything else 2026-10-07/08, each with a live url and an
# invented one. discogs /label/ and /release/ ride on the shape of /artist/
# unprobed, so this run is their probe.
#
# Usage: scripts/api-check.sh [--media a,b] [--all] [--limit n] [--like pattern]
#                             [--rundate YYYY-MM-DD] [--out file]
#        --media  only these media [default: all sixteen with an endpoint]
#        --like   only links matching this sql like pattern
#        --all    every link of the run, not only the ones it left undecided;
#                 ok = true with verdict broken is then a link that was called ok
#                 and the platform says is gone - decided_by tells whether the
#                 header rule or an admin called it that
#        verdict unsupported: a link shape the api does not describe, such as a
#                 youtube channel, a vimeo profile or a github repository
#        PG* and .pgpass as for every other script here.

set -euo pipefail

limit=0
rundate=""
out=""
media_arg=""
like_arg=""
undecided_only=true
# the run's own pass: read a copyfile, write the decided links in the eight awk
# fields and the rest back as a copyfile - rule C1, the api decides before the website
# send the requests out through a socks proxy, e.g. ssh -D to the server, so a rule
# that only answers from one location can be measured from the other
socks=""
copyfile=""
decided=""
remaining=""
agent="female-pressure-linkcheck/1.0 (+https://femalepressure.net)"
pause=0.3

while [[ $# -gt 0 ]]; do
	case "$1" in
		--limit)   limit="$2"; shift 2 ;;
		--media)   media_arg="$2"; shift 2 ;;
		--like)    like_arg="$2"; shift 2 ;;
		--all)     undecided_only=false; shift ;;
		--rundate) rundate="$2"; shift 2 ;;
		--out)     out="$2"; shift 2 ;;
		--socks)     socks="$2"; shift 2 ;;
		--copyfile)  copyfile="$2"; shift 2 ;;
		--decided)   decided="$2"; shift 2 ;;
		--remaining) remaining="$2"; shift 2 ;;
		-h|--help) sed -n '3,28p' "$0"; exit 0 ;;
		*) echo "unknown option: $1" >&2; exit 2 ;;
	esac
done

command -v psql >/dev/null || { echo "psql not found" >&2; exit 1; }
# curl on a mac or the server, node in the devcontainer, which has no curl
if command -v curl >/dev/null; then fetcher=curl
elif command -v node >/dev/null; then fetcher=node
else echo "neither curl nor node found" >&2; exit 1
fi

# the run to read, and the name the report is written under
[[ -n "$rundate" ]] || rundate=$(psql -qtAX -c \
	"select max(rundate) from brokenlinks where rundate <= current_date")
[[ -n "$rundate" ]] || { echo "no run found in brokenlinks" >&2; exit 1; }
# the desktop when there is one, which there is not inside the devcontainer —
# there it lands in the working directory, i.e. the repo root
if [[ -z "$out" ]]; then
	if [[ -d "$HOME/Desktop" ]]; then out="$HOME/Desktop/api-check.$rundate.tsv"
	else out="api-check.$rundate.tsv"
	fi
fi

# percent escapes back to characters, so a name taken out of a url is not
# encoded a second time when it goes into a request
unescape() {
	printf '%b' "${1//%/\\x}"
}

# a soundcloud embed player names the real track in its url= parameter; the
# endpoint answers 400 for the wrapper and a real verdict for what it wraps
unwrap_link() {
	local inner
	case "$1" in
		*w.soundcloud.com/player/*url=*)
			inner=${1#*url=}; inner=${inner%%&*}
			unescape "$inner" ;;
		*) printf '%s' "$1" ;;
	esac
}

# how to ask about one link: fills req_method, req_url, req_body and req_params,
# and returns 1 for a medium with no endpoint. the oembed media pass the link
# itself as the url parameter, the others take an id or a name out of the link.
# bandcamp is not here: it has no working endpoint and its header rule decides
# cleanly.
req_method=GET
req_url=""
req_body=""
req_params=()

request_for() {
	local medium="$1" link="$2" id lang title slug name rest host path
	req_method=GET
	req_url=""
	req_body=""
	req_params=()
	link=${link%%\?*}
	case "$medium" in
		soundcloud) req_url="https://soundcloud.com/oembed";     req_params=("url=$2" "format=json") ;;
		youtube)    req_url="https://www.youtube.com/oembed";     req_params=("url=$2" "format=json") ;;
		mixcloud)   req_url="https://app.mixcloud.com/oembed/";   req_params=("url=$2" "format=json") ;;
		vimeo)      req_url="https://vimeo.com/api/oembed.json";  req_params=("url=$2") ;;
		spotify)    req_url="https://open.spotify.com/oembed";    req_params=("url=$2") ;;
		# the catalogue called tiktok undecidable since 2024; its oembed endpoint
		# answers 200 for a live handle and 400 for an invented one [2026-10-07]
		tiktok)     req_url="https://www.tiktok.com/oembed";      req_params=("url=$2") ;;
		# one endpoint per kind, and the id leads the last path part:
		# discogs.com/artist/621-Ada -> api.discogs.com/artists/621
		discogs)
			id=${link%/}; id=${id##*/}; id=${id%%-*}
			case "$link" in
				*/artist/*)  req_url="https://api.discogs.com/artists/$id" ;;
				*/label/*)   req_url="https://api.discogs.com/labels/$id" ;;
				*/release/*) req_url="https://api.discogs.com/releases/$id" ;;
			esac ;;
		# the title and the language are both in the link, and the api lives on
		# the same host: en.wikipedia.org/wiki/Pussy_Riot -> en.wikipedia.org/w/api.php
		wikipedia)
			lang=${link#*//}; lang=${lang%%.*}
			title=$(unescape "${link##*/wiki/}")
			req_url="https://$lang.wikipedia.org/w/api.php"
			req_params=("action=query" "titles=${title%%#*}" "format=json") ;;
		# ra.co refuses the page itself from every machine (403) and answers
		# graphql from both: an artist that exists comes back as an object,
		# one that does not as null [2026-10-08]
		residentadvisor)
			slug=${link%/}; slug=${slug##*/}
			req_method=POST
			req_url="https://ra.co/graphql"
			req_body="{\"query\":\"{artist(slug:\\\"$slug\\\"){id}}\"}" ;;
		# unauthenticated api.github.com is rate limited by the hour; there are
		# three account links
		github)
			name=${link%/}; name=${name##*/}
			req_url="https://api.github.com/users/$name" ;;
		# graph answers for a page without a token but not for a personal
		# profile, so only its 200 decides: facebook.com/carla.muller.733 exists
		# and answers 400, every invented name answers 400 too [2026-10-08]
		facebook)
			name=${link%/}; name=${name##*/}
			req_url="https://graph.facebook.com/$name/picture"
			req_params=("redirect=0") ;;
		# 200 for a handle that exists, 400 for one that does not, from both
		# machines [2026-10-08]. the title marker in brokenlinks.awk cannot be
		# reached: bsky.app answers 404 for every profile and the awk exits on it
		bluesky)
			name=${link%/}; name=${name##*/}
			req_url="https://public.api.bsky.app/xrpc/com.atproto.identity.resolveHandle"
			req_params=("handle=$name") ;;
		# not an api: the embed page renders content for an account that has
		# some, and one fixed shell for every account it will not render - dead,
		# private, empty or otherwise. the two are 86 KB apart and reproduce to
		# the byte, measured from the server over 22 handles [2026-10-08]
		instagram)
			name=${link%/}; name=${name##*/}
			req_url="https://www.instagram.com/$name/embed/" ;;
		# the oembed endpoint answers 200 for a profile and 404 for an invented
		# one [2026-10-08]. the profile page distinguishes them too, but only
		# when the request carries a browser accept header - which is why the
		# scan saw 400 for all 8 links and called behance undecidable
		behance)
			req_url="https://www.behance.net/services/oembed"
			req_params=("url=$2") ;;
		# the blog feed answers 404 for a blog that does not exist and, with the
		# path parameter, for a post path that does not exist - while the page
		# itself redirects an invented post to the blog root, which answers 200,
		# a soft 404 [2026-10-08]
		# the page answers 202 to a live and an invented id alike - the bot
		# wall. the suggestion endpoint is the only keyless thing left, and it
		# takes both the name and the title shape [2026-10-08]
		imdb)
			id=${link%/}; id=${id##*/}
			req_url="https://v3.sg.media-imdb.com/suggestion/x/$id.json" ;;
		blogspot)
			rest=${link#*//}; host=${rest%%/*}; path=${rest#"$host"}
			req_url="https://$host/feeds/posts/default"
			if [[ -z "$path" || "$path" == / ]]
			then req_params=("alt=json" "max-results=0")
			else req_params=("alt=json" "path=$path")
			fi ;;
	esac
	[[ -n "$req_url" ]]
}

# the apis that answer 200 for a page that is not there need a marker in the
# answer, and it says the page exists: anything unexpected is then not ok, which
# puts the link in the queue instead of certifying it
alive_marker() {
	local id
	case "$1" in
		wikipedia)       echo '"pageid":' ;;
		residentadvisor) echo '"artist":{' ;;
		# the suggestion endpoint answers 200 for anything and falls back to
		# fuzzy matches, so the id asked about has to come back
		imdb)            id=${2%/}; id=${id##*/}; echo "\"id\":\"$id\"" ;;
		*)               echo "" ;;
	esac
}

# how to read the answer. status: the code decides. marker: the code is 200
# either way and the marker says the page exists. ok_only: just the 200 decides,
# because the api cannot see every kind of page the platform serves.
answer_kind() {
	case "$1" in
		wikipedia|residentadvisor|imdb) echo "marker" ;;
		facebook)                  echo "ok_only" ;;
		instagram)                 echo "min_size" ;;
		*)                         echo "status" ;;
	esac
}

# the size an answer has to reach to mean the page renders something. instagram
# separates at 206.5 KB for the shell against 292 KB and up for an account with
# content; only above the floor decides, below it says nothing
size_floor() {
	case "$1" in
		instagram) echo 250000 ;;
		*)         echo 0 ;;
	esac
}

# the endpoints describe media, accounts and articles, but not every page a
# platform serves: asked about a youtube channel, a vimeo profile, a mixcloud
# genre listing, an ra festival or a github repository they answer 404, which is
# not "gone". checked 2026-09-23 against the 2026-09-12 run - see the checker doc.
decidable() {
	case "$1" in
		youtube)  [[ "$2" == *"watch?v="* || "$2" == *youtu.be/* || "$2" == *"playlist?list="* ]] ;;
		vimeo)    [[ "$2" =~ /[0-9]+/?$ ]] ;;	# a video, also inside a channel
		mixcloud) [[ "$2" != *mixcloud.com/genres/* ]] ;;
		discogs)  [[ "$2" == *discogs.com/artist/* || "$2" == *discogs.com/label/* ||
			    "$2" == *discogs.com/release/* ]] ;;
		wikipedia)       [[ "$2" == *.wikipedia.org/wiki/* ]] ;;
		residentadvisor) [[ "$2" == *ra.co/dj/* ]] ;;	# news, features, labels, festivals are other things
		github)   [[ "$2" =~ ^https?://github\.com/[^/]+/?$ ]] ;;
		# a page name or the id of the people and pages shapes; groups, events,
		# watch and post urls are objects graph does not answer for
		facebook) [[ "$2" =~ ^https?://(www\.)?facebook\.com/[A-Za-z0-9.]+/?$ && "$2" != *profile.php* ]] ||
			  [[ "$2" == *facebook.com/people/*/[0-9]* || "$2" == *facebook.com/pages/*/[0-9]* ]] ;;
		bluesky)  [[ "$2" == *bsky.app/profile/* && "$2" != *did:* ]] ;;
		instagram) [[ "$2" =~ ^https?://(www\.)?instagram\.com/[A-Za-z0-9._]+/?$ ]] ;;
		behance)   [[ "$2" =~ ^https?://(www\.)?behance\.net/[^/]+/?$ ]] ;;	# the gallery shape is unprobed
		blogspot)  [[ "$2" == *blogspot.com* ]] ;;
		imdb)      [[ "$2" == *imdb.com/name/nm[0-9]* || "$2" == *imdb.com/title/tt[0-9]* ]] ;;
		*)        return 0 ;;			# soundcloud and spotify answered for every shape seen
	esac
}

# 404 and 400 are the platforms' "no such page"; a refusal to answer decides
# nothing and stays undecided, as it does for 401, 403 and 429 elsewhere
verdict_for() {
	case "$1" in
		200)         echo "ok" ;;
		404|400|410) echo "broken" ;;
		*)           echo "undecided" ;;
	esac
}

# discogs and graph rate limit unauthenticated calls, so they wait longer
pause_for() {
	case "$1" in
		discogs)   echo 2.5 ;;
		facebook)  echo 1.0 ;;
		instagram) echo 0.5 ;;
		*)         echo "$pause" ;;
	esac
}

# one request, printing the status code and the answer's size on the first line
# and the answer itself from the second. both branches ask for the whole answer: a marker rule needs it and
# a status rule ignores it. 000 is a request that never got an answer.
ask() {
	local resp args nargs p
	if [[ "$fetcher" == curl ]]; then
		args=(-s --max-time 10 -A "$agent" -w $'\n%{http_code} %{size_download}')
		if [[ -n "$socks" ]]; then args+=(--socks5-hostname "localhost:$socks"); fi
		if ((${#req_params[@]})); then
			args+=(-G)
			for p in "${req_params[@]}"; do args+=(--data-urlencode "$p"); done
		fi
		if [[ -n "$req_body" ]]; then
			args+=(-X POST -H "content-type: application/json" --data "$req_body")
		fi
		resp=$(curl "${args[@]}" "$req_url") || resp=$'\n000 0'
		printf '%s\n%s\n' "${resp##*$'\n'}" "${resp%$'\n'*}"
	else
		nargs=("$req_method" "$req_url" "$req_body")
		if ((${#req_params[@]})); then nargs+=("${req_params[@]}"); fi
		UA="$agent" node -e '
			const [method, base, body, ...params] = process.argv.slice(1)
			const url = new URL(base)
			for (const p of params) {
				const i = p.indexOf("=")
				url.searchParams.set(p.slice(0, i), p.slice(i + 1))
			}
			const init = {
				method,
				headers: { "user-agent": process.env.UA },
				signal: AbortSignal.timeout(10000),
			}
			if (body) {
				init.headers["content-type"] = "application/json"
				init.body = body
			}
			fetch(url, init)
				.then(async (response) => {
					const text = await response.text()
					console.log(response.status + " " + Buffer.byteLength(text) + "\n" + text)
				})
				.catch(() => console.log("000 0"))
		' "${nargs[@]}"
	fi
}

# the media with an endpoint, or the subset asked for
media="'soundcloud','youtube','vimeo','mixcloud','spotify','tiktok','discogs','wikipedia','residentadvisor','github','facebook','bluesky','instagram','behance','blogspot','imdb'"
if [[ -n "$media_arg" ]]; then
	media=$(printf "'%s'," ${media_arg//,/ })
	media=${media%,}
fi

# decided_by: an admin mark carries a comment dated at or after the run, which is
# how the app tells one from a verdict the run itself reached
sql="select link, link_sm, coalesce(ok::text, ''),
             case when comment is not null and okdate >= rundate then 'admin' else 'run' end
      from brokenlinks
      where rundate = '$rundate'::date
        and link_sm in ($media)"
$undecided_only && sql="$sql and ok is null"
[[ -n "$like_arg" ]] && sql="$sql and link like '$like_arg'"
sql="$sql order by link_sm, link"
[[ "$limit" -gt 0 ]] && sql="$sql limit $limit"

printf 'link\tmedium\tok\tdecided_by\tstatus\tverdict\n' > "$out"

checked=0
# asks the medium's endpoint about one link and sets status and verdict.
# verdict: ok, broken, undecided, or unsupported when no rule owns this shape
decide_link() {
	local link="$1" medium="$2" target marker answer head
	target=$(unwrap_link "$link")
	if decidable "$medium" "$target" && request_for "$medium" "$target"
	then
		marker=$(alive_marker "$medium" "$target")
		answer=$(ask)
		head=${answer%%$'\n'*}
		status=${head%% *}; size=${head##* }
		# a retry settles most of the requests that got no answer at all
		if [[ "$status" == 000 ]]
		then sleep 2
			answer=$(ask)
			head=${answer%%$'\n'*}
			status=${head%% *}; size=${head##* }
		fi
		case "$(answer_kind "$medium")" in
			ok_only)  [[ "$status" == 200 ]] && verdict=ok || verdict=undecided ;;
			min_size) [[ "$status" == 200 && "$size" -ge "$(size_floor "$medium")" ]] \
					&& verdict=ok || verdict=undecided ;;
			marker)
				if [[ "$status" != 200 ]]
				then verdict=$(verdict_for "$status")
				elif [[ "${answer#*$'\n'}" == *"$marker"* ]]
				then verdict=ok
				else verdict=broken
				fi ;;
			*) verdict=$(verdict_for "$status") ;;
		esac
		checked=$((checked + 1))
		sleep "$(pause_for "$medium")"
	else
		status="-"
		verdict=unsupported
	fi
}

# the run's own pass: every link of the copyfile, api first. a decided link gets a
# row in the eight fields brokenlinks.sh writes back, with no status of its own -
# it was never asked of the website, so there is nothing to record and nothing
# downstream can read a platform's blanket 404 as broken
if [[ -n "$copyfile" ]]
then	: > "$decided"
	: > "$remaining"
	while IFS=$'\t' read -r link host_rule medium
	do	[[ -n "$link" ]] || continue
		decide_link "$link" "$medium"
		case "$verdict" in
			ok)     printf '%s\t\\N\t\\N\tdecided by api: %s\t\\N\t\\N\t\\N\tt\n' "$link" "$medium" >> "$decided" ;;
			broken) printf '%s\t\\N\t\\N\tdecided by api: %s\t\\N\t\\N\t\\N\tf\n' "$link" "$medium" >> "$decided" ;;
			*)      printf '%s\t%s\t%s\n' "$link" "$host_rule" "$medium" >> "$remaining" ;;
		esac
	done < "$copyfile"
	echo "api pass: $checked links asked about, $(wc -l < "$decided") decided, $(wc -l < "$remaining") left for the website check"
	exit 0
fi

while IFS=$'\t' read -r link medium run_ok decided_by; do
	[[ -n "$link" ]] || continue
	decide_link "$link" "$medium"
	printf '%s\t%s\t%s\t%s\t%s\t%s\n' \
		"$link" "$medium" "$run_ok" "$decided_by" "$status" "$verdict" >> "$out"
done < <(psql -qtAX -F $'\t' -c "$sql")

echo "run $rundate: $checked links asked about, report in $out"
awk -F'\t' 'NR > 1 { n[$2 " " $6]++ } END { for (k in n) printf "  %-28s %5d\n", k, n[k] }' "$out" | sort
# what the run said against what the platform says. the diagonal is agreement;
# admin marks keep their own rows so they are never read as the rules' work
echo "brokenlinks -> api:"
awk -F'\t' 'NR > 1 {
	ok = ($3 == "true" ? "ok" : ($3 == "false" ? "broken" : "undecided"))
	n[$4 "\t" ok "\t" $6]++
} END {
	for (k in n) {
		split(k, f, "\t")
		printf "  %-5s %-9s -> %-9s %5d\n", f[1], f[2], f[3], n[k]
	}
}' "$out" | sort
