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
}

export interface TopTaxonomyMetric {
  name: string
  memberCount: number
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
         , COUNT(*) FILTER (WHERE admin_status::text = 'tech')::int AS admin_admins
         , COUNT(*) FILTER (WHERE admin_status::text = 'superadmin')::int AS superadmins
         , COUNT(*) FILTER (
             WHERE admin_status::text IN ('tech', 'approval', 'superadmin')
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

async function getAdminInfoMetrics(): Promise<AdminInfoMetrics> {
  const [
    queueMetrics,
    memberAdminMetrics,
    geoCountMetrics,
    topTaxonomyMetrics,
    topLocationMetrics,
  ] = await Promise.all([
    getQueueMetrics(),
    getMemberAdminMetrics(),
    getGeoCountMetrics(),
    getTopTaxonomyMetrics(),
    getTopLocationMetrics(),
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
  }
}

export { getAdminInfoMetrics }
