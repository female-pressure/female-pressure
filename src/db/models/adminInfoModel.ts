import { fetchOne, runQuery } from "../db"

interface AdminInfoMetrics {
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
  country?: string
}

export interface TrendPoint {
  label: string
  count: number
}

export interface TrendSeriesPoint {
  date: number
  created: number
  deleted: number
}

export interface AdminRow {
  member_id: number
  greeting: string
  display_name: string | null
  profile_slug: string | null
  admin_status: string
  member_status: string
  email: string | null
  phone: string | null
  locations: string[]
}

export interface DeceasedMemberRow {
  member_id: number
  name: string | null
  display_name: string | null
  profile_slug: string | null
  nickname: string | null
  city: string | null
  country: string | null
  year_deceased: number | null
  workfields: string[]
  musicgenres: string[]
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
    throw new Error("failed to fetch admin info metrics")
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
         , count(DISTINCT (g.name, g.country, g.state_admin)) AS cities
    FROM geo_conn c
    JOIN members m using(member_id)
    JOIN geo.geo_v g using(geo_id)
    WHERE m.member_status >= 'member'
  `
  return queryOne<GeoCountMetricsRow>(query)
}

const getTopTaxonomyMetrics = async (): Promise<TopTaxonomyMetricsRow> => {
  const query = `
    SELECT jsonb_agg(jsonb_build_object('name',name, 'memberCount', COUNT))
                filter (WHERE f_type = 'work field') AS top_work_fields
        , jsonb_agg(jsonb_build_object('name',name, 'memberCount', COUNT))
                filter (WHERE f_type = 'music genre') AS top_music_genres
    FROM (
        SELECT f.path[1] AS f_type, name, COUNT(*)
            , row_number() over (partition BY f.path[1] ORDER BY COUNT(*) DESC)
        FROM fieldsgenres_conn c
        JOIN fieldsgenres_v f using(name)
        JOIN members m USING (member_id)
        WHERE m.member_status >= 'member'
        GROUP BY f.path[1], name
    ) x
    WHERE row_number < 4
  `
  return queryOne<TopTaxonomyMetricsRow>(query)
}

const getTopLocationMetrics = async (): Promise<TopLocationMetricsRow> => {
  const query = `
    SELECT jsonb_agg(jsonb_build_object('name', country
                                    , 'memberCount', COUNT))
                filter (WHERE agg = 'country') AS countries_with_most_members
        , jsonb_agg(jsonb_build_object('name', name
                                    , 'country', country
                                    , 'memberCount', COUNT))
                filter (WHERE agg = 'city')  AS cities_with_most_members
    FROM (
        (SELECT 'country' AS agg, '' AS name, g.country, COUNT(DISTINCT member_id)
        FROM geo_conn c
        JOIN geo.geo_v g using(geo_id)
        JOIN members m USING (member_id)
        WHERE m.member_status >= 'member'
        GROUP BY g.country
        ORDER BY COUNT DESC
        LIMIT 3)
        UNION ALL
        (SELECT 'city' AS agg, g.name, g.country, COUNT(DISTINCT member_id)
        FROM geo_conn c
        JOIN geo.geo_v g using(geo_id)
        JOIN members m USING (member_id)
        WHERE m.member_status >= 'member'
        GROUP BY g.name, g.country
        ORDER BY COUNT DESC
        LIMIT 3)
    ) x
  `
  return queryOne<TopLocationMetricsRow>(query)
}
/* join requests per month [past year] and per day [past week], newest first.
    a join request is dated by members.created; for members migrated from
    mysql that date is estimated from member_id, see the migration script
    fp_admin_load.sql. counted from members, from log rows with action
    'delete row', and from legacy_del — each by its created date.
*/
const getJoinRequestMonthlyTrend = async (): Promise<number[]> => {
  const query = `
    SELECT jsonb_agg(coalesce(m.count, 0) ORDER BY month DESC) AS counts
    FROM generate_series(date_trunc('month', CURRENT_DATE) - interval '11 month'
                        , date_trunc('month', CURRENT_DATE), '1 month') s(month)
    LEFT JOIN (
        SELECT date_trunc('month', created) AS month
            , COUNT(*)
        FROM (
            SELECT created FROM members
            WHERE created >= (date_trunc('month', CURRENT_DATE) - interval '11 month')
            UNION ALL
            SELECT created FROM log
            WHERE action = 'delete row'
              AND created >= (date_trunc('month', CURRENT_DATE) - interval '11 month')
            UNION ALL
            SELECT created FROM legacy_del
            WHERE created >= (date_trunc('month', CURRENT_DATE) - interval '11 month')
        ) x
        GROUP BY month
    ) m using(month)
  `
  const result = await queryOne<TrendCountsRow>(query)
  return result.counts
}

const getJoinRequestDailyTrend = async (): Promise<number[]> => {
  const query = `
    SELECT jsonb_agg(coalesce(m.count, 0) ORDER BY day DESC) AS counts
    FROM generate_series(date_trunc('day', CURRENT_DATE - 6)
                        , CURRENT_DATE, '1 day') s(day)
    LEFT JOIN (
        SELECT date_trunc('day', created) AS day
            , COUNT(*)
        FROM (
            SELECT created FROM members
            WHERE created >= date_trunc('day', CURRENT_DATE - 6)
            UNION ALL
            SELECT created FROM log
            WHERE action = 'delete row'
              AND created >= (CURRENT_DATE - 6)::timestamptz
            UNION ALL
            SELECT created FROM legacy_del
            WHERE created >=  (CURRENT_DATE - 6)::timestamptz
        ) x
        GROUP BY day
    ) m using(day)
  `
  const result = await queryOne<TrendCountsRow>(query)
  return result.counts
}

/* deleted profiles per month and per day, same timeframes as above. a delete
    is a member with member_status >= 'member' leaving the members table:
    counted from log [action 'delete row', by log.ts] and from legacy_del
    [by deleted].
*/
const getDeletedProfileMonthlyTrend = async (): Promise<number[]> => {
  const query = `
    SELECT jsonb_agg(coalesce(m.count, 0) ORDER BY month DESC) AS counts
    FROM generate_series(date_trunc('month', CURRENT_DATE) - interval '11 month'
                        , date_trunc('month', CURRENT_DATE), '1 month') s(month)
    LEFT JOIN (
        SELECT date_trunc('month', ts) AS month
            , COUNT(*)
        FROM (
            SELECT ts FROM log
            WHERE action = 'delete row'
              AND member_status >= 'member'
              AND ts >= date_trunc('month', CURRENT_DATE) - interval '11 month'
            UNION ALL
            SELECT deleted as ts FROM legacy_del
            WHERE deleted >= date_trunc('month', CURRENT_DATE) - interval '11 month'
        ) x
        GROUP BY month
    ) m using(month)
  `
  const result = await queryOne<TrendCountsRow>(query)
  return result.counts
}

const getDeletedProfileDailyTrend = async (): Promise<number[]> => {
  const query = `
    SELECT jsonb_agg(coalesce(m.count, 0) ORDER BY day DESC) AS counts
    FROM generate_series(date_trunc('day', CURRENT_DATE - 6)
                        , CURRENT_DATE, '1 day') s(day)
    LEFT JOIN (
        SELECT date_trunc('day', ts) AS day
            , COUNT(*)
        FROM (
            SELECT ts FROM log
            WHERE action = 'delete row'
              AND member_status >= 'member'
              AND ts >= (CURRENT_DATE - 6)::timestamptz
            UNION ALL
            SELECT deleted as ts FROM legacy_del
            WHERE deleted >= (CURRENT_DATE - 6)::timestamptz
        ) x
        GROUP BY day
    ) m using(day)
  `
  const result = await queryOne<TrendCountsRow>(query)
  return result.counts
}
/* getTrendSeries: two numbers per day, from the first account ever created to
    today, with no limit [10401 rows on 2026-06-23].
    created: members, log rows with action 'delete row', and legacy_del, each
        by the day of member_since.
    deleted: log rows by log.ts, legacy_del by deleted.
    migrated members have no member_since in mysql, so legacy_del holds the
    created, member_since and deleted dates the migration script calculated
    [fp_admin_load.sql].
*/
const getTrendSeries = async (): Promise<TrendSeriesPoint[]> => {
  const query = `
    SELECT jsonb_agg(
               jsonb_build_object(
                   'date', extract(epoch FROM s.ts) * 1000,
                   'created', coalesce(c_count, 0),
                   'deleted', coalesce(d_count, 0)
               ) ORDER BY ts
           ) AS points
    FROM generate_series(date_trunc('day', (SELECT min(member_since) FROM members))
                        , CURRENT_DATE, '1 day') s (ts)
    LEFT JOIN (
        SELECT ts
            , count(*) filter (WHERE d_type = 'created') AS c_count
            , count(*) filter (WHERE d_type = 'deleted') AS d_count
        FROM (
            SELECT 'created' AS d_type
                , date_trunc('day', member_since) AS ts
            FROM members
            WHERE member_since IS NOT NULL
            UNION ALL
            SELECT 'created' AS d_type
                , date_trunc('day', member_since) AS ts
            FROM log
            WHERE action = 'delete row'
              AND member_since IS NOT NULL
            UNION ALL
            SELECT 'created' AS d_type
                , date_trunc('day', member_since) AS ts
            FROM legacy_del
            UNION ALL
            SELECT 'deleted' AS d_type
                , date_trunc('day', ts) AS ts
            FROM log
            WHERE action = 'delete row'
              AND member_since IS NOT NULL
            UNION ALL
            SELECT 'deleted' AS d_type
                , date_trunc('day', deleted) AS ts
            FROM legacy_del
        ) x
        GROUP BY ts
    ) x using(ts)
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
         , m.member_status
         , m.email
         , m.phone
         , COALESCE(g.locations, '[]'::json) AS locations
    FROM members m
    -- LEFT (not inner): an admin with no display_name or no location must still
    -- be listed here, not silently vanish from the admins table
    LEFT JOIN names n
       ON n.member_id = m.member_id
       AND n.name_type = 'display_name'
    LEFT JOIN (
        SELECT c.member_id
            , JSON_AGG(g.name || ' – ' || g.country
                     ORDER BY c.rank) AS locations
        FROM geo_conn c
        JOIN geo.geo_v g ON g.geo_id = c.geo_id
        GROUP BY c.member_id
    ) g on g.member_id = m.member_id
    WHERE m.admin_status IS NOT NULL
    ORDER BY n.name
  `
  return await runQuery<AdminRow>(query)
}

async function fetchDeceasedMembers(): Promise<DeceasedMemberRow[]> {
  const query = `
    SELECT m.member_id
         , NULLIF(CONCAT_WS(' ', m.first_name, m.last_name), '') AS name
         , n.name                             AS display_name
         , m.slug                             AS profile_slug
         , m.nickname
         , g.name as city
         , g.country
         , m.year_deceased
         , COALESCE(wm.workfields, '[]'::json) AS workfields
         , COALESCE(wm.musicgenres, '[]'::json) AS musicgenres
    FROM members m
    LEFT JOIN names n
        ON n.member_id = m.member_id
        AND n.name_type = 'display_name'
    LEFT JOIN geo_conn gc
        ON gc.member_id = m.member_id
        AND gc.rank = 1
    LEFT JOIN geo.geo_v g
        ON g.geo_id = gc.geo_id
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
    WHERE m.member_status = 'deceased_member'
    ORDER BY n.name, m.member_id
  `
  return await runQuery<DeceasedMemberRow>(query)
}

export {
  getAdminInfoMetrics,
  getTopTaxonomyMetrics,
  getTopLocationMetrics,
  fetchAdmins,
  fetchDeceasedMembers,
}
