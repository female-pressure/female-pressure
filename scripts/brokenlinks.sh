#!/bin/bash
# SCRIPT TO BE RUN ON THE HETZNER SERVER OR LOCALLY (a local run sets FP_ROOTDIR)
#-----------------------------------------------------------------------------------------
# 1 optional parameter:
#	cron	- the script is run as cron job, an email is sent on error
#	report	- read-only: check every link of the list in FP_COPYFILE and write the
#		  eight awk fields to FP_OUTFILE. no database, no mail, no scp
#-----------------------------------------------------------------------------------------
err_trap() {
	rc="$?"
	local	from_addr=error@femalepressure.net
	local	err_to_addr="${FP_ERR_MAIL:-$from_addr}" \
			subj="Error in brokenlinks.sh" \
			msg1="Error in brokenlinks.sh: rc $rc at link $link" \
			msg2="Details for this run (rundate $rundate) see $logf"
	echo "$msg1"
	if $is_cron
	then # printf: the format string is reused, so both lines are printed
		printf '%s\n' "$msg1" "$msg2" | mail -r "$from_addr" -s "$subj" -- "$err_to_addr"
	fi
	exit $rc
}
# insert the current run into brokenlinks and write the links to check to the copyfile
insert_and_copyfile() {
	# the ninth source: the staticlinks table, the links written into the app's
	# pages instead of coming from the database. the deploy truncates and loads
	# it from the list it shipped, so it holds what the live version contains
	local static_cnt
	static_cnt=$(psql -Atc 'select count(*) from staticlinks') || exit
	if (( static_cnt > 0 ))
	then	echo "static links from the staticlinks table: $static_cnt rows"
	else	echo "the staticlinks table is empty - database sources only"
	fi
	psql <<- HERE || exit
		\set ON_ERROR_STOP on
		delete from brokenlinks where rundate = '$rundate'::date;
		-- the previous run, for the admin notes below and the delete at the end
		select count(*) > 0 as prev_exists from brokenlinks where rundate < current_date \gset
		-- no verdict is carried forward: every link is checked in every run. only the
		-- admin's note comes along, joined on link alone - it is their writing and has
		-- nothing to do with whether the link answered last night
		insert into brokenlinks (link, rundate, sources, comment)
		select s.link, '$rundate'::date, array_agg(s.source) as sources, b.comment
		from (
			select link, 'static:' || file as source
			from staticlinks union

			select web_link as link, 'names.web_link' as source
			from names where web_link is not null union

			select loc_link as link, 'events.loc_link' as source
			from events where loc_link is not null union

			select info_link as link, 'events.info_link' as source
			from events where info_link is not null union

			select link, 'links.link' as source
			from links where link is not null union

			select podcast_link as link, 'podcasts.podcast_link' as source
			from podcasts where podcast_link ~ '^http' union

			-- retrieve the external links - they are already checked by tg_check_html_link
			select (regexp_matches(description_html, 'href="(http[^"]+)"', 'g'))[1] as link,
					'podcasts.description_html' as source
			from podcasts where description_html ~ 'href="https?://' union

			select art_link as link, 'press.art_link' as source
			from press where art_link is not null union

			-- retrieve the external links - they are already checked by constraint
			select link, 'projects.link' as source
			from projects where link ~ '^https?://'

			order by source
		) s left join (
			select link, comment
			from brokenlinks
			where rundate = (select max(rundate) from brokenlinks where rundate < current_date)
			and comment is not null
		) b using (link)
		group by s.link, b.comment;
		-- every link of the run is checked, so the whole run goes to the copy file,
		-- interleaved by medium or, where there is none, by host: a host asked in one
		-- solid block rate limits or refuses - rule X1. the second column is the host's
		-- verdict from linkcheck_hosts, the awk's host_rule - rules H1 to H3. link_sm
		-- stays last: bash merges consecutive tabs, so an empty field must not be inside
		copy (select s.link, coalesce(h.verdict, 'unprobed'), s.link_sm
			from (
				select link, link_sm,
					regexp_replace(lower((regexp_match(link, '^https?://([^/?#]+)'))[1]),
						'^[^@]*@|:(80|443)$', '', 'g') as host,
					coalesce(link_sm, (regexp_match(link, '^https?://([^/]+)'))[1]) as grp,
					row_number() over (
						partition by coalesce(link_sm, (regexp_match(link, '^https?://([^/]+)'))[1])
						order by link) as rn
				from brokenlinks
				where rundate = '$rundate'::date
			) s
			left join linkcheck_hosts h on h.host = s.host
			order by s.rn, s.grp
		) to stdout with null '' \g '$copyf'
		-- delete all (older) links which are not in the links of the current rundate
		\if :prev_exists
			\echo deleting from older runs:
			delete from brokenlinks b
			where rundate < '$rundate'::date
			and not exists (select from brokenlinks where rundate = '$rundate'::date and link = b.link);
		\endif
	HERE
}
# rule C1: the api rules decide first and what they answer never reaches a website
# rule. the decided links go to $apif in the eight fields of the outfile, the rest
# back into the copyfile for make_outfile
api_pass() {
	local runner
	runner="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/linkcheck/linkcheck.ts"
	# no silent skip: a run without the api pass looks complete and is not
	if [[ ! -f "$runner" ]] || ! command -v node >/dev/null
	then echo "$runner or node is missing - the api pass cannot run"
		exit 1
	fi
	node "$runner" api --copyfile "$copyf" --decided "$apif" --remaining "$copyf.rest" || exit
	mv "$copyf.rest" "$copyf"
}
# loop the copyf and write results to the outf
make_outfile() {
	# nothing may be echoed in this function: stdout of the loop goes to $outf,
	# where awk writes the fields it derives from the curl output -> $brokenlinksawkf

	# a user-agent spoof, at least residentadvisor blocks the header request without one
	# -> current versions as of 2024-12-03
	curlagent='curl/8.7.1'
	firefoxagent='Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:133.0) Gecko/20100101 Firefox/133.0'
	#chromeagent='Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
	while IFS=$'\t' read -r link host_rule link_sm
	do	# pre-increment: the value is never 0, which (( )) would return as rc 1
		(( ++link_cnt ))
		hdrs=()
		case $link_sm in
			residentadvisor|discogs)	# 403 forbidden without a browser agent
				agent="$firefoxagent"
			;;
			x|linkedin)					# answer only to a browser-shaped request: with these
				agent="$firefoxagent"	# headers x gives 200 live / 404 invented, and linkedin
				hdrs=(-H 'accept: text/html,application/xhtml+xml'
						-H 'accept-language: en-US,en;q=0.9')	# 200 for a public profile
			;;							# and 999 for one that is gone or hidden - but only to a
										# GET, see the -i below [mac and server, 2026-10-08]
			*)							# all others, facebook among them (needs a local run)
				agent="$curlagent"
			;;
		esac
		# bandcamp refuses a bare artist root from a datacenter ip [403] but serves
		# any deeper path, and <artist>.bandcamp.com/music answers 200 for a live
		# artist and 404 for a subdomain that does not exist - so ask about that and
		# keep recording the link itself. it cannot see whether the root renders.
		target="$link"
		[[ $link_sm == bandcamp && $link =~ ^https?://[^/]+/?$ ]] && target="${link%/}/music"
		# -i (headers and content) instead of -I for mixcloud and for youtube watch links.
		# linkedin is here for the method, not the content: it answers a HEAD with 405
		# whether the profile exists or not, and only a GET distinguishes 200 from 999
		[[ $link_sm == mixcloud || $link_sm == bluesky || $link_sm == linkedin \
				|| $link =~ youtube.com/watch\?v= ]] && headers=i || headers=I
		# -A agent, -L follow redirects (awk sees the headers of every hop, no loop needed),
		# -s silent, -m 10 max transfer time, --connect-timeout 7,
		# -w appends "curl_rc <rc> <errormsg>" as the last line, for awk to read
		curl -A "$agent" ${hdrs[@]+"${hdrs[@]}"} -"$headers"Lsm 10 --connect-timeout 7 \
						-w "curl_rc %{exitcode} %{errormsg}\n" "$target" \
						| awk -v link="$link" -v link_sm="$link_sm" -v host_rule="$host_rule" -f "$brokenlinksawkf"
	done <"$copyf" >"$outf"
}
# print the elapsed time since starttime
print_elapsed() {
	local ms sec min
	$is_local && ms=$(( ( $(gdate +%s%N) - starttime ) / 1000000 )) \
			|| ms=$(( ( $(date +%s%N) - starttime ) / 1000000 ))
	sec=$(( ms / 1000 ))
	min=$(( sec / 60 ))
	echo "------------------------------------------------------------------------------------"
	printf 'Total run took %02d:%02d:%02d.%d\n' $(( min / 60 )) $(( min % 60 )) $(( sec % 60 )) $(( ms % 1000 ))
	echo "------------------------------------------------------------------------------------"
}
trap 'err_trap' ERR
# check parameter and set is_cron / is_report
# report: check a list that is handed over, for comparing two machines over the
# same links. it writes no database row, so it needs no rundate of its own
if [[ $# -gt 1 || ( $# -eq 1 && $1 != cron && $1 != report ) ]]
then echo "only 1 optional parameter allowed: cron|report"
	exit
fi
[[ ${1:-} == cron ]] && is_cron=true || is_cron=false
[[ ${1:-} == report ]] && is_report=true || is_report=false
# postgres connection defaults
export PGUSER=fp_admin PGDATABASE=fp_db_p PGOPTIONS="-c search_path=fp_admin"
# the root directory on the server, also used to rewrite paths for scp
hetzner_root=/usr/home/femaly
# a local run sets FP_ROOTDIR to its own checkout, everything else follows from it
rootdir="${FP_ROOTDIR:-$hetzner_root}"
# where a local run copies its files back to, empty -> no copy
server_ssh="${FP_SERVER_SSH:-}"
server_ssh_port="${FP_SERVER_SSH_PORT:-22}"
if [[ "$rootdir" == "$hetzner_root" ]]
then
	is_local=false
	runenv=HETZNER
else
	is_local=true
	runenv="LOCAL $USER"
	# the db port is closed to the internet, so a local run connects through an
	# ssh tunnel opened in a local shell and left running, for example:
	#   ssh -p <port> -L 15432:localhost:5432 <user>@<server>
	# -> PGHOST/PGPORT from the environment win, so a direct connection with
	#    PGSSLMODE/PGSSLROOTCERT works just as well
	export PGHOST="${PGHOST:-localhost}"
	export PGPORT="${PGPORT:-15432}"
fi
if [[ ! -d "$rootdir" ]]
then echo "the root directory $rootdir does not exist - set FP_ROOTDIR for a local run"
	exit 1
fi
# files and directories below the root directory
brokenlinksdir="$rootdir/prod/postgres/fp_admin/brokenlinks"
brokenlinksawkf="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/brokenlinks.awk"
logf="$brokenlinksdir/brokenlinks.log"
copyf="$brokenlinksdir/brokenlinks.copy"				# written by insert_and_copyfile
outf="$brokenlinksdir/brokenlinks.out"					# results of current run, for bulk db update
apif="$outf.api"									# what the api pass decided, merged into outf
# a report run reads the list it is given and writes beside it, so two machines
# can be pointed at one list and their results diffed
if $is_report
then	copyf="${FP_COPYFILE:-$copyf}"
	outf="${FP_OUTFILE:-$outf.report}"
	logf="$outf.log"
fi

# ALL OUTPUT GOES TO THE LOGFILE
exec >>"$logf" 2>&1

# starttime in nanoseconds - gdate on a mac, BSD date has no %N
$is_local &&  starttime=$(gdate +%s%N) || starttime=$(date +%s%N)

rundate="$(date '+%F')"	# a second run on the same date starts all over
# a local run: try to copy the server logfile to local first, ignore error
if $is_local && [[ -n "$server_ssh" ]]
then scp -q -P "$server_ssh_port" "$server_ssh:${logf/#$rootdir/$hetzner_root}" "$logf" >/dev/null 2>&1 || true
fi

# print the log header
echo ------------------------------------------------------------------------------------
if $is_report
then echo "$runenv REPORT $rundate check every link from ${copyf##*/} - no database"
else echo "$runenv RUN $rundate brokenlinks.sh check all links from 9 sources"
fi
echo ------------------------------------------------------------------------------------
# files and directories that must exist
if [[ ! -s "$brokenlinksawkf" ]]
then echo "the file $brokenlinksawkf does not exist or has 0 byte"
	exit 1
elif [[ ! -d "$brokenlinksdir" ]]
then echo "the directory $brokenlinksdir does not exist"
	exit 1
elif $is_report && [[ ! -s "$copyf" ]]
then echo "the link list $copyf does not exist or has 0 byte - set FP_COPYFILE"
	exit 1
fi
# insert the current run and write the links to check to the copyfile
# -> a report run brings its own list and writes nothing to the database
$is_report || insert_and_copyfile
# the api decides what it can before the website is asked at all - rule C1
$is_report || api_pass
# loop the copyf and write results to the outf
link_cnt=
make_outfile
# the links the api already decided, in the same eight fields
[[ -s "$apif" ]] && cat "$apif" >> "$outf"
printf '%s links checked and results written to %s\n%s\n' "$link_cnt" "${outf##*/}" \
		'------------------------------------------------------------------------------------'
# a report run ends here: nothing is written back and there is no run to sum up
$is_report && { print_elapsed; exit 0; }
# update brokenlinks with the results from $outf
psql <<- HERE || exit
	\set ON_ERROR_STOP on
	create temp table upd_tmp (
		link text primary key,
		status smallint, proto text, msg text, location link, ok_h text, redir text, ok boolean
	);
	\copy upd_tmp from '$outf'
	update brokenlinks b set
		(status, proto, msg, location, ok_h, redir, ok) =
		(u.status, u.proto, u.msg, u.location, u.ok_h, u.redir, u.ok)
	from upd_tmp u
	where b.rundate = '$rundate'::date
	and b.link = u.link;
HERE
# the run summary
psql <<- HERE || exit
	\set ON_ERROR_STOP on
	select count(*), count(*) = 0 as all_ok from  brokenlinks 
	where rundate = '$rundate'::date and (ok is null or ok = false) \gset
	\if :all_ok
		\echo 'NO BROKEN LINKS DETECTED - VERY GOOD! :-)'
	\else
		\echo :count BROKEN OR PERMANENT REDIRECTED OR UNDECIDED LINKS DETECTED
	\endif
	\echo ------------------------------------------------------------------------------------
	\echo '  ANALYSIS OF THIS RUN - $rundate - BY SOCIAL MEDIA AND IMPORTANCE'
	\echo ------------------------------------------------------------------------------------
	select coalesce(m.v_field, 'ALL OTHER LINKS') as social_media________importance,
		case b.ok when true then 'OK' when false then 'not OK' else 'not decided' end as ok, b.count
	from (
		select link_sm, ok, count(*)
		from brokenlinks
		where rundate = '$rundate'
		group by link_sm, ok
	) b left join (
		select name, format('%-20s%s', name, importance) as v_field
		from media_catalog
	) m on m.name = b.link_sm
	order by ok, count desc \crosstabview
HERE
# if local, copy logfile, copyfile and outfile to the hetzner server
# -> substitute the local rootdir within each file/dir with the hetzner_root
if $is_local && [[ -n "$server_ssh" ]]
then dest="$server_ssh:${brokenlinksdir/#$rootdir/$hetzner_root}/"
	scp -q -P "$server_ssh_port" "$logf" "$copyf" "$outf" "$dest" >/dev/null 2>&1
fi
# print elapsed time
print_elapsed
