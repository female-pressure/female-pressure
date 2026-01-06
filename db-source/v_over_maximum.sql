-- View: fp_admin.over_maximum
-- report of members exceeding the maximum count of records defined in table fp_admin.max_catalog

CREATE OR REPLACE VIEW fp_admin.over_maximum AS
 WITH a AS (
         SELECT n_1.member_id,
            n_1.name_type::text AS type,
            count(*) AS count,
            m.maximum,
            count(*) - m.maximum AS over_maximum
           FROM names n_1
             JOIN max_catalog m ON m.table_name = 'names'::text AND m.type = n_1.name_type::text
          GROUP BY n_1.member_id, n_1.name_type, m.maximum
         HAVING count(*) > m.maximum
        UNION ALL
         SELECT n_1.member_id,
            v.path[1] AS type,
            count(*) AS count,
            m.maximum,
            count(*) - m.maximum AS over_maximum
           FROM fieldsgenres_conn n_1
             JOIN fieldsgenres_v v USING (name)
             JOIN max_catalog m ON m.table_name = 'fieldsgenres_conn'::text AND m.type = v.path[1]
          GROUP BY n_1.member_id, (v.path[1]), m.maximum
         HAVING count(*) > m.maximum
        UNION ALL
         SELECT n_1.member_id,
            'cities'::text AS type,
            count(*) AS count,
            m.maximum,
            count(*) - m.maximum AS over_maximum
           FROM geo_conn n_1
             JOIN max_catalog m ON m.table_name = 'geo_conn'::text AND m.type = 'all'::text
          GROUP BY n_1.member_id, m.maximum
         HAVING count(*) > m.maximum
        ), b AS (
         SELECT a_1.member_id,
            sum(a_1.over_maximum) AS total_over_maximum
           FROM a a_1
          GROUP BY a_1.member_id
        ), c AS (
         SELECT names.member_id,
            names.name_type::text AS type,
            names.name_type::text AS sub_type,
            names.rank,
            COALESCE(names.name::text, names.web_link_sm) AS name
           FROM names
        UNION ALL
         SELECT n_1.member_id,
            v.path[1] AS type,
            COALESCE(s.sel_type, v.path[2]) AS sub_type,
            n_1.rank,
            n_1.name
           FROM fieldsgenres_conn n_1
             JOIN fieldsgenres_v v USING (name)
             LEFT JOIN ( SELECT n_2.member_id,
                    n_2.name,
                    '◎ '::text || n_2.name AS sel_type
                   FROM fieldsgenres_conn n_2
                     JOIN fieldsgenres_v USING (name)
                  WHERE n_2.name = fieldsgenres_v.path[2]) s ON s.member_id = n_1.member_id AND s.name = v.path[2]
        UNION ALL
         SELECT n_1.member_id,
            'cities'::text AS type,
            'cities'::text AS sub_type,
            n_1.rank,
            (g.name || ' '::text) || g.country
           FROM geo_conn n_1
             JOIN geo.geo_v g ON g.geo_id = n_1.geo_id
        )
 SELECT n.member_id,
    n.display_name,
    c.type,
    c.sub_type,
    string_agg(c.name, ', '::text ORDER BY c.rank) AS names,
    a.count,
    a.maximum,
    a.over_maximum,
    b.total_over_maximum
   FROM c
     JOIN a USING (member_id, type)
     JOIN b USING (member_id)
     JOIN ( SELECT names.member_id,
            names.name AS display_name
           FROM names
          WHERE names.name_type = 'display_name'::name_type) n USING (member_id)
  GROUP BY n.member_id, n.display_name, c.type, c.sub_type, a.count, a.maximum, a.over_maximum, b.total_over_maximum
  ORDER BY b.total_over_maximum DESC, n.member_id, a.over_maximum DESC, c.type, c.sub_type;
