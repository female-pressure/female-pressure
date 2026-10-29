#!/bin/sh
# recreates fp_test from db/schema.sql + db/seed/. used by ./dev test-db and ci
set -e

dropdb --if-exists fp_test
createdb fp_test
# as on the server
psql -d fp_test -q -c "ALTER DATABASE fp_test SET timezone TO 'Europe/Berlin'"
psql -d fp_test -q -v ON_ERROR_STOP=1 -f db/schema.sql
for f in db/seed/*.sql
do  echo "loading $f"
    psql -d fp_test -q -v ON_ERROR_STOP=1 -f "$f"
done
psql -d fp_test -q -v ON_ERROR_STOP=1 \
    -c "REFRESH MATERIALIZED VIEW fp_admin.fieldsgenres_v" \
    -c "REFRESH MATERIALIZED VIEW geo.altnames_en" \
    -c "REFRESH MATERIALIZED VIEW geo.geo_v"
members=$(psql -d fp_test -tAc "SELECT count(*) FROM fp_admin.members")
geo=$(psql -d fp_test -tAc "SELECT count(*) FROM geo.geo")
if [ "$members" -lt 20 ] || [ "$geo" -lt 100 ]
then echo "smoke check FAILED: members=$members geo=$geo" >&2
    exit 1
fi
psql -d fp_test -q -v ON_ERROR_STOP=1 -f scripts/validate-fks.sql
echo "fp_test ready: $members members, $geo geo rows"
