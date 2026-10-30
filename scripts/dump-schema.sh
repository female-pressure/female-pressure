#!/bin/sh
# the server's app schema, as db/schema.sql holds it. runs on the server, fed
# over ssh by ./dev schema and deploy. the views left out serve the project
# docs, not the app
pg_dump -h localhost -U fp_admin -d fp_db_p --schema-only --no-owner --no-acl \
    --restrict-key=fp -e '*' -n fp_admin -n geo \
    -T fp_admin.db_functions -T fp_admin.db_tables -T fp_admin.db_types
