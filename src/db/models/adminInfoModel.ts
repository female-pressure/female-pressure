import { fetchOne, runQuery } from "../db"

export interface AdminInfoMetrics {
  pendingJoinRequests: number
  pendingMailingListRequests: number
  approvedMembersWithoutAccount: number
  totalMembers: number
  approvalAdmins: number
  adminAdmins: number
  superadmins: number
  totalAdmins: number
  continents: number
  countries: number
  cities: number
  deceasedMembers: number
  topWorkFields: TopTaxonomyMetric[]
  topMusicGenres: TopTaxonomyMetric[]
  countriesWithMostMembers: TopTaxonomyMetric[]
  citiesWithMostMembers: TopTaxonomyMetric[]
  joinRequestsByMonth: JoinRequestsPoint[]
  joinRequestsByDay: JoinRequestsPoint[]
}

export interface TopTaxonomyMetric {
  name: string
  memberCount: number
}

export interface JoinRequestsPoint {
  label: string
  count: number
}

export interface AdminRow {
  member_id: number
  greeting: string | null
  display_name: string | null
  profile_slug: string | null
  admin_status: string
  email: string | null
  web_link: string | null
  phone: string | null
  locations: string[]
}

interface QueueMetricsRow {
  pending_join_requests: number
  pending_mailing_list_requests: number
  approved_members_without_account: number
}

interface MemberAdminMetricsRow {
  total_members: number
  approval_admins: number
  admin_admins: number
  superadmins: number
  total_admins: number
  deceased_members: number
}

interface GeoCountMetricsRow {
  continents: number
  countries: number
  cities: number
}

interface TopTaxonomyMetricsRow {
  top_work_fields: TopTaxonomyMetric[]
  top_music_genres: TopTaxonomyMetric[]
}

interface TopLocationMetricsRow {
  countries_with_most_members: TopTaxonomyMetric[]
  cities_with_most_members: TopTaxonomyMetric[]
}

interface JoinRequestTrendMetricsRow {
  join_requests: JoinRequestsPoint[]
}

async function queryOne<T>(query: string): Promise<T> {
  const result = await runQuery<T>(query)
  const row = await fetchOne(result)
  if (row === null) {
    throw new Error("Failed to fetch admin info metrics")
  }
  return row
}

const getQueueMetrics = async (): Promise<QueueMetricsRow> => {
  const query = `
    SELECT (
             SELECT COUNT(*)::int
               FROM members m
              WHERE m.member_status = 'applicant'
                AND m.email_verified IS NOT NULL
           ) AS pending_join_requests
         , (
             SELECT COUNT(*)::int
               FROM ml_requests
           ) AS pending_mailing_list_requests
         , (
             SELECT COUNT(*)::int
               FROM members m
              WHERE m.member_status = 'approved'
                AND m.email_verified IS NOT NULL
                AND m.pw_hash IS NULL
           ) AS approved_members_without_account
  `
  return queryOne<QueueMetricsRow>(query)
}

const getMemberAdminMetrics = async (): Promise<MemberAdminMetricsRow> => {
  const query = `
    WITH active_members AS (
      SELECT m.member_id
           , m.admin_status
           , m.year_deceased
        FROM members m
       WHERE m.member_status > 'applicant'
    )
    SELECT COUNT(*)::int AS total_members
         , COUNT(*) FILTER (WHERE admin_status::text = 'approval')::int AS approval_admins
         , COUNT(*) FILTER (WHERE admin_status::text = 'admin')::int AS admin_admins
         , COUNT(*) FILTER (WHERE admin_status::text = 'superadmin')::int AS superadmins
         , COUNT(*) FILTER (
             WHERE admin_status::text IN ('approval', 'admin', 'superadmin')
           )::int AS total_admins
         , COUNT(*) FILTER (WHERE year_deceased IS NOT NULL)::int AS deceased_members
      FROM active_members
  `
  return queryOne<MemberAdminMetricsRow>(query)
}

const getGeoCountMetrics = async (): Promise<GeoCountMetricsRow> => {
  const query = `
    WITH active_members AS (
      SELECT m.member_id
        FROM members m
       WHERE m.member_status > 'applicant'
    ),
    member_locations AS (
      SELECT DISTINCT gc.member_id
           , LOWER(g.continent) AS continent
           , LOWER(g.country) AS country
           , LOWER(g.name) AS city
        FROM geo_conn gc
        JOIN geo.geo_v g ON g.geo_id = gc.geo_id
        JOIN active_members am ON am.member_id = gc.member_id
    )
    SELECT COUNT(DISTINCT continent)::int AS continents
         , COUNT(DISTINCT country)::int AS countries
         , COUNT(DISTINCT city)::int AS cities
      FROM member_locations
  `
  return queryOne<GeoCountMetricsRow>(query)
}

const getTopTaxonomyMetrics = async (): Promise<TopTaxonomyMetricsRow> => {
  const query = `
    WITH active_members AS (
      SELECT m.member_id
        FROM members m
       WHERE m.member_status > 'applicant'
    ),
    work_field_counts AS (
      SELECT LOWER(c.name) AS name
           , COUNT(DISTINCT c.member_id)::int AS member_count
        FROM fieldsgenres_conn c
        JOIN fieldsgenres_v f ON f.name = c.name
        JOIN active_members am ON am.member_id = c.member_id
       WHERE f.path[1] = 'work field'
    GROUP BY LOWER(c.name)
    ORDER BY member_count DESC, LOWER(c.name)
       LIMIT 3
    ),
    music_genre_counts AS (
      SELECT LOWER(c.name) AS name
           , COUNT(DISTINCT c.member_id)::int AS member_count
        FROM fieldsgenres_conn c
        JOIN fieldsgenres_v f ON f.name = c.name
        JOIN active_members am ON am.member_id = c.member_id
       WHERE f.path[1] = 'music genre'
    GROUP BY LOWER(c.name)
    ORDER BY member_count DESC, LOWER(c.name)
       LIMIT 3
    )
    SELECT COALESCE(
             (
               SELECT JSONB_AGG(
                        JSONB_BUILD_OBJECT(
                          'name', wfc.name,
                          'memberCount', wfc.member_count
                        )
                        ORDER BY wfc.member_count DESC, wfc.name
                      )
                 FROM work_field_counts wfc
             ),
             '[]'::jsonb
           ) AS top_work_fields
         , COALESCE(
             (
               SELECT JSONB_AGG(
                        JSONB_BUILD_OBJECT(
                          'name', mgc.name,
                          'memberCount', mgc.member_count
                        )
                        ORDER BY mgc.member_count DESC, mgc.name
                      )
                 FROM music_genre_counts mgc
             ),
             '[]'::jsonb
           ) AS top_music_genres
  `
  return queryOne<TopTaxonomyMetricsRow>(query)
}

const getTopLocationMetrics = async (): Promise<TopLocationMetricsRow> => {
  const query = `
    WITH active_members AS (
      SELECT m.member_id
        FROM members m
       WHERE m.member_status > 'applicant'
    ),
    member_locations AS (
      SELECT DISTINCT gc.member_id
           , LOWER(g.country) AS country
           , LOWER(g.name) AS city
        FROM geo_conn gc
        JOIN geo.geo_v g ON g.geo_id = gc.geo_id
        JOIN active_members am ON am.member_id = gc.member_id
    ),
    country_member_counts AS (
      SELECT ml.country AS name
           , COUNT(DISTINCT ml.member_id)::int AS member_count
        FROM member_locations ml
    GROUP BY ml.country
    ORDER BY member_count DESC, ml.country
       LIMIT 3
    ),
    city_member_counts AS (
      SELECT ml.city AS name
           , COUNT(DISTINCT ml.member_id)::int AS member_count
        FROM member_locations ml
    GROUP BY ml.city
    ORDER BY member_count DESC, ml.city
       LIMIT 3
    )
    SELECT COALESCE(
             (
               SELECT JSONB_AGG(
                        JSONB_BUILD_OBJECT(
                          'name', cmc.name,
                          'memberCount', cmc.member_count
                        )
                        ORDER BY cmc.member_count DESC, cmc.name
                      )
                 FROM country_member_counts cmc
             ),
             '[]'::jsonb
           ) AS countries_with_most_members
         , COALESCE(
             (
               SELECT JSONB_AGG(
                        JSONB_BUILD_OBJECT(
                          'name', cmc.name,
                          'memberCount', cmc.member_count
                        )
                        ORDER BY cmc.member_count DESC, cmc.name
                      )
                 FROM city_member_counts cmc
             ),
             '[]'::jsonb
           ) AS cities_with_most_members
  `
  return queryOne<TopLocationMetricsRow>(query)
}

const getJoinRequestMonthlyTrend = async (): Promise<JoinRequestsPoint[]> => {
  const query = `
    WITH month_buckets AS (
      SELECT DATE_TRUNC('month', current_timestamp) - (n * interval '1 month') AS bucket_start
        FROM generate_series(11, 0, -1) AS g(n)
    ),
    month_counts AS (
      SELECT mb.bucket_start
           , EXTRACT(MONTH FROM mb.bucket_start)::int AS month_index
           , COUNT(m.member_id)::int AS join_requests
        FROM month_buckets mb
   LEFT JOIN members m
          ON m.join_motive IS NOT NULL
         AND m.created >= mb.bucket_start
         AND m.created < mb.bucket_start + interval '1 month'
    GROUP BY mb.bucket_start
    ORDER BY mb.bucket_start
    )
    SELECT COALESCE(
             (
               SELECT JSONB_AGG(
                        JSONB_BUILD_OBJECT(
                          'label', mc.month_index::text,
                          'count', mc.join_requests
                        )
                        ORDER BY mc.bucket_start DESC
                      )
                 FROM month_counts mc
             ),
             '[]'::jsonb
           ) AS join_requests
  `
  const result = await queryOne<JoinRequestTrendMetricsRow>(query)
  return result.join_requests
}

const getJoinRequestDailyTrend = async (): Promise<JoinRequestsPoint[]> => {
  const query = `
    WITH day_buckets AS (
      SELECT DATE_TRUNC('day', current_timestamp) - (n * interval '1 day') AS bucket_start
        FROM generate_series(6, 0, -1) AS g(n)
    ),
    day_counts AS (
      SELECT db.bucket_start
           , EXTRACT(ISODOW FROM db.bucket_start)::int AS day_index
           , COUNT(m.member_id)::int AS join_requests
        FROM day_buckets db
   LEFT JOIN members m
          ON m.join_motive IS NOT NULL
         AND m.created >= db.bucket_start
         AND m.created < db.bucket_start + interval '1 day'
    GROUP BY db.bucket_start
    ORDER BY db.bucket_start
    )
    SELECT COALESCE(
             (
               SELECT JSONB_AGG(
                        JSONB_BUILD_OBJECT(
                          'label', dc.day_index::text,
                          'count', dc.join_requests
                        )
                        ORDER BY dc.bucket_start DESC
                      )
                 FROM day_counts dc
             ),
             '[]'::jsonb
           ) AS join_requests
  `
  const result = await queryOne<JoinRequestTrendMetricsRow>(query)
  return result.join_requests
}

async function getAdminInfoMetrics(): Promise<AdminInfoMetrics> {
  const [
    queueMetrics,
    memberAdminMetrics,
    geoCountMetrics,
    topTaxonomyMetrics,
    topLocationMetrics,
    joinRequestsByMonth,
    joinRequestsByDay,
  ] = await Promise.all([
    getQueueMetrics(),
    getMemberAdminMetrics(),
    getGeoCountMetrics(),
    getTopTaxonomyMetrics(),
    getTopLocationMetrics(),
    getJoinRequestMonthlyTrend(),
    getJoinRequestDailyTrend(),
  ])

  return {
    pendingJoinRequests: queueMetrics.pending_join_requests,
    pendingMailingListRequests: queueMetrics.pending_mailing_list_requests,
    approvedMembersWithoutAccount:
      queueMetrics.approved_members_without_account,
    totalMembers: memberAdminMetrics.total_members,
    approvalAdmins: memberAdminMetrics.approval_admins,
    adminAdmins: memberAdminMetrics.admin_admins,
    superadmins: memberAdminMetrics.superadmins,
    totalAdmins: memberAdminMetrics.total_admins,
    continents: geoCountMetrics.continents,
    countries: geoCountMetrics.countries,
    cities: geoCountMetrics.cities,
    deceasedMembers: memberAdminMetrics.deceased_members,
    topWorkFields: topTaxonomyMetrics.top_work_fields,
    topMusicGenres: topTaxonomyMetrics.top_music_genres,
    countriesWithMostMembers: topLocationMetrics.countries_with_most_members,
    citiesWithMostMembers: topLocationMetrics.cities_with_most_members,
    joinRequestsByMonth,
    joinRequestsByDay,
  }
}

async function fetchAdminsByRole(roles: string[] = []): Promise<AdminRow[]> {
  const whereAdminStatus =
    roles.length > 0
      ? `AND m.admin_status::text = ANY(ARRAY[${roles.map((r) => `'${r}'`).join(", ")}])`
      : `AND m.admin_status::text IN ('approval', 'admin', 'superadmin')`

  const query = `
    SELECT m.member_id
     , COALESCE(m.nickname, m.first_name) AS greeting
     , n.name                             AS display_name
     , m.slug                             AS profile_slug
     , m.admin_status::text               AS admin_status
     , m.email
     , (
           SELECT n2.web_link
             FROM names n2
            WHERE n2.member_id = m.member_id
              AND n2.name_type IN ('link', 'display_name')
              AND n2.web_link IS NOT NULL
         ORDER BY n2.name_type, n2.rank, n2.name
            LIMIT 1
       )                                  AS web_link
     , m.phone
     , (
    SELECT JSON_AGG(
             LOWER(g.name) || ' – ' || LOWER(g.country)
             ORDER BY gc.rank, g.name
           )
      FROM geo_conn gc
      JOIN geo.geo_v g ON g.geo_id = gc.geo_id
     WHERE gc.member_id = m.member_id
  )                                  AS locations
  FROM members m
  JOIN names n
       ON n.member_id = m.member_id
       AND n.name_type = 'display_name'::name_type
 WHERE m.member_status > 'applicant'
   ${whereAdminStatus}
ORDER BY LOWER(n.name) ASC
  `
  return await runQuery<AdminRow>(query)
}

export { getAdminInfoMetrics, fetchAdminsByRole }
