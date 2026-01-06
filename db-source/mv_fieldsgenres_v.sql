-- Materialized View: fp_admin.fieldsgenres_v
-- view on base table for work fields and music genres, including the hierarchy path

CREATE MATERIALIZED VIEW fp_admin.fieldsgenres_v AS
 WITH RECURSIVE fieldsgenres_r AS (
         SELECT s.name,
            s.parent,
            s.connectable,
            ARRAY[s.name] AS path
           FROM fieldsgenres s
          WHERE s.parent IS NULL
        UNION ALL
         SELECT s.name,
            s.parent,
            s.connectable,
            array_append(r.path, s.name) AS array_append
           FROM fieldsgenres_r r
             JOIN fieldsgenres s ON s.parent = r.name
        )
 SELECT fieldsgenres_r.name,
    fieldsgenres_r.parent,
    fieldsgenres_r.connectable,
    fieldsgenres_r.path
   FROM fieldsgenres_r;
