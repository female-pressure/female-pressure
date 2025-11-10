import type { Member, MemberProfileData } from "@/interfaces/models/members"
import type {
  Member as SearchResultMember,
  SitemapMember,
} from "../../interfaces/models/search"

import { pool, runQuery, runUpdateQuery } from "../db"
import { baseSelect, baseJoins } from "./searchModel"

const consentToGdpr = async function (member_id: string) {
  const query = `
    UPDATE members
       SET gdpr_consent = true
     WHERE member_id = $1 
  `
  const filter = [member_id]
  return await runUpdateQuery(query, filter)
}

const setSubscribeToMailinglist = async function (member_id: string) {
  const query = `
    UPDATE members
       SET subscribe_ml = true
     WHERE member_id = $1 
  `
  const filter = [member_id]
  return await runUpdateQuery(query, filter)
}

const fetchMemberById = async function (memberId: string): Promise<Member> {
  const queryString = `
    SELECT m.email
         , m.slug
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
  const filter = [memberId]
  const result = await runQuery(queryString, filter)
  if (result.length < 1 || result.length > 1) {
    throw new Error("Member not found")
  }
  return result[0] as Member
}

const updateMemberProfile = async function (
  memberId: string,
  data: Omit<
    Member,
    | "display_name"
    | "member_status"
    | "slug"
    | "is_followed"
    | "year_deceased"
    | "member_id"
    | "email"
    | "special_gender"
    | "gender_explain"
  >
): Promise<Member> {
  const client = await pool.connect()
  const insertNames = (names: string[], name_type: string) => {
    const nameInsertQuery = `
      INSERT INTO names(member_id, name, name_type) 
           VALUES ($1, UNNEST($2::text[]), $3)
      `
    client.query(nameInsertQuery, [memberId, names, name_type])
  }

  try {
    await client.query("BEGIN")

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
    await client.query(memberUpdateQuery, [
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
    ])

    // all types of names: aliases, bands, affiliations, links
    const deleteNamesQuery = `
      DELETE FROM names
       WHERE member_id = $1
         AND name_type IN ('alias', 'band', 'affiliation', 'link', 'booking_contact')
    `
    await client.query(deleteNamesQuery, [memberId])

    if (data.aliases !== null) {
      insertNames(data.aliases, "alias")
    }

    if (data.bands !== null) {
      insertNames(data.bands, "band")
    }

    if (data.affiliations !== null) {
      insertNames(data.affiliations, "affiliation")
    }

    const displayNameWebLink =
      data.links === null || data.links.length < 1 ? null : data.links[0].url
    const setDisplayNameWeblinkQuery = `
      UPDATE names
         SET web_link = $2
       WHERE member_id = $1
         AND name_type = 'display_name'
    `
    await client.query(setDisplayNameWeblinkQuery, [
      memberId,
      displayNameWebLink,
    ])
    if (data.links && data.links.length > 1) {
      const linksInsertQuery = `
        INSERT INTO names(member_id, web_link, name_type)
             VALUES ($1, UNNEST($2::text[]), 'link')
      `
      await client.query(linksInsertQuery, [
        memberId,
        data.links.slice(1).map(({ url }) => url),
      ])
    }

    // locations
    const geo_ids = data.locations.map(({ geo_id }) => geo_id)
    const deleteLocationsQuery = `
      DELETE FROM geo_conn
       WHERE member_id = $1
    `
    await client.query(deleteLocationsQuery, [memberId])

    if (data.locations !== null) {
      const locationsInsertQuery = `
        INSERT INTO geo_conn(member_id, geo_id, rank)
             VALUES ($1, UNNEST($2::integer[]), UNNEST($3::integer[]))
      `
      await client.query(locationsInsertQuery, [
        memberId,
        geo_ids,
        geo_ids.map((_, i) => i + 1),
      ])
    }

    // booking contacts
    if (data.booking !== null) {
      const bookingInsertQuery = `
        INSERT INTO names(
                      member_id
                    , name_type
                    , region_project
                    , name
                    , email
                    , web_link
                    , phone
                    )
             VALUES ( $1
                    , 'booking_contact'
                    , UNNEST($2::text[])
                    , UNNEST($3::text[])
                    , UNNEST($4::text[])
                    , UNNEST($5::text[])
                    , UNNEST($6::text[])
                    )
      `
      const booking = data.booking.filter(({ name }) => !!name)
      const values = [
        memberId,
        booking.map(({ region }) => region || null),
        booking.map(({ name }) => name),
        booking.map(({ email }) => email),
        booking.map(({ web_link }) => web_link),
        booking.map(({ phone }) => phone),
      ]
      await client.query(bookingInsertQuery, values)
    }

    // genres and workfields
    const fieldsGenres = [...data.workfields, ...(data.genres ?? [])]
    const deleteFieldsGenresQuery = `
      DELETE FROM fieldsgenres_conn
       WHERE member_id = $1
    `
    await client.query(deleteFieldsGenresQuery, [memberId])

    const workFieldsInsertQuery = `
      INSERT INTO fieldsgenres_conn(member_id, name)
           VALUES ($1, UNNEST($2::text[]))
    `
    await client.query(workFieldsInsertQuery, [memberId, fieldsGenres])

    await client.query("COMMIT")
  } catch (e: unknown) {
    await client.query("ROLLBACK")
    throw e
  } finally {
    client.release()
  }

  return await fetchMemberById(memberId)
}

const getPronouns = async function () {
  const query = `
      SELECT pronoun
        FROM pronouns_catalog
  `
  const result = await runQuery<{ pronoun: string }>(query)
  return result.map((r) => r.pronoun)
}

const getMember = async function (memberId: string): Promise<Member> {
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
  const filter = [memberId]
  const result = await runQuery(queryString, filter)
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
const getMemberProfileData = async function (
  slug: string,
  accessMode: "public" | "member" | "self" = "public",
  memberId: string,
  role: "member" | "admin" | "superadmin" = "member"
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
               , JSON_AGG(c.name ORDER BY c.rank DESC, c.name) as workfields
            FROM fieldsgenres_conn c
            JOIN fieldsgenres_v f ON f.name = c.name
           WHERE f.path[1] = 'work field'
        GROUP BY c.member_id
           ) w ON w.member_id = m.member_id
 LEFT JOIN (
          SELECT c.member_id
               , JSONB_AGG(c.name ORDER BY c.rank DESC, c.name) as genres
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
  const filter = [slug, disclose, memberId]
  const time = Date.now()
  const result = await runQuery(queryString, filter)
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
              WHERE slug=$2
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

const getSlugPreview = async (
  memberId: number,
  displayName: string
): Promise<string> => {
  const query = `
    SELECT slug FROM slug_preview($1, $2)
  `
  const result = await runQuery<{ slug: string }>(query, [
    memberId,
    displayName,
  ])
  return result[0].slug
}

const getSitemapData = async function (): Promise<SitemapMember[]> {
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
export {
  consentToGdpr,
  fetchFollowedMembers,
  fetchMemberById,
  followMember,
  getMember,
  getMemberProfileData,
  getPronouns,
  getSitemapData,
  getSlugPreview,
  setSubscribeToMailinglist,
  unfollowMember,
  updateMemberProfile,
}
