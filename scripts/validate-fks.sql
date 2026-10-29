-- Re-validate every FOREIGN KEY in fp_admin/geo by scanning for orphans.
-- Needed because seed data loads under session_replication_role = replica,
-- which skips FK enforcement. Fails (nonzero psql exit) if any FK is violated.
\set ON_ERROR_STOP on

DO $$
DECLARE
    con record;
    child_cols text;
    parent_cols text;
    not_null_cond text;
    orphans bigint;
    failures text := '';
BEGIN
    FOR con IN
        SELECT c.oid,
               c.conname,
               c.conrelid         AS oid_child,
               c.confrelid        AS oid_parent,
               c.conrelid::regclass  AS child,
               c.confrelid::regclass AS parent,
               c.conkey,
               c.confkey
          FROM pg_constraint c
          JOIN pg_namespace n ON n.oid = c.connamespace
         WHERE c.contype = 'f'
           AND n.nspname IN ('fp_admin', 'geo')
    LOOP
        SELECT string_agg(format('c.%I', a.attname), ', ' ORDER BY x.ord),
               string_agg(format('c.%I IS NOT NULL', a.attname), ' AND ' ORDER BY x.ord)
          INTO child_cols, not_null_cond
          FROM unnest(con.conkey) WITH ORDINALITY AS x(attnum, ord)
          JOIN pg_attribute a ON a.attrelid = con.oid_child
                             AND a.attnum = x.attnum;

        SELECT string_agg(format('p.%I', a.attname), ', ' ORDER BY x.ord)
          INTO parent_cols
          FROM unnest(con.confkey) WITH ORDINALITY AS x(attnum, ord)
          JOIN pg_attribute a ON a.attrelid = con.oid_parent
                             AND a.attnum = x.attnum;

        EXECUTE format(
            'SELECT count(*) FROM %s c WHERE %s AND NOT EXISTS (SELECT 1 FROM %s p WHERE (%s) = (%s))',
            con.child, not_null_cond, con.parent, parent_cols, child_cols
        ) INTO orphans;

        IF orphans > 0 THEN
            failures := failures || format('%s: %s orphan row(s) in %s -> %s%s',
                con.conname, orphans, con.child, con.parent, E'\n');
        END IF;
    END LOOP;

    IF failures <> '' THEN
        RAISE EXCEPTION E'FK validation failed:\n%', failures;
    ELSE
        RAISE NOTICE 'FK validation passed: all foreign keys satisfied';
    END IF;
END $$;
