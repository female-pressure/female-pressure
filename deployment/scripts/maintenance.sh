#!/bin/bash
# THIS SCRIPT IS INTENDED TO RUN ON Hetzner server ONLY
#----------------------------------------------------------------------------------------------------
# 1 optional parameter: cron
# -> to be set when run as cron job. if set, on error an email is sent to error@femalepressure.net
#----------------------------------------------------------------------------------------------------
# TASKS OF THIS MAINTENANCE JOB
# all tasks, except db_maintenance and pg_version, are member related and write their action(s) to table log
# -> on delete the trigger update_members is supposed to write to the table log
# -> ON ERROR THE SCRIPT EXITS IMMEDIATELY (err_cleanup is executed)
#----------------------------------------------------------------------------------------------------
# locked_expired
# 	-> set admin_id to null if locked_until <= current_timestamp,
#		make log entry. -> locked_until is set to null by trigger update_members
# pw_reset_expired
# 	-> set pw_reset_hash to null, pw_reset_until is set to null by trigger update_members
# email_verify_expired
#	-> if applicant, delete record (log entry is handled by trigger update_members)
#	-> else set email_verify_hash to null (email_verify_until and email_tobe are handled by trigger)
# anonymize
# 	-> anonymizes entries in table log of deleted member_id's
# 	-> if the max_catalog interval 'anonymize' is expired vs. log.ts field and log.action = 'delete row'
# 		for member_status >= 'admin_only' 
# 			 SET email, email_tobe, first_name, last_name, nickname, comment
# 				and leave_motive = NULL
# 		-> see (when in prod) https://femalepressure.net/privacy storage of information, point c.
#     	for member_status < 'admin_only'
#     		 SET email, email_tobe, first_name, last_name, nickname, comment
#     			and special_gender, gender_explain, display_name, web_link, workfields = NULL
# 		-> see https://femalepressure.net/privacy storage of information, point d.
#	-> in addition delete all other log entries (action <> 'delete row') of the anonymized members
# db_maintenance
#	-> vacuum analyze
#	-> generate html docs (for db docu)
# pg_version
#	-> if postgres was updated: add a row to the version table in the docs (server_structure.html)
#		and send a notification mail to error@femalepressure.net
#----------------------------------------------------------------------------------------------------
# create_account_expired and create_account_reminder: see account-links.sh (hourly)
#---------------------------------------------------------------------------------------------------- 
# function err_cleanup - to be called by ERR and EXIT trap
err_cleanup() {
	local status=$?
	local err_from_addr=error@femalepressure.net
	local err_to_addr=error@femalepressure.net
	# handle the 2nd call (EXIT) after ERR
	$trap_was_run && exit $status || trap_was_run=true
	# proceed
	local msgh=('---------------------------------------------------------------')
	local msg=()
	# calculate the elapsed time
	local ms sec min
	ms=$(( ( $(date +%s%N) - starttime ) / 1000000 ))	# elapsed time in milliseconds
	sec=$(( ms / 1000 ))
	min=$(( sec / 60 ))
	printf -v elapsed "%02d:%02d:%02d.%d" $(( min / 60 )) $(( min % 60 )) $(( sec % 60 )) $((ms % 1000 ))
	# cleanup and messages
	if [[ $status == 0 ]]
	then # cleanup after a successful run
		msgh+=("${0##*/}  ended successfully and took $elapsed")
		msgh+=('---------------------------------------------------------------')
		printf '%s\n' "${msgh[@]}"
	else # handle errors
		msgh+=("${0##*/} ended with error(s), rc $status and took $elapsed")
		msgh+=('---------------------------------------------------------------')
		# send mail if cron job
		if [[ $1 == cron ]]
		then # run as cron job -> send email
			[[ -s $logfile ]] && msg+=("-> additional info might be found in the logfile $logfile")
			printf '%s\n' "${msg[@]}" | mail -r "$err_from_addr" -s "${msgh[1]}" -- "$err_to_addr"
		fi
		msgh+=("${msg[@]}")
		printf '%s\n' "${msgh[@]}"
	fi
	exit $status
}
locked_expired() {
	# set members.admin_id (and via trigger update_members members.locked_until) to null 
	# if members.locked_until <= current_timestamp
	# -> so first write to the log table, then set admin_id to null
	printf '%s\n# locked_expired\n%s\n' "$str" "$str"
	psql <<- HERE
		\set ON_ERROR_STOP on
		with ins as (
			insert into log (actor, reason, action, ts, member_id, member_status, admin_id)
			select '$actor', 'locked_expired', 'set admin_id and locked to null', '$ts'::timestamp,
				member_id, member_status, admin_id
			from members
			where locked_until < '$ts'::timestamp
			returning member_id
		)
		update members m set admin_id = null
		from ins i
		where m.member_id = i.member_id
		;
	HERE
}
pw_reset_expired() {
	# set pw_reset_hash (and via trigger update_members pw_reset_until) to NULL
	printf '%s\n# pw_reset_expired\n%s\n' "$str" "$str"
	psql <<- HERE
		\set ON_ERROR_STOP on
		with ins as (
			insert into log (actor, reason, action, ts, member_id, member_status)
			select '$actor', 'pw_reset_expired', 'pw_reset_hash/until set null', '$ts'::timestamp,
				member_id, member_status
			from members
			where pw_reset_until < '$ts'
			returning member_id
		)
		update members m set pw_reset_hash = null
		from ins i
		where m.member_id = i.member_id
		;
	HERE
}
email_verify_expired() {
	# 	if applicant
	#	then delete record - the insert to the log table is handled by trigger update_members
	#	else set email_verify_hash to null - email_verify_until, email_tobe (also for legacy members) are handled by trigger update_members
	printf '%s\n# email_verify_expired\n%s\n' "$str" "$str"
	psql <<- HERE
		\set ON_ERROR_STOP on
		delete from members
		where member_status = 'applicant'::member_status
		and email_verify_until < '$ts'::timestamp
		;
		update members set email_verify_hash = null
		where member_status <> 'applicant'::member_status
		and email_verify_until < '$ts'::timestamp
		;
	HERE
}
anonymize() {
	printf '%s\n# anonymize log entries of deleted members\n%s\n' "$str" "$str"
	psql <<- HERE
		\set ON_ERROR_STOP on
		-- get the anonym_iv from max_catalog
		select interval as anonym_iv
		from max_catalog
		where table_name = 'log' and type = 'anonymize' \gset
		-- update table log for deleted members with anonymized = false and member_status >= admin_only
		-- + delete all other log records of the deleted member
		with upd as (
			update log set (email, email_tobe, first_name, last_name, nickname, comment, leave_motive, anonymized)
						 = (null,  null,       null,        null,     null,     null,    null,         true)
			where anonymized = false
			and member_status >= 'admin_only'
			and action = 'delete row'
			and ts + interval :'anonym_iv' < '$ts'
			returning member_id
		) delete from log using upd where log.member_id = upd.member_id and action <> 'delete row'
		;
		-- update table log for for deleted members with anonymized = false and member_status < admin_only
		-- + delete all other log records of the deleted member
		with upd as (
			update log set 
				(email,email_tobe,first_name,last_name,nickname,special_gender,gender_explain,comment,display_name,web_link, workfields, anonymized)
			  = (null, null,      null,      null,     null,    null,          null,          null,   null,        null,     null,       true)
			where anonymized = false
			and member_status < 'admin_only'
			and action = 'delete row'
			and ts + interval :'anonym_iv' < '$ts'
			returning member_id
		) delete from log using upd where log.member_id = upd.member_id and action <> 'delete row'
		;
	HERE
}
db_maintenance() {
	printf '%s\n# db_maintenance\n%s\n' "$str" "$str"
	# vacuum analyze and generate html docs (table-, functions- and types-docu)
	psql <<- HERE
		\set ON_ERROR_STOP on
		\echo '# VACUUM ANALYZE THE SCHEMAS fp_admin, geo'
		\echo '# for relkind r and m (regular table, materialized view)'
		select clock_timestamp() as st \gset
		select 'vacuum analyze ' || string_agg(relnamespace::regnamespace || '.' || relname, ', ') as cmd
		from pg_class
		where relnamespace = any('{fp_admin, geo}'::regnamespace[])
		  and relkind = any('{r, m}')
		\gexec
		select clock_timestamp() - :'st'::timestamp as et \gset \echo 'VACUUM step took ':et
		\echo '# GENERATE HTML DOCS: db_functions, db_tables, db_types'
		\i /usr/home/femaly/prod/postgres/fp_admin/db_functions_html.psql
		\i /usr/home/femaly/prod/postgres/fp_admin/db_tables_html.psql
		\i /usr/home/femaly/prod/postgres/fp_admin/db_types_html.psql
		\echo 'step GENERATE HTML DOCS successfully'
	HERE
}
pg_version() {
	# after a postgres update, add a row to the version table in the docs and send a mail
	local page=/usr/home/femaly/public_html/docs/server_structure.html
	local marker='<!-- postgres versions: maintenance.sh adds new rows below this line -->'
	local addr=error@femalepressure.net
	local result version since previous change url row html
	printf '%s\n# pg_version\n%s\n' "$str" "$str"
	# an update restarts postgres, so the start time is the date of the update
	result="$(psql -XAt -c "select split_part(current_setting('server_version'), ' ', 1), pg_postmaster_start_time()::date")" || return
	IFS='|' read -r version since <<< "$result"
	if grep -qF "<td>$version</td>" "$page"
	then echo "postgres $version, no update"; return 0
	fi
	grep -qF "$marker" "$page" || { echo "marker for the version table not found in $page"; return 1; }
	# the row below the marker is the newest so far
	previous="$(grep -A1 -F "$marker" "$page" | grep -oP '<td>\K[0-9.]+(?=</td>)')"
	change="updated from ${previous:-?} to $version"
	url="https://www.postgresql.org/docs/release/$version/"
	row="				<tr><td>$version</td><td>$since</td><td><a href=\"$url\" target=\"_blank\" rel=\"noopener noreferrer\" title=\"$url\">postgresql.org/docs/release/$version</a></td></tr>"
	html="$(awk -v marker="$marker" -v row="$row" '{ print } index($0, marker) { print row }' "$page")" || return
	# overwrite, don't replace: keeps the file's permissions
	printf '%s\n' "$html" > "$page" || return
	echo "postgres $change, row added to $page"
	printf '%s\n' "postgres on the server was $change on $since" "$url" "" \
		"to do: raise the version for local development and the github checks" \
		"(.devcontainer/docker-compose.yml, .github/workflows/check.yml)" \
		| mail -r "$addr" -s "postgres $change" -- "$addr"
}
# set error and exit trap to err_cleanup -> pass $1 in single quotes to be evaluated when called!
trap 'err_cleanup $1' ERR EXIT
# set the global variable trap_was_run - to handle the 2nd call (EXIT) after ERR
trap_was_run=false
# SET VARIABLES - $HOME is also available in cron environment
#--------------------------------------------------------------------------
# variables for prod environment, including search_path
export PGUSER=fp_admin PGDATABASE=fp_db_p PGHOST=localhost PGPORT=5432 PGOPTIONS="-c search_path=fp_admin"
# other general variables
starttime=$(date +%s%N)	# start time in nanoseconds
logfile="/usr/home/femaly/prod/logs/maintenance.log"
actor=maintenance.sh
ts="$(date '+%F %H:%M')" # timestamp string for insert into log, so all action of this run have the same time
str='-----------------------------------------'
#-------------------------------------------------------------------------
# REDIRECT STDOUT and STDERR to logfile if run as cron job, else tee
#-------------------------------------------------------------------------
if [[ $1 == cron ]]
then exec &>>"$logfile"
else exec &> >(tee -a "$logfile")
fi
echo "---------------------------------------------------------------
$actor  RUN  $ts
-> actions see table fp_admin.log (same timestamp)
---------------------------------------------------------------"
# for all the member related actions
printf "# ensure trigger update_members is enabled\n%s\n" "$str"
psql -v ON_ERROR_STOP=on -c 'alter table members enable trigger update_members'
locked_expired
pw_reset_expired
email_verify_expired
anonymize
db_maintenance
pg_version
