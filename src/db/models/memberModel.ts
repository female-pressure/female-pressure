import type DiscloseLevel from "@/interfaces/DiscloseLevel"
import type { Member, MemberProfileData } from "@/interfaces/models/members"
import type { Role } from "@/interfaces/Role"
import type {
  Member as SearchResultMember,
  SitemapMember,
} from "@/interfaces/models/search"

import { z } from "zod"
import { Result, ok, err } from "neverthrow"
import { runQuery, runUpdateQuery, DataBaseError, type Executor } from "../db"
import {
  createAccountSchema,
  memberProfileSettingsSchema,
} from "@/lib/validation/schemas"
import { baseSelect, baseJoins } from "./searchModel"
import { updateSettings } from "./updateSettings"

type MemberUpdateError = DataBaseError

type CreateAccountData = Omit<z.infer<typeof createAccountSchema>, "token">
type MemberProfileSettingsData = z.infer<typeof memberProfileSettingsSchema>

interface UpdateableMemberColumns {
  leave_motive: string
  first_name: string
  last_name: string
  nickname: string
  phone: string
  pronouns: string
  blurb: string
  comment: string
  slug_raw: string
  slug_cnt: number | null
  year_deceased: number | null
  admin_status: string | null
}

async function consentToGdpr(member_id: string) {
  const query = `
    UPDATE members
       SET gdpr_consent = true
     WHERE member_id = $1
  `
  return await runUpdateQuery(query, [member_id])
}

async function setSubscribeToMailinglist(memberId: string) {
  const query = `
      INSERT INTO ml_requests (member_id)
      VALUES ($1)
 ON CONFLICT DO NOTHING
  `
  return await runUpdateQuery(query, [memberId])
}

async function hasRecentMailingListRequest(memberId: string): Promise<boolean> {
  const query = `
    SELECT 1
      FROM ml_requests
     WHERE member_id = $1
       AND request > NOW() - (
             SELECT interval::interval
               FROM max_catalog
              WHERE table_name = 'ml_requests'
                AND type = 're_subscription'
           )
     LIMIT 1
  `
  const result = await runQuery<{ "?column?": number }>(query, [memberId])
  return result.length > 0
}

const fetchMemberById = async function (
  memberId: string,
  executor?: Executor
): Promise<Member> {
  const queryString = `
    SELECT m.email
         , m.slug
         , m.slug_raw
         , m.slug_cnt
         , m.comment
         , m.member_id
         , n.name AS display_name
         , m.first_name
         , m.last_name
         , m.nickname
         , COALESCE(m.nickname, m.first_name) AS greeting_name
         , m.phone
         , m.pronouns
         , m.blurb
         , m.year_deceased
         , m.special_gender
         , m.gender_explain
         , g.locations
         , a.aliases
         , b.bands
         , f.affiliations
         , l.links
         , w.workfields
         , u.genres
         , JSON_BUILD_OBJECT(
            'email', m.disclose_email,
            'firstName', m.disclose_first_name,
            'lastName', m.disclose_last_name,
            'phone', m.disclose_phone,
            'pronouns', m.disclose_pronouns,
            'blurb', m.disclose_blurb,
            'nickname', m.disclose_nickname
         ) AS disclose
         , (
             SELECT JSON_AGG(
                JSON_BUILD_OBJECT(
                  'region', region_project,
                  'name', name,
                  'email', email,
                  'web_link', web_link,
                  'phone', phone
                )
                ORDER BY rank, name
              )
               FROM names
              WHERE name_type = 'booking_contact'
                    AND member_id = m.member_id
         ) AS booking
      FROM members m
      JOIN names n
           ON n.member_id = m.member_id
           AND n.name_type = 'display_name'::name_type
      JOIN LATERAL (
          SELECT gc.member_id
               , JSON_AGG(
                  JSON_BUILD_OBJECT(
                    'name', LOWER(g.name),
                    'geo_id', g.geo_id
                  )
                  ORDER BY gc.rank, g.name
               ) AS locations
            FROM geo_conn gc
            JOIN geo.geo_v g ON g.geo_id = gc.geo_id
           WHERE gc.member_id = m.member_id
        GROUP BY gc.member_id
           ) g ON g.member_id = m.member_id
 LEFT JOIN (
          SELECT c.member_id
               , JSON_AGG(c.name ORDER BY c.rank DESC, c.name) AS workfields
            FROM fieldsgenres_conn c
            JOIN fieldsgenres_v f ON f.name = c.name
           WHERE f.path[1] = 'work field'
        GROUP BY c.member_id
           ) w ON w.member_id = m.member_id
 LEFT JOIN (
          SELECT c.member_id
               , JSONB_AGG(c.name ORDER BY c.rank DESC, c.name) AS genres
            FROM fieldsgenres_conn c
            JOIN fieldsgenres_v f ON f.name = c.name
           WHERE f.path[1] = 'music genre'
        GROUP BY c.member_id
          ) u ON u.member_id = m.member_id
 LEFT JOIN (
          SELECT member_id
               , JSON_AGG(name ORDER BY rank, name) AS aliases
            FROM names
           WHERE name_type = 'alias'::name_type
        GROUP BY member_id
          ) a ON a.member_id = m.member_id
 LEFT JOIN (
          SELECT member_id
               , JSON_AGG(name ORDER BY rank, name) AS bands
            FROM names
           WHERE name_type = 'band'::name_type
        GROUP BY member_id
          ) b ON b.member_id = m.member_id
 LEFT JOIN (
          SELECT member_id
               , JSON_AGG(name ORDER BY rank, name) AS affiliations
            FROM names
           WHERE name_type = 'affiliation'::name_type
        GROUP BY member_id
          ) f ON f.member_id = m.member_id
 LEFT JOIN (
          SELECT member_id
              , JSON_AGG(
                  JSON_BUILD_OBJECT(
                    'url', web_link,
                    'service', web_link_sm
                  )
                ORDER BY name_type, rank, name
              ) AS links
            FROM names
           WHERE name_type IN ('link', 'display_name')
                 AND web_link IS NOT NULL
        GROUP BY member_id
          ) l ON l.member_id = m.member_id
     WHERE m.member_id = $1
       AND member_status > 'applicant'
  `
  const result = await runQuery(queryString, [memberId], executor)
  if (result.length < 1 || result.length > 1) {
    throw new Error("Member not found")
  }
  return result[0] as Member
}

const fetchAdminMemberById = async function (
  memberId: string,
  executor?: Executor
): Promise<Member> {
  const queryString = `
    SELECT m.email
         , m.email_tobe
         , m.slug
         , m.slug_raw
         , m.slug_cnt
         , m.comment
         , m.member_id
         , m.member_status
         , m.admin_status
         , n.name AS display_name
         , m.first_name
         , m.last_name
         , m.nickname
         , COALESCE(m.nickname, m.first_name) AS greeting_name
         , m.phone
         , m.pronouns
         , m.blurb
         , m.year_deceased
         , m.special_gender
         , m.gender_explain
         , m.join_motive
         , to_char(m.created, 'YYYY-MM-DD') AS created
         , to_char(m.approved, 'YYYY-MM-DD') AS approved
         , to_char(m.member_since, 'YYYY-MM-DD') AS member_since
         , to_char(m.last_updated, 'YYYY-MM-DD') AS last_updated
         , COALESCE(g.locations, '[]'::json) AS locations
         , a.aliases
         , b.bands
         , f.affiliations
         , l.links
         , COALESCE(w.workfields, '[]'::json) AS workfields
         , u.genres
         , JSON_BUILD_OBJECT(
            'email', m.disclose_email,
            'firstName', m.disclose_first_name,
            'lastName', m.disclose_last_name,
            'phone', m.disclose_phone,
            'pronouns', m.disclose_pronouns,
            'blurb', m.disclose_blurb,
            'nickname', m.disclose_nickname
         ) AS disclose
         , (
             SELECT JSON_AGG(
                JSON_BUILD_OBJECT(
                  'region', region_project,
                  'name', name,
                  'email', email,
                  'web_link', web_link,
                  'phone', phone
                )
                ORDER BY rank, name
              )
               FROM names
              WHERE name_type = 'booking_contact'
                    AND member_id = m.member_id
         ) AS booking
      FROM members m
 LEFT JOIN names n
           ON n.member_id = m.member_id
           AND n.name_type = 'display_name'::name_type
 LEFT JOIN LATERAL (
          SELECT gc.member_id
               , JSON_AGG(
                  JSON_BUILD_OBJECT(
                    'name', LOWER(g.name),
                    'geo_id', g.geo_id
                  )
                  ORDER BY gc.rank, g.name
               ) AS locations
            FROM geo_conn gc
            JOIN geo.geo_v g ON g.geo_id = gc.geo_id
           WHERE gc.member_id = m.member_id
        GROUP BY gc.member_id
           ) g ON true
 LEFT JOIN (
          SELECT c.member_id
               , JSON_AGG(c.name ORDER BY c.rank DESC, c.name) AS workfields
            FROM fieldsgenres_conn c
            JOIN fieldsgenres_v f ON f.name = c.name
           WHERE f.path[1] = 'work field'
        GROUP BY c.member_id
           ) w ON w.member_id = m.member_id
 LEFT JOIN (
          SELECT c.member_id
               , JSONB_AGG(c.name ORDER BY c.rank DESC, c.name) AS genres
            FROM fieldsgenres_conn c
            JOIN fieldsgenres_v f ON f.name = c.name
           WHERE f.path[1] = 'music genre'
        GROUP BY c.member_id
          ) u ON u.member_id = m.member_id
 LEFT JOIN (
          SELECT member_id
               , JSON_AGG(name ORDER BY rank, name) AS aliases
            FROM names
           WHERE name_type = 'alias'::name_type
        GROUP BY member_id
          ) a ON a.member_id = m.member_id
 LEFT JOIN (
          SELECT member_id
               , JSON_AGG(name ORDER BY rank, name) AS bands
            FROM names
           WHERE name_type = 'band'::name_type
        GROUP BY member_id
          ) b ON b.member_id = m.member_id
 LEFT JOIN (
          SELECT member_id
               , JSON_AGG(name ORDER BY rank, name) AS affiliations
            FROM names
           WHERE name_type = 'affiliation'::name_type
        GROUP BY member_id
          ) f ON f.member_id = m.member_id
 LEFT JOIN (
          SELECT member_id
              , JSON_AGG(
                  JSON_BUILD_OBJECT(
                    'url', web_link,
                    'service', web_link_sm
                  )
                ORDER BY name_type, rank, name
              ) AS links
            FROM names
           WHERE name_type IN ('link', 'display_name')
                 AND web_link IS NOT NULL
        GROUP BY member_id
          ) l ON l.member_id = m.member_id
     WHERE m.member_id = $1
  `
  const result = await runQuery(queryString, [memberId], executor)
  if (result.length < 1 || result.length > 1) {
    throw new Error("Member not found")
  }
  return result[0] as Member
}

/*
 * Set up the initial member profile from the CreateAccountForm Has less
 * datapoints than the updateMemberProfile function and requires its lateral
 * relationships display_name, genres, workfields and locations to be set before
 * the member_status can be advanced to 'member'
 */
async function setupMemberProfile(
  memberId: string,
  data: CreateAccountData
): Promise<Result<Member, MemberUpdateError[]>> {
  const errors: Error[] = [
    /*
     * there is a database bug:
     * ubert/fem-969-insert-of-display-name-not-possible-for-approved-member
     */
    ...(await updateSettings(memberId, "names", "display_name", [
      data.display_name,
    ])),
    ...(await updateSettings(
      memberId,
      "geo_conn",
      "all",
      data.locations.map(({ geo_id }) => geo_id)
    )),
    ...(await updateSettings(
      memberId,
      "fieldsgenres_conn",
      "work field",
      data.workfields ?? []
    )),
    ...(await updateSettings(
      memberId,
      "fieldsgenres_conn",
      "music genre",
      data.genres ?? []
    )),
  ]
  if (errors.length > 0) {
    return err(errors)
  }

  const memberUpdateQuery = `
      UPDATE members
         SET first_name = $2
           , last_name = $3
           , nickname = $4
           , pw_hash = crypt($5, gen_salt('bf'))
           , disclose_email = $6
           , disclose_first_name = $7
           , disclose_last_name = $8
           , disclose_nickname = $9
           , member_status = 'member'
       WHERE member_id = $1
    `
  const membersResult = await runUpdateQuery(memberUpdateQuery, [
    memberId,
    data.first_name,
    data.last_name,
    data.nickname,
    data.password,
    data.disclose.email,
    data.disclose.firstName,
    data.disclose.lastName,
    data.disclose.nickname,
  ])
  if (membersResult === null) {
    return err([new DataBaseError("member update failed")])
  }

  const result = await fetchMemberById(memberId)
  if (result === null) {
    return err([new DataBaseError("member not found")])
  }
  return ok(result)
}

async function updateMemberProfile(
  memberId: string,
  data: MemberProfileSettingsData,
  executor?: Executor
): Promise<Result<Member, MemberUpdateError[]>> {
  const memberUpdateQuery = `
      UPDATE members
         SET first_name = $2
           , last_name = $3
           , nickname = $4
           , phone = $5
           , pronouns = $6
           , blurb = $7
           , disclose_email = $8
           , disclose_first_name = $9
           , disclose_last_name = $10
           , disclose_nickname = $11
           , disclose_phone = $12
           , disclose_pronouns = $13
           , disclose_blurb = $14
       WHERE member_id = $1
    `
  const membersResult = await runUpdateQuery(
    memberUpdateQuery,
    [
      memberId,
      data.first_name,
      data.last_name,
      data.nickname,
      data.phone,
      data.pronouns,
      data.blurb,
      data.disclose.email,
      data.disclose.firstName,
      data.disclose.lastName,
      data.disclose.nickname,
      data.disclose.phone,
      data.disclose.pronouns,
      data.disclose.blurb,
    ],
    executor
  )
  if (membersResult === null) {
    return err([new DataBaseError("member update failed")])
  }

  const errors: Error[] = [
    ...(await updateSettings(
      memberId,
      "names",
      "alias",
      data.aliases ?? [],
      executor
    )),
    ...(await updateSettings(
      memberId,
      "names",
      "band",
      data.bands ?? [],
      executor
    )),
    ...(await updateSettings(
      memberId,
      "names",
      "affiliation",
      data.affiliations ?? [],
      executor
    )),
    ...(await updateSettings(
      memberId,
      "names",
      "link",
      (data.links || []).map(({ url }) => decodeURI(url)),
      executor
    )),
    ...(await updateSettings(
      memberId,
      "geo_conn",
      "all",
      data.locations.map(({ geo_id }) => geo_id),
      executor
    )),
    ...(await updateSettings(
      memberId,
      "fieldsgenres_conn",
      "work field",
      data.workfields ?? [],
      executor
    )),
    ...(await updateSettings(
      memberId,
      "fieldsgenres_conn",
      "music genre",
      data.genres ?? [],
      executor
    )),
    ...(await updateSettings(
      memberId,
      "names",
      "booking_contact",
      (data.booking ?? [])
        .filter(({ name }) => !!name.trim())
        .map(({ region, name, email, web_link, phone }) => [
          name,
          web_link ? decodeURI(web_link) : null,
          email,
          phone,
          region,
        ]),
      executor
    )),
  ]
  if (errors.length > 0) {
    return err(errors)
  }

  const result = await fetchMemberById(memberId, executor)
  if (result === null) {
    return err([new DataBaseError("member not found")])
  }
  return ok(result)
}

async function updateMemberDiscloseLevel(
  memberId: string,
  name: string,
  value: DiscloseLevel
) {
  const query = `
    UPDATE members
       SET disclose_${name} = $2
     WHERE member_id = $1
  `
  await runUpdateQuery(query, [memberId, value])
}

async function getMember(memberId: string): Promise<Member> {
  const queryString = `
    SELECT email
         , first_name
         , last_name
         , nickname
         , COALESCE(nickname, first_name) AS greeting_name
      FROM members
     WHERE member_id = $1
       AND member_status > 'applicant'
  `
  const result = await runQuery(queryString, [memberId])
  if (result.length < 1 || result.length > 1) {
    throw Error("Member not found")
  }
  return result[0] as Member
}

/*
 * Get member data for the profile page
 *
 * The depth of data delivered depends on the relation between the privacy settings of individual
 * fields and the status of the user asking for the data.
 */
async function getMemberProfileData(
  slug: string,
  accessMode: "public" | "member" | "self" = "public",
  memberId: string,
  role: Role = "member"
): Promise<MemberProfileData> {
  const disclose =
    accessMode === "self" || role === "admin" || role === "superadmin"
      ? "private"
      : accessMode === "member"
        ? "members"
        : "public"

  const queryString = `
    SELECT n.name
         , m.slug
         , CASE
             WHEN m.disclose_first_name <= $2
             THEN m.first_name
           END AS first_name
         , CASE
             WHEN m.disclose_last_name <= $2
             THEN m.last_name
           END AS last_name
         , CASE
             WHEN m.disclose_nickname <= $2
             THEN m.nickname
           END AS nickname
         , CASE
             WHEN m.disclose_nickname <= $2
             THEN m.nickname
           END AS nickname
         , CASE
             WHEN m.disclose_blurb <= $2
             THEN m.blurb
           END AS blurb
         , CASE
             WHEN m.disclose_pronouns <= $2
             THEN m.pronouns
           END AS pronouns
         , CASE
             WHEN $3 <> ''
             THEN (
               SELECT being_followed_id
                 FROM follows
                WHERE being_followed_id = m.member_id
                      AND follower_id::text = $3
             ) IS NOT NULL
             ELSE NULL
             END AS is_followed
         , CASE
             WHEN year_deceased IS NULL
             THEN
               JSON_BUILD_OBJECT(
                 'email', CASE WHEN m.disclose_email <= $2 THEN m.email END,
                 'phone', CASE WHEN m.disclose_phone <= $2 THEN m.phone END
               )
           END AS contact
         , g.location
         , a.aliases
         , b.bands
         , CASE
             WHEN year_deceased IS NULL
             THEN (
               SELECT JSON_AGG(
                        JSON_BUILD_OBJECT(
                          'region', region_project,
                          'name', name,
                          'email', email,
                          'web_link', web_link,
                          'phone', phone
                        ) ORDER BY rank, name
                      )
                 FROM names
                WHERE name_type = 'booking_contact'
                      AND member_id = m.member_id
             )
           END AS booking
         , u.genres
         , w.workfields
         , f.affiliations
         , l.links
         , m.year_deceased
      FROM members m
      JOIN names n
           ON n.member_id = m.member_id
           AND n.name_type = 'display_name'::name_type
      JOIN LATERAL (
          SELECT gc.member_id
               , JSON_AGG(
                   LOWER(g.name) || ' – ' || LOWER(g.country)
                   ORDER BY gc.rank, g.name
               ) AS location
            FROM geo_conn gc
            JOIN geo.geo_v g ON g.geo_id = gc.geo_id
           WHERE gc.member_id = m.member_id
        GROUP BY gc.member_id
           ) g ON g.member_id = m.member_id
 LEFT JOIN (
          SELECT c.member_id
               , JSON_AGG(c.name ORDER BY c.rank DESC, c.name) AS workfields
            FROM fieldsgenres_conn c
            JOIN fieldsgenres_v f ON f.name = c.name
           WHERE f.path[1] = 'work field'
        GROUP BY c.member_id
           ) w ON w.member_id = m.member_id
 LEFT JOIN (
          SELECT c.member_id
               , JSONB_AGG(c.name ORDER BY c.rank DESC, c.name) AS genres
            FROM fieldsgenres_conn c
            JOIN fieldsgenres_v f ON f.name = c.name
           WHERE f.path[1] = 'music genre'
        GROUP BY c.member_id
          ) u ON u.member_id = m.member_id
 LEFT JOIN (
          SELECT member_id
               , JSON_AGG(name ORDER BY rank, name) AS aliases
            FROM names
           WHERE name_type = 'alias'::name_type
        GROUP BY member_id
          ) a ON a.member_id = m.member_id
 LEFT JOIN (
          SELECT member_id
              , JSON_AGG(name ORDER BY rank, name) AS bands
            FROM names
           WHERE name_type = 'band'::name_type
        GROUP BY member_id
          ) b ON b.member_id = m.member_id
 LEFT JOIN (
          SELECT member_id
              , JSON_AGG(name ORDER BY rank, name) AS affiliations
            FROM names
           WHERE name_type = 'affiliation'::name_type
        GROUP BY member_id
          ) f ON f.member_id = m.member_id
 LEFT JOIN (
          SELECT member_id
              , JSON_AGG(
                  JSON_BUILD_OBJECT(
                    'url', web_link,
                    'service', web_link_sm
                  )
                ORDER BY name_type, rank, name
              ) AS links
            FROM names
           WHERE name_type IN ('link', 'display_name')
                 AND web_link IS NOT NULL
        GROUP BY member_id
          ) l ON l.member_id = m.member_id
     WHERE slug = $1
           AND member_status > 'applicant'
  `
  const time = Date.now()
  const result = await runQuery(queryString, [slug, disclose, memberId])
  // eslint-disable-next-line no-console
  console.log("memberProfileData query", Date.now() - time, "ms")
  // if (result.length < 1) {
  //   throw new Error("Member not found")
  // }
  return result[0] as MemberProfileData
}

const followMember = async (followerId: string, memberSlug: string) => {
  const query = `
    INSERT INTO follows (follower_id, being_followed_id)
         SELECT $1, m.member_id
           FROM members m
          WHERE m.slug = $2
    ON CONFLICT (follower_id, being_followed_id)
                DO NOTHING
  `
  const filter = [followerId, memberSlug]
  return await runUpdateQuery(query, filter)
}

const unfollowMember = async (followerId: string, memberSlug: string) => {
  const query = `
    DELETE FROM follows
     WHERE follower_id = $1
           AND being_followed_id = (
             SELECT member_id
               FROM members
              WHERE slug = $2
           )
  `
  const filter = [followerId, memberSlug]
  return await runUpdateQuery(query, filter)
}

const fetchFollowedMembers = async (
  followerId: string
): Promise<SearchResultMember[]> => {
  const query = `
     ${baseSelect}
         , true as followed
      FROM members m
      JOIN follows f
           ON f.being_followed_id = m.member_id
     ${baseJoins}
     WHERE f.follower_id = $1
  ORDER BY m.slug
  `
  const filter = [followerId]
  return await runQuery<SearchResultMember>(query, filter)
}

async function getSitemapData(): Promise<SitemapMember[]> {
  const queryString = `
    SELECT n.name
         , m.slug
      FROM members m
      JOIN names n
           ON n.member_id = m.member_id
           AND n.name_type = 'display_name'::name_type
     WHERE member_status > 'applicant'
  `
  const time = Date.now()
  const results = await runQuery<SitemapMember>(queryString)
  // eslint-disable-next-line no-console
  console.log("getSitemapData query", Date.now() - time, "ms")

  if (results.length < 1) {
    throw new Error("Members not found")
  }
  return results
}

async function updateMember(
  memberId: string,
  data: Partial<UpdateableMemberColumns>,
  executor?: Executor
) {
  const setColumns = Object.keys(data)
    .map((k, i) => `${k} = $${i + 2}`)
    .join(", ")
  const query = `
    UPDATE members
       SET ${setColumns}
     WHERE member_id = $1
  `
  return await runUpdateQuery(
    query,
    [memberId, ...Object.values(data)],
    executor
  )
}

async function deleteMember(memberId: string) {
  const query = `
    DELETE FROM members
          WHERE member_id = $1
  `
  return await runUpdateQuery(query, [memberId])
}

async function isMemberRecordLocked(
  memberId: string,
  adminMemberId: string,
  executor?: Executor
): Promise<boolean> {
  const query = `
    SELECT locked IS NOT NULL
           AND locked > current_timestamp - (
                 SELECT interval::interval
                   FROM max_catalog
                  WHERE table_name = 'members'
                    AND type = 'locked'
               ) AS is_locked
      FROM members
     WHERE member_id = $1
       AND admin_id <> $2
  `
  const result = await runQuery<{ is_locked: boolean }>(
    query,
    [memberId, adminMemberId],
    executor
  )
  return result.length > 0 && result[0].is_locked
}

async function lockMemberRecord(
  memberId: string,
  adminMemberId: string,
  executor?: Executor
) {
  const query = `
    UPDATE members
       SET admin_id = $2
     WHERE member_id = $1
       AND (
              admin_id = $2
              OR admin_id IS NULL
       )
       AND (
              locked IS NULL
              OR locked <= current_timestamp - (
                   SELECT interval::interval
                     FROM max_catalog
                    WHERE table_name = 'members'
                      AND type = 'locked'
                 )
       )
  `
  return await runUpdateQuery(query, [memberId, adminMemberId], executor)
}

async function unlockMemberRecord(
  memberId: string,
  adminMemberId: string,
  executor?: Executor
) {
  const query = `
    UPDATE members
       SET admin_id = NULL
     WHERE member_id = $1
       AND admin_id = $2
  `
  return await runUpdateQuery(query, [memberId, adminMemberId], executor)
}

export {
  consentToGdpr,
  deleteMember,
  fetchFollowedMembers,
  fetchMemberById,
  fetchAdminMemberById,
  followMember,
  getMember,
  getMemberProfileData,
  getSitemapData,
  isMemberRecordLocked,
  lockMemberRecord,
  unlockMemberRecord,
  setSubscribeToMailinglist,
  hasRecentMailingListRequest,
  setupMemberProfile,
  unfollowMember,
  updateMember,
  updateMemberProfile,
  updateMemberDiscloseLevel,
}
