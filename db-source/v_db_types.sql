-- View: fp_admin.db_types

CREATE OR REPLACE VIEW fp_admin.db_types AS
 SELECT concat((p.typnamespace)::regnamespace, '.', p.typname, ' - ',
        CASE p.typtype
            WHEN 'd'::"char" THEN (('DOMAIN, basetype '::text || (b.typname)::text) ||
            CASE
                WHEN (b.typname = ANY ('{char,varchar}'::name[])) THEN (('('::text || ((p.typtypmod - 4))::text) || ')'::text)
                ELSE ''::text
            END)
            WHEN 'e'::"char" THEN 'ENUM'::text
            ELSE '?'::text
        END) AS name,
    NULL::text AS enumlabel,
    NULL::text AS enumorder,
    (p.typnamespace)::regnamespace AS schema,
    p.typtype,
    p.typname,
    '-2'::integer AS sort
   FROM (pg_type p
     LEFT JOIN pg_type b ON ((p.typbasetype = b.oid)))
  WHERE ((((p.typnamespace)::regnamespace)::oid = ANY (ARRAY[('fp_admin'::regnamespace)::oid, ('geo'::regnamespace)::oid, ('mig'::regnamespace)::oid])) AND (p.typtype = ANY (ARRAY['d'::"char", 'e'::"char"])))
UNION ALL
 SELECT regexp_replace(regexp_replace(d.description, '<'::text, '&lt;'::text, 'g'::text), '>'::text, '&gt;'::text, 'g'::text) AS name,
    NULL::text AS enumlabel,
    NULL::text AS enumorder,
    (p.typnamespace)::regnamespace AS schema,
    p.typtype,
    p.typname,
    '-1'::integer AS sort
   FROM (pg_type p
     JOIN pg_description d ON ((d.objoid = p.oid)))
  WHERE ((((p.typnamespace)::regnamespace)::oid = ANY (ARRAY[('fp_admin'::regnamespace)::oid, ('geo'::regnamespace)::oid, ('mig'::regnamespace)::oid])) AND (p.typtype = ANY (ARRAY['d'::"char", 'e'::"char"])))
UNION ALL
 SELECT NULL::text AS name,
    'enumlabel'::text AS enumlabel,
    'enumorder'::text AS enumorder,
    (p.typnamespace)::regnamespace AS schema,
    p.typtype,
    p.typname,
    0 AS sort
   FROM pg_type p
  WHERE ((((p.typnamespace)::regnamespace)::oid = ANY (ARRAY[('fp_admin'::regnamespace)::oid, ('geo'::regnamespace)::oid, ('mig'::regnamespace)::oid])) AND (p.typtype = 'e'::"char"))
UNION ALL
 SELECT NULL::text AS name,
    e.enumlabel,
    (e.enumsortorder)::text AS enumorder,
    (p.typnamespace)::regnamespace AS schema,
    p.typtype,
    p.typname,
    (e.enumsortorder)::integer AS sort
   FROM (pg_type p
     JOIN pg_enum e ON ((e.enumtypid = p.oid)))
  WHERE ((((p.typnamespace)::regnamespace)::oid = ANY (ARRAY[('fp_admin'::regnamespace)::oid, ('geo'::regnamespace)::oid, ('mig'::regnamespace)::oid])) AND (p.typtype = 'e'::"char"))
UNION ALL
 SELECT c.conname AS name,
    regexp_replace(regexp_replace(pg_get_constraintdef(c.oid, true), '<'::text, '&lt;'::text, 'g'::text), '>'::text, '&gt;'::text, 'g'::text) AS enumlabel,
    NULL::text AS enumorder,
    (p.typnamespace)::regnamespace AS schema,
    p.typtype,
    p.typname,
    500 AS sort
   FROM (pg_type p
     JOIN pg_constraint c ON ((c.contypid = p.oid)))
  WHERE ((((p.typnamespace)::regnamespace)::oid = ANY (ARRAY[('fp_admin'::regnamespace)::oid, ('geo'::regnamespace)::oid, ('mig'::regnamespace)::oid])) AND (p.typtype = 'd'::"char"))
  ORDER BY 4, 5, 6, 7;
