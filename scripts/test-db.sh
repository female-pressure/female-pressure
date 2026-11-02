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

# the seeds load with triggers off, so podcast_embed is built from the podcasts'
# texts, as the fresh-load statements in its table comment do
psql -d fp_test -q -v ON_ERROR_STOP=1 --single-transaction \
    -c "ALTER TABLE fp_admin.podcast_embed DISABLE TRIGGER update_podcast_embed" \
    -c "TRUNCATE fp_admin.podcast_embed" \
    -c "INSERT INTO fp_admin.podcast_embed (number, is_special, desc_link, cnt)
        SELECT number, is_special, ret_link, ret_cnt
          FROM fp_admin.podcasts JOIN fp_admin.get_embed_links(description) ON true" \
    -c "INSERT INTO fp_admin.podcast_embed (number, is_special, track_link, cnt)
        SELECT number, is_special, ret_link, ret_cnt
          FROM fp_admin.podcasts
          JOIN fp_admin.get_embed_links(array_to_string(tracklist, '<no such 🤪 tag>')) ON true" \
    -c "INSERT INTO fp_admin.podcast_embed (number, is_special, comment_link, cnt)
        SELECT number, is_special, ret_link, ret_cnt
          FROM fp_admin.podcasts JOIN fp_admin.get_embed_links(comment) ON true" \
    -c "ALTER TABLE fp_admin.podcast_embed ENABLE TRIGGER update_podcast_embed"

# what production fills by itself: the static links (loaded as deploy does) and
# the link check's sources
links=$(mktemp)
node scripts/extract-static-links.js > "$links"
psql -d fp_test -q -v ON_ERROR_STOP=1 \
    -c "\\copy fp_admin.staticlinks (link, file, cnt) from '$links'"
rm "$links"
PGDATABASE=fp_test node -e \
    'import("./deployment/scripts/linkcheck/db.ts").then((db) => db.refreshSources())'
members=$(psql -d fp_test -tAc "SELECT count(*) FROM fp_admin.members")
geo=$(psql -d fp_test -tAc "SELECT count(*) FROM geo.geo")
if [ "$members" -lt 20 ] || [ "$geo" -lt 100 ]
then echo "smoke check FAILED: members=$members geo=$geo" >&2
    exit 1
fi
psql -d fp_test -q -v ON_ERROR_STOP=1 -f scripts/validate-fks.sql

# every table needs rows: a new one fails here until extract-seed.sql seeds it or
# it joins this list
empty_ok="fp_admin.bookmarks fp_admin.db_deployments fp_admin.legacy_del fp_admin.linkcheck_changes fp_admin.log fp_admin.ml_requests
    fp_admin.sessions geo.admin1_help geo.hierarchy geo.lastupdate"
empty=$(psql -d fp_test -tA -v ON_ERROR_STOP=1 -c "
    SELECT n.nspname || '.' || c.relname
      FROM pg_class c
      JOIN pg_namespace n ON n.oid = c.relnamespace
     WHERE c.relkind IN ('r', 'p')
       AND n.nspname IN ('fp_admin', 'geo')
       AND query_to_xml(format('SELECT 1 FROM %I.%I LIMIT 1', n.nspname, c.relname),
                        false, true, '')::text = ''
     ORDER BY 1")
missing=
for t in $empty
do  case " $(echo $empty_ok) " in
        *" $t "*) ;;
        *) missing="$missing $t" ;;
    esac
done
if [ -n "$missing" ]
then echo "no seed data:$missing" >&2
    echo "seed it in scripts/extract-seed.sql, or add it to empty_ok in scripts/test-db.sh" >&2
    exit 1
fi
echo "fp_test ready: $members members, $geo geo rows"
