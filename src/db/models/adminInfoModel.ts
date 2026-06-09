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
  joinRequestsByMonth: number[]
  joinRequestsByDay: number[]
  deletedProfilesByMonth: number[]
  deletedProfilesByDay: number[]
  trendSeries: TrendSeriesPoint[]
}

export interface TopTaxonomyMetric {
  name: string
  memberCount: number
}

export interface TrendPoint {
  label: string
  count: number
}

export interface TrendSeriesPoint {
  date: number
  account_created: number
  account_deleted: number
}

export interface AdminRow {
  member_id: number
  greeting: string
  display_name: string | null
  profile_slug: string | null
  admin_status: string
  email: string | null
  phone: string | null
  locations: string[]
}

export interface AdminMemberRow {
  member_id: number
  name: string | null
  display_name: string | null
  profile_slug: string | null
  city: string | null
  country: string | null
  member_status: string
  admin_status: string | null
  comment: string | null
  email: string | null
  phone: string | null
  locations: string[]
  location_geo_ids: string[]
  location_country_codes: string[]
  location_continent_codes: string[]
  workfields: string[]
  musicgenres: string[]
}

export interface DeceasedMemberRow {
  member_id: number
  name: string | null
  display_name: string | null
  profile_slug: string | null
  city: string | null
  country: string | null
  year_deceased: number | null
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

interface TrendCountsRow {
  counts: number[]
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
    SELECT count(*) filter (WHERE member_status = 'applicant'
                            AND email is not null) AS pending_join_requests
        , (SELECT count(*) - count(done) FROM ml_requests) AS pending_mailing_list_requests
        , count(*) filter (WHERE member_status = 'approved') AS approved_members_without_account
    FROM members
  `
  return queryOne<QueueMetricsRow>(query)
}

const getMemberAdminMetrics = async (): Promise<MemberAdminMetricsRow> => {
  const query = `
    SELECT count(*) filter (WHERE member_status >= 'member') AS total_members
        , count(*) filter (WHERE admin_status = 'approval') AS approval_admins
        , count(*) filter (WHERE admin_status = 'admin') AS admin_admins
        , count(*) filter (WHERE admin_status = 'superadmin') AS superadmins
        , count(admin_status) AS total_admins
        , count(*) filter (WHERE member_status = 'deceased_member') AS deceased_members
    FROM members
  `
  return queryOne<MemberAdminMetricsRow>(query)
}

const getGeoCountMetrics = async (): Promise<GeoCountMetricsRow> => {
  const query = `
    SELECT count(DISTINCT g.continent) AS continents
         , count(DISTINCT g.country) AS countries
         , count(DISTINCT g.name) AS cities
    FROM geo_conn c
    JOIN members m using(member_id)
    JOIN geo.geo_v g using(geo_id)
    WHERE m.member_status >= 'member'
  `
  return queryOne<GeoCountMetricsRow>(query)
}

const getTopTaxonomyMetrics = async (): Promise<TopTaxonomyMetricsRow> => {
  const query = `
    WITH a AS (
        SELECT f.path[1] AS f_type
            , name
            , count(*)
            , row_number() OVER (partition BY f.path[1] ORDER BY count(*) DESC)
        FROM fieldsgenres_conn c
        JOIN fieldsgenres_v f using(name)
        JOIN members m USING (member_id)
        WHERE m.member_status >= 'member'
        GROUP BY f.path[1], name
    ), b AS (
        SELECT jsonb_object_agg(f_name, x.jsonb_agg) AS obj
        FROM (
            SELECT 'top_' || replace(f_type, ' ', '_') || 's' AS f_name
                , jsonb_agg(jsonb_build_object('name',name, 'memberCount', count))
            FROM a
            WHERE row_number < 4
            GROUP BY f_name
        ) x
    )
    SELECT obj -> 'top_work_fields' AS top_work_fields
        , obj -> 'top_music_genres' AS top_music_genres
    FROM b
  `
  return queryOne<TopTaxonomyMetricsRow>(query)
}

const getTopLocationMetrics = async (): Promise<TopLocationMetricsRow> => {
  const query = `
    WITH co AS (
        SELECT jsonb_agg(
                    jsonb_build_object('name', x.country,
                                        'memberCount', x.count)
                )
        FROM (
            SELECT lower(g.country) AS country
                , count(DISTINCT m.member_id)
            FROM geo_conn c
            JOIN geo.geo_v g using(geo_id)
            JOIN members m using(member_id)
            WHERE m.member_status  >= 'member'
            GROUP BY g.country
            ORDER BY count(DISTINCT m.member_id) DESC
            LIMIT 3
        ) x
    ), ci AS (
        SELECT jsonb_agg(
                    jsonb_build_object('name', lower(g.name || ' - ' || g.country),
                                        'memberCount', x.count)
                )
        FROM (
            SELECT c.geo_id
                , count(DISTINCT m.member_id)
            FROM geo_conn c
            JOIN members m using(member_id)
            WHERE m.member_status  >= 'member'
            GROUP BY c.geo_id
            ORDER BY count(DISTINCT m.member_id) DESC
            LIMIT 3
        ) x
        JOIN geo.geo_v g using(geo_id)
    )
    SELECT (SELECT co.* FROM co) AS countries_with_most_members
        , (SELECT ci.* FROM ci) AS cities_with_most_members
  `
  return queryOne<TopLocationMetricsRow>(query)
}

const getJoinRequestMonthlyTrend = async (): Promise<number[]> => {
  const query = `
    SELECT jsonb_agg(coalesce(m.count, 0) ORDER BY ts DESC) AS counts
    FROM generate_series(date_trunc('month', CURRENT_DATE) - '11 month'::interval
                        , date_trunc('month', CURRENT_DATE), '1 month') s(ts)
    LEFT JOIN (
        SELECT date_trunc('month', created) AS ts
            , COUNT(*)
        FROM members
        WHERE created > CURRENT_DATE - '1 year'::interval
          AND date_trunc('day', created) > (SELECT date_trunc('day', min(created)) FROM members)
        GROUP BY 1
    ) m using(ts)
  `
  const result = await queryOne<TrendCountsRow>(query)
  return result.counts
}

const getJoinRequestDailyTrend = async (): Promise<number[]> => {
  const query = `
    SELECT jsonb_agg(coalesce(m.count, 0) ORDER BY ts DESC) AS counts
    FROM generate_series(date_trunc('day', CURRENT_DATE - 6)
                        , CURRENT_DATE, '1 day') s(ts)
    LEFT JOIN (
        SELECT date_trunc('day', created) AS ts
            , COUNT(*)
        FROM members
        WHERE created > CURRENT_DATE - 8
        GROUP BY 1
    ) m using(ts)
  `
  const result = await queryOne<TrendCountsRow>(query)
  return result.counts
}

const getDeletedProfileMonthlyTrend = async (): Promise<number[]> => {
  const query = `
    SELECT jsonb_agg(coalesce(m.count, 0) ORDER BY ts DESC) AS counts
    FROM generate_series(date_trunc('month', CURRENT_DATE) - '11 month'::interval
                        , date_trunc('month', CURRENT_DATE), '1 month') s(ts)
    LEFT JOIN (
        SELECT date_trunc('month', ts) AS ts
            , COUNT(*)
        FROM log
        WHERE action = 'delete row'
          AND member_status >= 'member'
          AND ts > CURRENT_DATE - '1 year'::interval
        GROUP BY 1
    ) m using(ts)
  `
  const result = await queryOne<TrendCountsRow>(query)
  return result.counts
}

const getDeletedProfileDailyTrend = async (): Promise<number[]> => {
  const query = `
    SELECT jsonb_agg(coalesce(m.count, 0) ORDER BY ts DESC) AS counts
    FROM generate_series(date_trunc('day', CURRENT_DATE - 6)
                        , CURRENT_DATE, '1 day') s(ts)
    LEFT JOIN (
        SELECT date_trunc('day', ts) AS ts
            , COUNT(*)
        FROM log
        WHERE action = 'delete row'
          AND member_status >= 'member'
          AND ts > CURRENT_DATE - 8
        GROUP BY 1
    ) m using(ts)
  `
  const result = await queryOne<TrendCountsRow>(query)
  return result.counts
}

const getTrendSeries = async (): Promise<TrendSeriesPoint[]> => {
  const query = `
    SELECT coalesce(
               jsonb_agg(
                   jsonb_build_object(
                       'date', extract(epoch FROM s.ts) * 1000,
                       'account_created', coalesce(j.count, 0),
                       'account_deleted', coalesce(d.count, 0)
                   ) ORDER BY s.ts
               ),
               '[]'::jsonb
           ) AS points
    FROM generate_series(
             (SELECT date_trunc('day', max(finished))
                FROM geo.lastupdate
               WHERE schemaname = 'fp_admin' AND tablename = 'fp_admin_load'),
             date_trunc('day', CURRENT_DATE),
             '1 day'
         ) s(ts)
    LEFT JOIN (
        -- live members + members since deleted (log keeps member_since only on delete)
        SELECT date_trunc('day', member_since) AS ts, count(DISTINCT member_id) AS count
        FROM (
            SELECT member_id, member_since
            FROM members
            WHERE member_since IS NOT NULL
              AND member_since <> '2021-01-01 00:00:00+01'::timestamptz
            UNION ALL
            SELECT member_id, member_since
            FROM log
            WHERE action = 'delete row'
              AND member_since IS NOT NULL
              AND member_since <> '2021-01-01 00:00:00+01'::timestamptz
        ) joins
        GROUP BY 1
    ) j ON j.ts = s.ts
    LEFT JOIN (
        SELECT date_trunc('day', ts) AS ts, count(*) AS count
        FROM log
        WHERE action = 'delete row' AND member_status >= 'member'
        GROUP BY 1
    ) d ON d.ts = s.ts
  `
  const result = await queryOne<{ points: TrendSeriesPoint[] }>(query)
  return result.points ?? []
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
    deletedProfilesByMonth,
    deletedProfilesByDay,
    trendSeries,
  ] = await Promise.all([
    getQueueMetrics(),
    getMemberAdminMetrics(),
    getGeoCountMetrics(),
    getTopTaxonomyMetrics(),
    getTopLocationMetrics(),
    getJoinRequestMonthlyTrend(),
    getJoinRequestDailyTrend(),
    getDeletedProfileMonthlyTrend(),
    getDeletedProfileDailyTrend(),
    getTrendSeries(),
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
    deletedProfilesByMonth,
    deletedProfilesByDay,
    trendSeries,
  }
}

async function fetchAdmins(): Promise<AdminRow[]> {
  const query = `
    SELECT m.member_id
         , COALESCE(m.nickname, m.first_name) AS greeting
         , n.name                             AS display_name
         , m.slug                             AS profile_slug
         , m.admin_status
         , m.email
         , m.phone
         , g.locations
    FROM members m
    JOIN names n
       ON n.member_id = m.member_id
       AND n.name_type = 'display_name'
    JOIN (
        SELECT gc.member_id
            , JSON_AGG(LOWER(g.name || ' – ' || g.country)
                        ORDER BY gc.rank, g.name) AS locations
        FROM geo_conn gc
        JOIN geo.geo_v g ON g.geo_id = gc.geo_id
        GROUP BY gc.member_id
    ) g on g.member_id = m.member_id
    WHERE m.admin_status IS NOT NULL
    ORDER BY n.name
  `
  return await runQuery<AdminRow>(query)
}

async function fetchSingleMembers(): Promise<AdminMemberRow[]> {
  const query = `
    SELECT m.member_id
         , NULLIF(CONCAT_WS(' ', m.first_name, m.last_name), '') AS name
         , n.name                             AS display_name
         , m.slug                             AS profile_slug
         , primary_location.city
         , primary_location.country
         , m.member_status
         , m.admin_status
         , m.comment
         , m.email
         , m.phone
         , COALESCE(g.locations, '[]'::json) AS locations
         , COALESCE(g.geo_ids, '[]'::json) AS location_geo_ids
         , COALESCE(g.country_codes, '[]'::json) AS location_country_codes
         , COALESCE(g.continent_codes, '[]'::json) AS location_continent_codes
         , COALESCE(w.workfields, '[]'::json) AS workfields
         , COALESCE(mg.musicgenres, '[]'::json) AS musicgenres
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
    ORDER BY n.name NULLS LAST, m.member_id
  `
  return await runQuery<AdminMemberRow>(query)
}

async function fetchDeceasedMembers(): Promise<DeceasedMemberRow[]> {
  const query = `
    SELECT m.member_id
         , NULLIF(CONCAT_WS(' ', m.first_name, m.last_name), '') AS name
         , n.name                             AS display_name
         , m.slug                             AS profile_slug
         , primary_location.city
         , primary_location.country
         , m.year_deceased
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
    WHERE m.member_status = 'deceased_member'
    ORDER BY n.name NULLS LAST, m.member_id
  `
  return await runQuery<DeceasedMemberRow>(query)
}

export {
  getAdminInfoMetrics,
  fetchAdmins,
  fetchSingleMembers,
  fetchDeceasedMembers,
}
