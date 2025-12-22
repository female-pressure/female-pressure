-- View: fp_admin.db_tables

CREATE OR REPLACE VIEW fp_admin.db_tables AS
 SELECT (((((c.relnamespace)::regnamespace || '.'::text) || (c.relname)::text) || ' - '::text) ||
        CASE c.relkind
            WHEN 'r'::"char" THEN 'TABLE'::text
            WHEN 'v'::"char" THEN 'VIEW'::text
            WHEN 'm'::"char" THEN 'MATERIALIZED VIEW'::text
            ELSE '?'::text
        END) AS name,
    NULL::text AS not_null,
    NULL::text AS description,
    NULL::text AS data_type,
    NULL::text AS default_val,
    (c.relnamespace)::regnamespace AS schema,
    c.relname,
    c.oid,
    '-1'::integer AS sort
   FROM pg_class c
  WHERE ((((c.relnamespace)::regnamespace)::oid = ANY (ARRAY[('fp_admin'::regnamespace)::oid, ('geo'::regnamespace)::oid, ('mig'::regnamespace)::oid])) AND (c.relkind = ANY (ARRAY['r'::"char", 'v'::"char", 'm'::"char"])))
UNION ALL
 SELECT regexp_replace(regexp_replace(d.description, '<'::text, '&lt;'::text, 'g'::text), '>'::text, '&gt;'::text, 'g'::text) AS name,
    NULL::text AS not_null,
    NULL::text AS description,
    NULL::text AS data_type,
    NULL::text AS default_val,
    (c.relnamespace)::regnamespace AS schema,
    c.relname,
    c.oid,
    0 AS sort
   FROM (pg_description d
     JOIN pg_class c ON (((c.oid = d.objoid) AND (d.objsubid = 0))))
  WHERE ((((c.relnamespace)::regnamespace)::oid = ANY (ARRAY[('fp_admin'::regnamespace)::oid, ('geo'::regnamespace)::oid, ('mig'::regnamespace)::oid])) AND (c.relkind = ANY (ARRAY['r'::"char", 'v'::"char", 'm'::"char"])))
UNION ALL
 SELECT a.attname AS name,
        CASE a.attnotnull
            WHEN true THEN 'YES'::text
            WHEN false THEN NULL::text
            ELSE NULL::text
        END AS not_null,
    regexp_replace(regexp_replace(d.description, '<'::text, '&lt;'::text, 'g'::text), '>'::text, '&gt;'::text, 'g'::text) AS description,
    ((a.atttypid)::regtype ||
        CASE
            WHEN (a.atttypid = ANY ('{18,1043}'::oid[])) THEN (('('::text || (a.atttypmod - 4)) || ')'::text)
            ELSE ''::text
        END) AS data_type,
    pg_get_expr(f.adbin, f.adrelid) AS default_val,
    (c.relnamespace)::regnamespace AS schema,
    c.relname,
    c.oid,
    a.attnum AS sort
   FROM (((pg_class c
     JOIN pg_attribute a ON ((a.attrelid = c.oid)))
     LEFT JOIN pg_attrdef f ON (((f.adrelid = a.attrelid) AND (f.adnum = a.attnum))))
     LEFT JOIN pg_description d ON (((d.objoid = c.oid) AND (d.objsubid = a.attnum))))
  WHERE ((a.attnum > 0) AND (a.attisdropped = false) AND (((c.relnamespace)::regnamespace)::oid = ANY (ARRAY[('fp_admin'::regnamespace)::oid, ('geo'::regnamespace)::oid, ('mig'::regnamespace)::oid])) AND (c.relkind = ANY (ARRAY['r'::"char", 'v'::"char", 'm'::"char"])))
  ORDER BY 6, 7, 8, 9;
