import { runQuery } from "../db"
import { AdminMemberRow } from "@/interfaces/AdminMemberRow"

async function fetchSingleMembers(): Promise<AdminMemberRow[]> {
  const query = `
    SELECT m.member_id
         , NULLIF(CONCAT_WS(' ', m.first_name, m.last_name), '') AS name
         , n.display_name
         , m.slug AS profile_slug
         , m.nickname
         , g.city
         , g.country
         , m.member_status
         , m.admin_status
         , m.invited
         , m.year_deceased
         , m.comment
         , m.email
         , m.phone
         , m.pronouns
         , COALESCE(g.locations, '[]'::json) AS locations
         , COALESCE(g.geo_ids, '[]'::json) AS location_geo_ids
         , COALESCE(g.country_codes, '[]'::json) AS location_country_codes
         , COALESCE(g.continent_codes, '[]'::json) AS location_continent_codes
         , COALESCE(wm.workfields, '[]'::json) AS workfields
         , COALESCE(wm.musicgenres, '[]'::json) AS musicgenres
         , COALESCE(n.other_names, '[]'::json) AS other_names
         , locker.name AS locked_by
         , locker.member_id AS locked_by_id
    FROM members m
    LEFT JOIN (
        SELECT member_id
            , STRING_AGG(name, ',')
                FILTER (WHERE name_type = 'display_name') AS display_name
            , JSON_AGG(name ORDER BY name)
                FILTER (WHERE name_type = ANY('{alias, band, affiliation, booking_contact}')
                        ) AS other_names
        FROM names
        GROUP BY member_id
    ) n ON n.member_id = m.member_id
    LEFT JOIN (
        SELECT c.member_id
            , STRING_AGG(g.name, ',') FILTER (WHERE c.rank = 1) AS city
            , STRING_AGG(g.country, ',') FILTER (WHERE c.rank = 1) AS country
            , JSON_AGG(g.name || ' – ' || g.country ORDER BY c.rank) AS locations
            , JSON_AGG(g.geo_id::text ORDER BY c.rank) AS geo_ids
            , JSON_AGG(DISTINCT g.iso2) AS country_codes
            , JSON_AGG(DISTINCT g.cont_code) AS continent_codes
        FROM geo_conn c
        JOIN geo.geo_v g ON g.geo_id = c.geo_id
        GROUP BY c.member_id
    ) g ON g.member_id = m.member_id
    LEFT JOIN (
        SELECT c.member_id
            , JSON_AGG(c.name ORDER BY c.rank)
                FILTER (WHERE f.path[1] = 'work field') AS workfields
            , JSON_AGG(c.name ORDER BY c.rank)
                FILTER (WHERE f.path[1] = 'music genre') AS musicgenres
        FROM fieldsgenres_conn c
        JOIN fieldsgenres_v f ON f.name = c.name
        GROUP BY c.member_id
    ) wm ON wm.member_id = m.member_id
    LEFT JOIN names locker
        ON locker.member_id = m.admin_id
        AND locker.name_type = 'display_name'
        AND m.locked_until > current_timestamp
    ORDER BY m.member_id DESC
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
