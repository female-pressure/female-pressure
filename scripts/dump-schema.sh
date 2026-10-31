#!/bin/sh
# the app schema of prod or stage (default prod), as db/schema.sql holds it.
# runs on the server, fed over ssh by ./dev schema and deploy; the connection
# comes from the environment's config. "local": the connection from the
# environment, for ./dev rehearse in the dev container. the views left out
# serve the project docs, not the app
case ${1:-prod} in
    # shellcheck source=/dev/null
    prod|stage) . "$HOME/${1:-prod}/config/env" ;;
    local) ;;
    *) echo "unknown environment: $1" >&2; exit 2 ;;
esac
pg_dump --schema-only --no-owner --no-acl \
    --restrict-key=fp -e '*' -n fp_admin -n geo \
    -T fp_admin.db_functions -T fp_admin.db_tables -T fp_admin.db_types
