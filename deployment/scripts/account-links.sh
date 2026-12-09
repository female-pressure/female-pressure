#!/bin/bash
# THIS SCRIPT IS INTENDED TO RUN ON Hetzner server ONLY
#----------------------------------------------------------------------------------------------------
# 1 optional parameter: cron
# -> to be set when run as cron job (hourly). if set, on error an email is sent to error@femalepressure.net
#----------------------------------------------------------------------------------------------------
# TASKS OF THIS JOB, each done by the app per member_id (mail templates and link tokens live there)
# create_account_expired
# 	-> send mail +
# 	-> delete record (log entry is handled by trigger update_members)
# create_account_reminder
# 	-> once per approved, not invited member whose create_account link expires within
# 	   the max_catalog interval 'create_account_reminder': the app sets a new link
# 	   (account_until starts again), writes the log entry and sends the mail
#----------------------------------------------------------------------------------------------------
# LOG: as cron job, a run is written to the logfile only if it called the app or failed
# APP NOT REACHABLE (curl exit 7, e.g. during a deploy): the run ends quietly, the next one catches up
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
		if [[ $mode == cron ]]
		then # run as cron job -> send email
			msg+=("-> additional info might be found in the logfile $logfile")
			printf '%s\n' "${msg[@]}" | mail -r "$err_from_addr" -s "${msgh[1]}" -- "$err_to_addr"
		fi
		msgh+=("${msg[@]}")
		printf '%s\n' "${msgh[@]}"
	fi
	# cron job: keep the run in the logfile only if it called the app or failed
	if [[ $mode == cron ]]
	then
		if $acted || [[ $status != 0 ]]
		then cat "$runlog" >> "$logfile"
		fi
		rm -f "$runlog"
	fi
	exit $status
}
ensure_trigger() {
	# the delete's log entry and the renewed account_until depend on trigger update_members
	$acted && return
	acted=true
	printf "# ensure trigger update_members is enabled\n%s\n" "$str"
	psql -v ON_ERROR_STOP=on -c 'alter table members enable trigger update_members' || return
}
call_app() {
	# $1: route under /api/internal, $2: member_id
	# the logfile goes along so that the app can write special errors to it (e.g. delete failed)
	local secrets_f="/usr/home/femaly/prod/config/secrets"
	local rc=0
	curl --silent --show-error --fail --max-time 30 \
	-H @<(sed -En "s/.+MAINTENANCE_SECRET='?(.+)('|$)/x-maintenance-secret: \1\n/ p" "$secrets_f") \
	-H 'content-type: application/json' \
	--data "$(printf '{"member_id":%s,"log":"%s"}' "$2" "$logfile")" \
	"http://localhost:3000/api/internal/$1" || rc=$?
	if [[ $rc == 7 ]]
	then echo "app not reachable (curl exit 7), run skipped"
		exit 0
	fi
	return $rc
}
create_account_expired() {
	# call the app with the member_id; the route create-account-expired decides the kind of mail (expiry notice)
	# app: checks member_status and account_until, sends the mail and deletes the record
	# -> log entry of the delete is handled by trigger update_members.
	# to distinguish from other account deletes: this log entry has no admin_id
	local ids
	ids="$(psql -Atc "select member_id from members \
						where member_status = 'approved' \
						and account_until < '$ts'::timestamp";)" || return
	[[ -z $ids ]] && return
	ensure_trigger || return
	printf '%s\n# create_account_expired\n%s\n' "$str" "$str"
	for id in $ids
	do	echo "calling app via curl with member_id $id to send mail and delete account"
		call_app create-account-expired "$id" || return	# without return the trap doesn't work
	done
	# no delete here, delete of each record is done by the app
}
create_account_reminder() {
	# call the app with the member_id; the route create-account-reminder decides the kind of mail (reminder)
	# app: checks preconditions, updates the account_hash and inserts into table log,
	#      then sends the mail with the new link; a failed send rolls both back
	# -> the log entry is necessary to know if this is the first reminder - and for statistical reasons
	local ids
	ids="$(psql -Atc "select m.member_id from members m \
						where m.member_status = 'approved' \
						and m.invited is null \
						and m.account_until > '$ts'::timestamp \
						and m.account_until <= '$ts'::timestamp + (select interval from max_catalog \
							where table_name = 'members' and type = 'create_account_reminder') \
						and not exists (select from log l \
							where l.member_id = m.member_id and l.reason = 'create_account_reminder')";)" || return
	[[ -z $ids ]] && return
	ensure_trigger || return
	printf '%s\n# create_account_reminder\n%s\n' "$str" "$str"
	for id in $ids
	do	echo "calling app via curl with member_id $id to send a create_account reminder"
		call_app create-account-reminder "$id" || return	# without return the trap doesn't work
	done
}
# set error and exit trap to err_cleanup; $1 is kept in mode, as the trap can also fire inside a function (call_app)
mode=$1
trap err_cleanup ERR EXIT
# set the global variable trap_was_run - to handle the 2nd call (EXIT) after ERR
trap_was_run=false
# SET VARIABLES - $HOME is also available in cron environment
#--------------------------------------------------------------------------
# variables for prod environment, including search_path
export PGUSER=fp_admin PGDATABASE=fp_db_p PGHOST=localhost PGPORT=5432 PGOPTIONS="-c search_path=fp_admin"
# other general variables
starttime=$(date +%s%N)	# start time in nanoseconds
logfile="/usr/home/femaly/prod/logs/account-links.log"
actor=account-links.sh
ts="$(date '+%F %H:%M')" # timestamp string, so all actions of this run have the same time
str='-----------------------------------------'
acted=false	# set by ensure_trigger, once a step has members to pass to the app
#-------------------------------------------------------------------------
# REDIRECT STDOUT and STDERR: as cron job to a temporary file (see err_cleanup), else to the terminal
#-------------------------------------------------------------------------
if [[ $mode == cron ]]
then runlog="$(mktemp)"
	touch "$logfile"	# the app writes to it only if it exists
	exec &>>"$runlog"
fi
echo "---------------------------------------------------------------
$actor  RUN  $ts
-> actions see table fp_admin.log (same timestamp)
---------------------------------------------------------------"
create_account_expired
create_account_reminder
