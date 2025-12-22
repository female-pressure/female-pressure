-- View: fp_admin.db_functions
-- for db_functions_html.psql which is to be called by maintenance.sh

CREATE OR REPLACE VIEW fp_admin.db_functions AS
 SELECT (((p.pronamespace::regnamespace || '.'::text) || p.proname::text) || ' RETURNS '::text) || p.prorettype::regtype AS name,
    p.pronamespace::regnamespace AS schema,
    p.proname,
    p.oid,
    1 AS sort
   FROM pg_proc p
  WHERE (p.pronamespace::regnamespace::oid = ANY (ARRAY['fp_admin'::regnamespace::oid, 'geo'::regnamespace::oid, 'mig'::regnamespace::oid])) AND (EXISTS ( SELECT
           FROM pg_description
          WHERE pg_description.objoid = p.oid))
UNION ALL
 SELECT d.description AS name,
    p.pronamespace::regnamespace AS schema,
    p.proname,
    d.objoid AS oid,
    2 AS sort
   FROM pg_description d
     JOIN pg_proc p ON p.oid = d.objoid
  WHERE p.pronamespace::regnamespace::oid = ANY (ARRAY['fp_admin'::regnamespace::oid, 'geo'::regnamespace::oid, 'mig'::regnamespace::oid])
  ORDER BY 2, 3, 4, 5;
