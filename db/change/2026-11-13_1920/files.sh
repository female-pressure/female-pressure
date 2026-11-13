#!/bin/bash
# script to 
# 1) deploy the files from the sourcedir/timedir/files to their destination in prod
# 2) remove specified files in prod
#--------------------------------------------------------------------------
# deploy copies the timedir from /usr/home/femaly/stage/postgres to sourcedir
# -> the files must not be moved before deploy -> sourcedir = destination dir of deploy
# deploy checks: error if this script fails
#--------------------------------------------------------------------------
set -e	# exit on error
#--------------------------------------------------------------------------
sourcedir=/usr/home/femaly/prod/postgres/changes
timedir="$(basename "$(dirname "$(realpath "$0")")")"
filesdir="$sourcedir/$timedir/files"
# does filesdir exist?
[[ -d "$filesdir" ]]
# move the files
mv "$filesdir/geon.ddl.psql" /usr/home/femaly/prod/postgres/geo/sql
mv "$filesdir/views.psql" /usr/home/femaly/prod/postgres/geo/sql
mv "$filesdir/geonames.load.sh" /usr/home/femaly/prod/scripts
# remove
rm /usr/home/femaly/prod/postgres/fp_admin/over_maximum.sql
