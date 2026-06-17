import { runQuery } from "../db"
import { AdminMemberRow } from "@/interfaces/AdminMemberRow"

async function fetchSingleMembers(): Promise<AdminMemberRow[]> {
  const query = `
    SELECT m.member_id
         , NULLIF(CONCAT_WS(' ', m.first_name, m.last_name), '') AS name
         , n.name                             AS display_name
         , m.slug                             AS profile_slug
         , m.nickname
         , primary_location.city
         , primary_location.country
         , m.member_status
         , m.admin_status
         , m.year_deceased
         , m.comment
         , m.email
         , m.phone
         , COALESCE(g.locations, '[]'::json) AS locations
         , COALESCE(g.geo_ids, '[]'::json) AS location_geo_ids
         , COALESCE(g.country_codes, '[]'::json) AS location_country_codes
         , COALESCE(g.continent_codes, '[]'::json) AS location_continent_codes
         , COALESCE(w.workfields, '[]'::json) AS workfields
         , COALESCE(mg.musicgenres, '[]'::json) AS musicgenres
         , COALESCE(alt.names, '[]'::json) AS other_names
         , locker.name AS locked_by
    FROM members m
    LEFT JOIN names n
       ON n.member_id = m.member_id
       AND n.name_type = 'display_name'
    LEFT JOIN (
        SELECT gc.member_id
            , LOWER(g.name) AS city
            , LOWER(g.country) AS country
        FROM geo_conn gc
        JOIN geo.geo_v g ON g.geo_id = gc.geo_id
        WHERE gc.rank = 1
    ) primary_location ON primary_location.member_id = m.member_id
    LEFT JOIN (
        SELECT gc.member_id
            , JSON_AGG(LOWER(g.name || ' – ' || g.country)
                        ORDER BY gc.rank, g.name) AS locations
            , JSON_AGG(g.geo_id::text ORDER BY gc.rank, g.name) AS geo_ids
            , JSON_AGG(DISTINCT g.iso2) AS country_codes
            , JSON_AGG(DISTINCT g.cont_code) AS continent_codes
        FROM geo_conn gc
        JOIN geo.geo_v g ON g.geo_id = gc.geo_id
        GROUP BY gc.member_id
    ) g on g.member_id = m.member_id
    LEFT JOIN (
        SELECT c.member_id
            , JSON_AGG(c.name ORDER BY c.name) AS workfields
        FROM fieldsgenres_conn c
        JOIN fieldsgenres_v f ON f.name = c.name
        WHERE f.path[1] = 'work field'
        GROUP BY c.member_id
    ) w ON w.member_id = m.member_id
    LEFT JOIN (
        SELECT c.member_id
            , JSON_AGG(c.name ORDER BY c.name) AS musicgenres
        FROM fieldsgenres_conn c
        JOIN fieldsgenres_v f ON f.name = c.name
        WHERE f.path[1] = 'music genre'
        GROUP BY c.member_id
    ) mg ON mg.member_id = m.member_id
    LEFT JOIN (
        SELECT an.member_id
            , JSON_AGG(an.name ORDER BY an.name) AS names
        FROM names an
        WHERE an.name_type IN ('alias', 'band', 'affiliation', 'booking_contact')
        GROUP BY an.member_id
    ) alt ON alt.member_id = m.member_id
    LEFT JOIN names locker
        ON locker.member_id = m.admin_id
        AND locker.name_type = 'display_name'
        AND m.locked IS NOT NULL
        AND m.locked > current_timestamp - (
              SELECT interval::interval
                FROM max_catalog
               WHERE table_name = 'members'
                 AND type = 'locked'
            )
    ORDER BY n.name NULLS LAST, m.member_id
  `
  return await runQuery<AdminMemberRow>(query)
}

async function getMemberStatuses(): Promise<{
  member: string[]
  admin: string[]
}> {
  const query = `
    SELECT enum_range(NULL::member_status)::text[] AS member
         , enum_range(NULL::admin_status)::text[] AS admin
  `
  const rows = await runQuery<{ member: string[]; admin: string[] }>(query)
  return rows[0]
}

export { fetchSingleMembers, getMemberStatuses }
