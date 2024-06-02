#!/usr/bin/env bash

# control the node server: start, restart, stop

# no pid file created, process is managed using pgrep, pkill
# called by monit, per default STDOUT and STDERR to logfile
#---------------------------------------------------------------
# PARAMETERS
#---------------------------------------------------------------
# parameter 1 mandatory
#   start   - starts process if no running process found,
#             exits 0 with error message if process found
#   restart - stops process (error message if nothing to stop)
#             and executes the start part
#   stop    - stops process if process active,
#             exits 0 with error message if process not found
#
# parameter 2 optional, to write STDOUT and STDERR to terminal
#   T		- writes to terminal AND logfile
#	Tonly	- writes to terminal only (except always-messages)
#			  useful for testing while monit is set to unmonitor
#---------------------------------------------------------------
# OUTPUT
#---------------------------------------------------------------
#	ONLY THE FUNCTIONS info(), error() and die() MUST BE USED!
#	depending on parameter T|Tonly they write also to terminal
#	those functions have a mandatory and an optional parameter:
#		1) mandatory: the message
#		2) optional: "always" -> the message always goes to logfile 
#---------------------------------------------------------------

set -e

ERROR=2

T_OUT="$2"  # set the optional parameter to a global variable

NODE="$HOME/usr/bin/node"
YARN="$HOME/.linuxbrew/bin/yarn"
APP_PATH="$HOME/public_html/test"
CURRENT_PATH="$APP_PATH/current"
NEXT_APP="$CURRENT_PATH/.next"

SECRETS="$HOME/config/secrets"
LOGDIR="$HOME/test/node_server"
LOGFILE="$LOGDIR/node-test-server.log"

main() {
    check_preconditions

    local command="$1"
    case $command in
        start)
            if pgrep -f "$SRV_CMD" >/dev/null
            then
                error "app not started, process found already running"
            else
                start
            fi
            ;;
        restart)
            if pkill -15 -f "$SRV_CMD"
            then
                start "re"
            else
                error "restart requested, but process not found - trying start"
                start
            fi
            ;;
        stop)
            if pkill -15 -f "$SRV_CMD"
            then
                info "node-test-server successfully stopped" always # always to logfile
            else
                error "no stop executed, process not found"
            fi
            ;;
        *)
            die "$(usage)"
            ;;
    esac
}

usage() {
    cat <<EOF
Usage ${0##*/} - Manage the female:pressure webapp server process.

    parameter 1 mandatory
        start   - starts process if process not found,
                  exits 0 with error message if process found
        restart	- stops process (error message if nothing to stop)
                  and executes the start part
        stop    - stops process if process active,
                  exits 0 with error message if process not found

    parameter 2 optional, to write STDOUT and STDERR to terminal
        T       - writes to terminal AND logfile
        Tonly   - writes to terminal only  (except always-messages)
                  useful for testing while monit is set to unmonitor
EOF
}

check_preconditions() {
    [[ -d "$NEXT_APP" ]] \
        || die "app in $NEXT_APP does not exist"
    [[ -x "$NODE" ]] \
        || die "the node program $NODE does not exist or is not executable"
    [[ -x "$YARN" ]] \
        || die "the package manager $YARN does not exist or is not executable"
    [[ -d "$LOGDIR" ]] \
        || die "the log directory $LOGDIR does not exist"
    [[ -f "$HOME/.pgpass" ]] \
        || die "postgres password file $HOME/.pgpass with connection credentials for test database fp_db_t does not exist"
    # -> stat parameter different: FreeBSD (macOS): -f %Lp    GNU coreutils (hetzner): -c %a
    [[ $(stat -c %a "$HOME/.pgpass") -eq 600 ]] \
        || die "password file $HOME/.pgpass needs permisson 600"
}

start() {
    # optional parameter for message in case of restart
    # export hostvariables for connection to test database fp_db_t,
    # including the defaults for host and port, overwriting any previously set defaults
    export PGUSER=fp_admin
    export PGDATABASE=fp_db_t
    export PGHOST=localhost
    export PGPORT=5432
    export PGOPTIONS="-c search_path=fp_admin"
    export NODE_ENV=production

    # source the secrets if they exist
    # shellcheck disable=SC1090
    [[ -f "$SECRETS" ]] && source "$SECRETS"

    # start the server in the background and append STDOUT and STDERR to logfile,
    # independent of parameter 2
    # instead of "$NODE" "$APP" $SRV_CMD works as well (no blanks in path), but only without quotes
    # decide whether we have deployed the next or the vue version of the app
    if [[ -d "$NEXT_APP" ]]
    then
        cd "$CURRENT_PATH" && "$YARN" run start &>>"$LOGFILE" &
    else
        die "app not found"
    fi
    info "node-test-server $1started with pid $!" always  # always to logfile
}

# colors - only for terminal output
neutral="\e[0m"
green="\e[32m"
info() {
    # $2: the info about the start|stop of the process must be written to the logfile anyway
    [[ "$T_OUT" != Tonly || $2 == always ]] && date "+%F_%T ${0##*/}  info : $1" &>>"$LOGFILE"
    # write to terminal without timestamp
    [[ "$T_OUT" == T* ]] && echo -e "${green}info : $1${neutral}"
}

red="\e[31m"
error() {
    # $2: the info about the start|stop of the process must be written to the logfile anyway
    [[ "$T_OUT" != Tonly || $2 == always ]] && date "+%F_%T ${0##*/}  error: $1" &>>"$LOGFILE"
    # write to terminal without timestamp
    [[ "$T_OUT" == T* ]] && echo -e "${red}error: $1${neutral}"
}

die() {
    local message="$1"
    error "$message"
    exit $ERROR
}

main "$1"
