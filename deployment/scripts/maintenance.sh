#!/bin/bash
# THIS SCRIPT IS INTENDED TO RUN ON Hetzner server ONLY
#----------------------------------------------------------------------------------------------------
# 1 optional parameter: cron
# -> to be set when run as cron job. if set, on error an email is sent to error@femalepressure.net
#----------------------------------------------------------------------------------------------------
# TASKS OF THIS MAINTENANCE JOB
# all tasks, except db_maintenance, are member related and write their action(s) to table log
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
# create_account_expired
# 	-> send mail +
# 	-> delete record (log entry is handled by trigger update_members)
# create_account_reminder
# 	-> once per approved, not invited member whose create_account link expires within
# 	   the max_catalog interval 'create_account_reminder': the app sets a new link
# 	   (account_until starts again), writes the log entry and sends the mail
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
call_app() {
	# $1: route under /api/internal, $2: member_id
	# the logfile goes along so that the app can write special errors to the maintenance log (e.g. delete failed)
	local secrets_f="/usr/home/femaly/prod/config/secrets"
	curl --silent --show-error --fail --max-time 30 \
	-H @<(sed -En "s/.+MAINTENANCE_SECRET='?(.+)('|$)/x-maintenance-secret: \1\n/ p" "$secrets_f") \
	-H 'content-type: application/json' \
	--data "$(printf '{"member_id":%s,"log":"%s"}' "$2" "$logfile")" \
	"http://localhost:3000/api/internal/$1"
}
create_account_expired() {
	# call the app to write the mail just with the member_id (app also checks member_status and account_until), 
	# then the app deletes the record -> log entry is handled by trigger update_members
	# to distinguish from other account deletes: this log entry has no admin_id
	printf '%s\n# create_account_expired\n%s\n' "$str" "$str"
	local ids
	ids="$(psql -Atc "select member_id from members \
						where member_status = 'approved' \
						and account_until < '$ts'::timestamp";)"
	if [[ -z $ids ]]
	then echo "no expired create_account detected"
		return
	fi
	for id in $ids
	do	echo "calling app via curl with member_id $id to send mail and delete account"
		call_app create-account-expired "$id" || return	# without return the trap doesn't work
	done
	# no delete here, delete of each record is done by the app
}
create_account_reminder() {
	# call the app with the member_id, it checks again, renews the link, logs and mails
	printf '%s\n# create_account_reminder\n%s\n' "$str" "$str"
	local ids
	ids="$(psql -Atc "select m.member_id from members m \
						where m.member_status = 'approved' \
						and m.invited is null \
						and m.account_until > '$ts'::timestamp \
						and m.account_until <= '$ts'::timestamp + (select interval from max_catalog \
							where table_name = 'members' and type = 'create_account_reminder') \
						and not exists (select 1 from log l \
							where l.member_id = m.member_id and l.reason = 'create_account_reminder')";)"
	if [[ -z $ids ]]
	then echo "no create_account reminder due"
		return
	fi
	for id in $ids
	do	echo "calling app via curl with member_id $id to send a create_account reminder"
		call_app create-account-reminder "$id" || return	# without return the trap doesn't work
	done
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
create_account_expired
create_account_reminder
anonymize
db_maintenance
