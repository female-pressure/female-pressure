#!/bin/bash
# THIS SCRIPT IS DESIGNED TO RUN ON THE HETZNER SERVER ONLY!
# script to download and load/update the geonames tables from https://www.geonames.org/export/
# when run as hetzner cron job, parameter cron is requested (to send email on error instead of output to terminal)
#--------------------------------------------------------------------------
# DEPENDENCIES: DEPENDS ON views.sql
#--------------------------------------------------------------------------
# PARAMETERS: 1 optional parameter only, 2 values possible
#	cron		- to redirect output or
#	yesterday	- substracts 1 additional day from $yesterday to rerun the job of the previous day 
# CRONTAB ENTRY TO RUN DAYLY AT 23:28 USING FLOCK TO PREVENT CONCURRENT RUNS
#--------------------------------------------------------------------------
# 28 23 * * * '/usr/bin/flock' -n -E 0 '/usr/home/femaly/.tmp/e3e65d67bf53e2334c89cf2d52a547da.lck' '/bin/bash' -c '/usr/home/femaly/prod/scripts/geonames.load.sh cron'
#--------------------------------------------------------------------------
# function err_cleanup - to be called by EXIT trap
err_cleanup() {
	local status=$?
	local err_from_addr=error@femalepressure.net
	local err_recipients=error@femalepressure.net
	local msgh=('---------------------------------------------------------------')
	# re-create the dropped views or enable the disabled triggers and refresh, also in case of error
	if $run_views_sql
	then if [[ -z ${create_arr[0]} ]]
		then # no tabel create involved
			psql -v views="ALL" -v actions="enabletriggerrefresh" <"$views_sql" || exit
		else # table create involved
			psql -v views="ALL" -v actions="create" <"$views_sql" || exit
		fi
	fi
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
		local dirs files
		dirs="$(find "$dldir" -maxdepth 1 -type d -name '[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]' \
					'!' -name "${PWD##*/}" -execdir rm -r '{}' + -print | sort)"
		if [[ -n $dirs ]]
		then msgh+=('Cleanup: Working directory is kept. Deleted directories are:')
			msgh+=("$dirs")
		else msgh+=('Cleanup: No directory to delete, working directory is kept.')
		fi
		files="$(find "$logdir" -maxdepth 1 -type f -ctime +6 -delete -print | sort)"
		if [[ -n $files ]]
		then msgh+=('Cleanup: 1 week logfiles kept. Deleted logfiles are:')
			msgh+=("$files")
		else msgh+=('Cleanup: No logfiles to delete, 1 week is kept.')
		fi
		printf '%s\n' "${msgh[@]}"
	else # handle errors
		msgh+=("${0##*/} run at $rundate ended with error(s), rc $status and took $elapsed")
		msgh+=('---------------------------------------------------------------')
		local msg=("error details:")
		msg+=('---------------------------------------------------------------')
		[[ -n ${errmsg[0]} ]] && msg+=("${errmsg[@]}")
		# send mail if cron job
		if [[ $1 == cron ]]
		then # run as cron job -> send email
			[[ -s $logfile ]] && msg+=("-> additional info might be found in the logfile $logfile")
			# shellcheck disable=SC2086
			# -> because err_recipients is a list
			printf '%s\n' "${msg[@]}" | mail -r "$err_from_addr" -s "${msgh[1]}" -- $err_recipients
		fi
		msgh+=("${msg[@]}")
		printf '%s\n' "${msgh[@]}"
	fi
	exit $status
}
# set the exit trap to err_cleanup -> pass $1 in single quotes to be evaluated when called!
trap 'err_cleanup $1' EXIT

# SET VARIABLES - $HOME is also available in cron environment
#--------------------------------------------------------------------------
starttime=$(date +%s%N)	# start time in nanoseconds
# export the download url -> for use in psql script
export dlurl="https://download.geonames.org/export/dump"
# export the database connection hostvariables - except password, see .pgpass
export PGHOST=localhost PGPORT=5432 PGUSER=fp_admin PGDATABASE=fp_db_p
#--------------------------------------------------------------------------
errmsg=()
rundate=$(date "+%F_%H_%M")
today=$(date "+%F")
yesterday=$(date -d "-1 day" "+%F")
rootdir="/usr/home/femaly/prod"
sqldir="$rootdir/postgres/geo/sql"
dldir="$rootdir/postgres/geo/downloads"		# geonames is the default source
logdir="$dldir/logs"
logfile="$logdir/$rundate.log"
# if $1="yesterday" set today and yesterday to one day before
if [[ $1 == yesterday ]]
then today=$yesterday
	yesterday=$(date -d "-2 day" "+%F")
	rerun="   rerun, today set to $today"
fi
# -> for update the lastupdate must not be older than yesterday
#--------------------------------------------------------------------------
# remark for later use: kinds of sql files, for all geo tables
# 	ddl 	psql, to change structure - tmp table drop create insert
#	upsert	psql, insert/update from file
#	del		psql, delete from file
#	load	psql, truncate and load
#--------------------------------------------------------------------------
# sql files
load_sql="$sqldir/geon.ddl.psql"
views_sql="$sqldir/views.psql"									# to handle both views before run and after the main run
run_views_sql=false												# true if tables geo or altnames are involved
#-------------------------------------------------------------------------
# REDIRECT STDOUT and STDERR to logfile if run as cron job, else tee
#-------------------------------------------------------------------------
if [[ $1 == cron ]]
then exec &>>"$logfile"
else exec &> >(tee -a "$logfile")
fi
#-------------------------------------------------------------------------
# write first line to log / stdout
echo "------------------------------------------------------------------------------------------" # 90 -
echo "$rundate    ${0##*/} $rerun"
echo "------------------------------------------------------------------------------------------" # 90 -
#-------------------------------------------------------------------------
# CHECK IF SCRIPT IS RUN ON HETZNER SERVER - using $HOME
[[ "$HOME" == /usr/home/femaly ]] || errmsg+=("This script is not intended to be run anywhere else but on hetzner server")
#-------------------------------------------------------------------------
# CHECK DIRECTORIES
[[ -d $rootdir ]] || errmsg+=("root directory $rootdir not found")
[[ -z ${errmsg[0]} ]] || exit 1
[[ -d $sqldir ]] || errmsg+=("sql-directory $sqldir not found")
[[ -d $dldir ]] || errmsg+=("download-directory $dldir not found")
[[ -d $logdir ]] || errmsg+=("log-directory $logdir not found")
# CHECK FILES
# .pgpass FILE: MUST RESIDE IN $HOME AND HAVE PERMISSION 600 -> $HOME IS SET IN CRON ENVIRONMENT
# -> stat parameter different: FreeBSD (macOS): -f %Lp    GNU coreutils (hetzner): -c %a
if [[ -f "$HOME/.pgpass" ]]
then [[ $(stat -c %a "$HOME/.pgpass") -eq 600 ]] || errmsg+=("password file $HOME/.pgpass needs permisson 600")
else errmsg+=("password file $HOME/.pgpass for psql does not exist")
fi
[[ -s $load_sql ]] || errmsg+=("sql file $load_sql not found")
[[ -s $views_sql ]] || errmsg+=("sql file $views_sql not found")
[[ -z ${errmsg[0]} ]] || exit 1
#--------------------------------------------------------------------------
# get the lastupdate source dates from all geo tables and make variables
# -> if the lastupdate entry shows an unfinished load then the value is 'load' else the source date
# -> sourcedate is the date of the downloadfolder. In case of a rerun next day date 'finished' would be wrong!
eval "$(psql <<"HERE"
	select tablename || '_d=' || 
		case when action::text like '%upsert' then 'load' else sourcedate::text end
	from geo.lastupdate
	where schemaname = 'geo' \g (tuples_only=on)
HERE
)"
# check the new variables
[[ -n $altnames_d ]] || errmsg+=("variable altnames_d not created from lastupdate query")
[[ -n $geo_d ]] || errmsg+=("variable geo_d not created from lastupdate query")
[[ -n $languages_d ]] || errmsg+=("variable languages_d not created from lastupdate query")
[[ -n $countries_d ]] || errmsg+=("variable countries_d not created from lastupdate query")
[[ -n $timezones_d ]] || errmsg+=("variable timezones_d not created from lastupdate query")
[[ -n $feature_codes_d ]] || errmsg+=("variable feature_codes_d not created from lastupdate query")
[[ -n $feature_classes_d ]] || errmsg+=("variable feature_classes_d not created from lastupdate query")
[[ -n $continents_d ]] || errmsg+=("variable continents_d not created from lastupdate query")
[[ -z ${errmsg[0]} ]] || exit 1
# echo "altnames_d is $altnames_d, languages_d is $languages_d, countries_d is $countries_d, timezones_d is $timezones_d"
# echo "feature_codes_d is $feature_codes_d, feature_classes_d is $feature_classes_d, continents_d is $continents_d"
#--------------------------------------------------------------------------
# DETERMINE THE SCOPE OF THE LOAD AND SET LOADVARIABLES
# geonames creates the daily download files reflecting the status of yesterday around 4am.
# if this job is run after 5.30am the expected files should already exist.
# the daily upsert and delete files for geo and altnames have yesterday in their name.
# if the lastupdate happened yesterday (for geo and altnames) then the modification files can be used
# all other geo files are catalogs without daily update files
#--------------------------------------------------------------------------
# 	geo and altnames with their DAILY UPDATE files:
#		geo				modifications-"$yesterday".txt
#						deletes-"$yesterday".txt
#						adminCode5.zip (for update of the admin5 column)
#		altnames		alternateNamesModifications-"$yesterday".txt
#						alternateNamesDeletes-"$yesterday".txt
#--------------------------------------------------------------------------
# 	geo and altnames with their LOAD files:
#		geo				allCountries.zip
#						adminCode5.zip (for update of the admin5 column)
#		altnames		alternateNamesV2.zip (iso-languagecodes.txt is included)
#--------------------------------------------------------------------------
# 	catalogs with their load files:
#		languages 		iso-languagecodes.txt (also included in alternateNamesV2.zip)
#		countries		countryInfo.txt
#						hierarchy.zip (only used for column countries.dependent_on)
#		timezones		timeZones.txt
#		feature_codes	featureCodes_en.txt
#--------------------------------------------------------------------------
# 	catalogs without load files, only create statements -> changed only manually if required:
#		continents		readme.txt, Continent codes - they also can be retrieved from geo (f_code=CONT)
#		feature_classes	readme.txt, feature classes - 2 are modified, see geon.ddl.sql
#--------------------------------------------------------------------------
# set the array variables for the download files and the tables to be updated/loaded
dlfiles=()
languages_incl=false	# to indicate that the language file is included in a downloaded zip file
create_arr=()
load_arr=()
update_arr=()
# set the array variables for the tables to be created/loaded - manual use only
#------------------------------------------------------------
# CREATE single tables - for manual use
if false; then create_arr+=(geo); dlfiles+=(allCountries.zip adminCode5.zip); run_views_sql=true; fi
if false; then create_arr+=(altnames); languages_incl=true; dlfiles+=(alternateNamesV2.zip); run_views_sql=true; fi
if false; then create_arr+=(languages); $languages_incl || dlfiles+=(iso-languagecodes.txt); run_views_sql=true; fi
if false; then create_arr+=(countries); dlfiles+=(countryInfo.txt hierarchy.zip); run_views_sql=true; fi
if false; then create_arr+=(timezones); dlfiles+=(timeZones.txt); fi
if false; then create_arr+=(feature_codes); dlfiles+=(featureCodes_en.txt); run_views_sql=true; fi
# CREATE custom catalogs without download files - for manual use
# -> no create for table lastupdate! (stores last update infos per table, must be manually maintained)
if false; then create_arr+=(continents); run_views_sql=true; fi			# no download file, from readme.txt
if false; then create_arr+=(feature_classes); run_views_sql=true; fi	# no download file, from readme.txt
if false; then create_arr+=(admin1_help); fi							# a manual help table, from local file
# LOAD single tables - for manual use
if false; then load_arr+=(geo); dlfiles+=(allCountries.zip adminCode5.zip); run_views_sql=true; fi
if false; then load_arr+=(altnames); languages_incl=true; dlfiles+=(alternateNamesV2.zip); run_views_sql=true; fi
if false; then load_arr+=(languages); $languages_incl || dlfiles+=(iso-languagecodes.txt); run_views_sql=true; fi
if false; then load_arr+=(countries); dlfiles+=(countryInfo.txt hierarchy.zip); run_views_sql=true; fi
if false; then load_arr+=(timezones); dlfiles+=(timeZones.txt); fi
if false; then load_arr+=(feature_codes); dlfiles+=(featureCodes_en.txt); run_views_sql=true; fi
# ONLY IF NO MANUAL CREATE/LOAD WAS SET, SET UPDATE AND LOAD ARRAYS
if [[ -z ${create_arr[0]} && -z ${load_arr[0]} ]]
then 
	# set dlfiles for geo and altnames
	if [[ $yesterday == "$geo_d" ]]			# geo DAILY UPDATE
	then dlfiles+=(modifications-"$yesterday".txt deletes-"$yesterday".txt adminCode5.zip)
		update_arr+=(geo)
		run_views_sql=true
	elif [[ load == "$geo_d" || $yesterday > "$geo_d" ]]		# geo LOAD
	then dlfiles+=(allCountries.zip adminCode5.zip)
		load_arr+=(geo)
		run_views_sql=true
	fi
	if [[ $yesterday == "$altnames_d" ]]	# altnames DAILY UPDATE
	then dlfiles+=(alternateNamesModifications-"$yesterday".txt alternateNamesDeletes-"$yesterday".txt)
		update_arr+=(altnames)
		run_views_sql=true
	elif [[ load == "$altnames_d" || $yesterday > "$altnames_d" ]]	# altnames LOAD
	then dlfiles+=(alternateNamesV2.zip)
		languages_incl=true
		load_arr+=(altnames)
		run_views_sql=true
	fi
	# set dlfiles and load_arr for catalogs with load files - once a week, every tuesday (2)
	if [[ $(date +%u) == 2 ]]
	then dlfiles+=(countryInfo.txt hierarchy.zip timeZones.txt featureCodes_en.txt readme.txt)
		# if altnames are in daily update mode, add languagecodes
		$languages_incl || dlfiles+=(iso-languagecodes.txt)
		load_arr+=(languages countries timezones feature_codes)
		run_views_sql=true
	else
		if [[ $languages_d == load ]]; then load_arr+=(languages); $languages_incl || dlfiles+=(iso-languagecodes.txt); fi
		if [[ $countries_d == load ]]; then load_arr+=(countries); dlfiles+=(countryInfo.txt hierarchy.zip); run_views_sql=true; fi
		if [[ $timezones_d == load ]]; then load_arr+=(timezones); dlfiles+=(timeZones.txt); fi
		if [[ $feature_codes_d == load ]]; then load_arr+=(feature_codes); dlfiles+=(featureCodes_en.txt); run_views_sql=true; fi
	fi
fi
#--------------------------------------------------------------------------
# check if any create- update- or load-array was set (will be not after a successful run)
if [[ -z ${create_arr[0]} && -z ${update_arr[0]} && -z ${load_arr[0]} ]]
then errmsg+=("No tables set for update load or create - can be ok after successful run, check the logs!")
	exit 1
fi
#--------------------------------------------------------------------------
# download the dlfiles to a today's directory - create it if not exists,
# MAKE IT THE WORKING DIRECTORY and print it to the log
# -> the last item of the working directory ($today) is used for geo.lastupdate.sourcedate
# -> $today will be yesterday in case of a 'yesterday' rerun!
[[ -d "$dldir/$today" ]] || mkdir "$dldir/$today"
if cd "$dldir/$today"
then echo "working dir: $PWD"
	echo ---------------------------------------------------------------
else errmsg+=("could not change to today's directory")
	exit 1
fi
# download the dlfiles - silent, but show errors, with option -f: fail if e.g. no file
# -> loop over the dlfiles, look if they already exists and build the actual dllist
# -> for lookup replace .zip with .txt (after download all zip files are unzipped)
# -> check Last-Modified of allCountries.zip and alternateNamesV2.zip:
#		must be younger than yesterday - otherwise no new file was provided by geonames!
dllist=()
for i in "${dlfiles[@]}"
do	if ! [[ -f ${i/%.zip/.txt} ]]	# if the file has not been downloaded yet
	then dllist+=("$i")				# add to the dllist
		# now check Last-Modified of allCountries.zip and alternateNamesV2.zip
		if [[ $i == allCountries.zip || $i == alternateNamesV2.zip ]]
		then lastmod="$(curl -Is "$dlurl/$i" | sed -n 's/last-modified: //I p')"
			# check lastmod - if curl fails, rc of the pipe is still 0
			if [[ -n $lastmod ]]
			then # compare seconds of yesterday with seconds of lastmod
				(( $(date -d "$lastmod" "+%s") - $(date -d "$yesterday" "+%s") < 0 )) \
				&& errmsg+=("$i not up to date: Last_Modified ($lastmod) older than yesterday ($yesterday)")
			else errmsg+=("header of $i could not be downloaded")
			fi
		fi
	fi
done
[[ -z ${errmsg[0]} ]] || exit 1
# download and unzip if something is in the dllist
if [[ -n ${dllist[0]} ]]
then # seperate the dllist with commas (using IFS and [*] in a subshell) and download
	printf 'downloading from %s:\n' "$dlurl"
	printf '\t%s\n' "${dllist[@]}"
	curl -SORsf "$dlurl/{$(IFS=","; echo "${dllist[*]}")}"
	# if the files are not found, curl writes an error message to the log
	# now check if all files were downloaded
	for i in "${dllist[@]}"
	do [[ -f "$i" ]] || errmsg+=($'\t'"$i")
	done
	if [[ -n ${errmsg[0]} ]]
	then errmsg+=('the above file(s) could not be downloaded. load aborted, see curl error message')
		exit 1
	fi
	# unzip the zip files and remove the archives -> find exits 0 if nothing found
	find . -maxdepth 1 -name '*.zip' -type f -execdir unzip -qo {} ";" -delete || exit 1
else echo "No downloads from $dlurl necessary, all files already exist"
fi
#------------------------------------------------------------
# set and export the variables for psql, each containing a list of tables seperated by newline
# -> if loaddata is true there might be a problem, the process might die unrecognized
# -> if in this scenario the sollution is more psql calls, then calls must be split into upsert and delete!
#------------------------------------------------------------
export load_tbls update_tbls create_tbls
load_tbls="$(printf '%s\n' "${load_arr[@]}")"
update_tbls="$(printf '%s\n' "${update_arr[@]}")"
create_tbls="$(printf '%s\n' "${create_arr[@]}")"
# to boost performance drop the triggers of the materialized views
# or in case of a create drop the views - they will be created again in err_cleanup -> exit on error
if $run_views_sql
then if [[ -z ${create_arr[0]} ]]
	then # no create involved
		psql -v views="ALL" -v actions="disabletrigger" <"$views_sql" || exit
	else # create involved
		psql -v views="ALL" -v actions="drop" <"$views_sql" || exit
	fi
fi
# UPDATE/LOAD/CREATE geonames tables by calling psql with the sql script
psql <"$load_sql"  || exit	# the view action is undone in err_cleanup anyway
