import type DiscloseLevel from "@/interfaces/DiscloseLevel"
import { unsavedChangesError } from "@/lib/validation/databaseErrors"
import type { Member } from "@/interfaces/Member"
import type { AdminMemberDetail } from "@/interfaces/AdminMemberDetail"
import type { AdminMemberDetailRow } from "@/interfaces/AdminMemberDetailRow"
import type { MemberProfileData, MemberRow } from "@/interfaces/models/members"
import type { Role } from "@/interfaces/Role"
import type MemberStatus from "@/interfaces/MemberStatus"
import type {
  Member as SearchResultMember,
  SitemapMember,
} from "@/interfaces/models/search"

import { z } from "zod"
import { Result, ok, err } from "neverthrow"
import {
  fetchOne,
  runQuery,
  runUpdateQuery,
  withTransaction,
  DataBaseError,
  MemberNotFoundError,
  RolledBackErrors,
  type Executor,
} from "../db"
import { webLinkForStorage } from "@/lib/webLinkForStorage"
import {
  adminMemberProfileSchema,
  inviteCreateAccountSchema,
  type CreateAccountData,
} from "@/lib/validation/schemas"
import { baseSelect, baseJoins } from "./searchModel"
import {
  forField,
  isAbortedTransaction,
  updateSettings,
} from "./updateSettings"
import { failedColumns } from "@/db/constraintColumns"
import { camelCase } from "@/lib/camelCase"
import { withLegacyConsentBypass } from "@/db/legacyConsent"
import { hasAdminLevel } from "@/lib/adminAccess"

type MemberUpdateError = DataBaseError

// the account_hash lookup consumes the token; nothing after it needs it
type OmitToken<T> = Omit<T, "token">

type AccountSetupData = OmitToken<CreateAccountData>
export type InviteAccountData = OmitToken<
  z.infer<typeof inviteCreateAccountSchema>
>
// the admin schema is the wider one (legacy null last names); the member
// schema's output assigns to it
type MemberProfileSettingsData = z.infer<typeof adminMemberProfileSchema>

interface UpdateableMemberFields {
  leaveMotive: string
  firstName: string
  // nullable: legacy members may have none and the admin panel may save that;
  // a member editing her own still needs one
  lastName: string | null
  nickname: string
  phone: string
  pronouns: string
  blurb: string
  comment: string
  slugRaw: string
  slugCnt: number | null
  yearDeceased: number | null
  adminStatus: string | null
}

// updateMember builds its SET from these names only, never from a key it was
// handed
const updateableColumns: Record<keyof UpdateableMemberFields, string> = {
  leaveMotive: "leave_motive",
  firstName: "first_name",
  lastName: "last_name",
  nickname: "nickname",
  phone: "phone",
  pronouns: "pronouns",
  blurb: "blurb",
  comment: "comment",
  slugRaw: "slug_raw",
  slugCnt: "slug_cnt",
  yearDeceased: "year_deceased",
  adminStatus: "admin_status",
}

// nested objects need no mapping: the queries build them with app keys
function toMember(row: MemberRow): Member
function toMember(row: AdminMemberDetailRow): AdminMemberDetail
function toMember(row: AdminMemberDetailRow): AdminMemberDetail {
  return {
    memberId: row.member_id,
    memberStatus: row.member_status,
    adminStatus: row.admin_status,
    invited: row.invited,
    email: row.email,
    emailTobe: row.email_tobe,
    slug: row.slug,
    slugRaw: row.slug_raw,
    slugCnt: row.slug_cnt,
    comment: row.comment,
    displayName: row.display_name,
    firstName: row.first_name,
    lastName: row.last_name,
    nickname: row.nickname,
    greetingName: row.greeting_name,
    phone: row.phone,
    pronouns: row.pronouns,
    blurb: row.blurb,
    yearDeceased: row.year_deceased,
    specialGender: row.special_gender,
    genderExplain: row.gender_explain,
    joinMotive: row.join_motive,
    created: row.created,
    approved: row.approved,
    memberSince: row.member_since,
    lastUpdated: row.last_updated,
    locations: row.locations,
    aliases: row.aliases,
    bands: row.bands,
    affiliations: row.affiliations,
    links: row.links,
    booking: row.booking,
    genres: row.genres,
    workfields: row.workfields,
    disclose: row.disclose,
  }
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
    SELECT EXISTS (
        SELECT FROM ml_requests
         WHERE member_id = $1
           AND request > current_timestamp - (
               SELECT interval
                 FROM max_catalog
                WHERE table_name = 'ml_requests'
                  AND type = 're_subscription'
           )
    ) AS has_recent
  `
  const result = await runQuery<{ has_recent: boolean }>(query, [memberId])
  return result[0].has_recent
}

/**
 * Throws when there is no row: every caller just wrote it or holds a session,
 * so a missing row was deleted mid-request, a fault rather than a case.
 */
const fetchMemberById = async function (
  memberId: string,
  executor?: Executor
): Promise<Member> {
  const queryString = `
    SELECT m.email
         , m.email_tobe
         , m.slug
         , m.slug_raw
         , m.slug_cnt
         , m.member_id
         , m.member_status
         , m.admin_status
         , m.invited
         , n.display_name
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
         , to_char(m.member_since, 'YYYY-MM-DD')
           || CASE WHEN (m.member_since AT TIME ZONE 'Europe/Vienna')::time = '00:00'
                   THEN ' [estimate]' ELSE '' END AS member_since
         , to_char(m.last_updated, 'YYYY-MM-DD') AS last_updated
         , g.locations
         , n.aliases
         , n.bands
         , n.affiliations
         , n.links
         , wg.workfields
         , wg.genres
         , JSON_BUILD_OBJECT(
            'email', m.disclose_email,
            'firstName', m.disclose_first_name,
            'lastName', m.disclose_last_name,
            'phone', m.disclose_phone,
            'pronouns', m.disclose_pronouns,
            'blurb', m.disclose_blurb,
            'nickname', m.disclose_nickname
         ) AS disclose
         , n.booking
      FROM members m
      -- LEFT: locations are mandatory, but that is the forms' job; an inner
      -- join reported a member without one as not found
 LEFT JOIN (
          SELECT c.member_id
               , JSON_AGG(JSON_BUILD_OBJECT(
                            'name', g.name || ' – ' || g.country,
                            'geoId', g.geo_id
                         ) ORDER BY c.rank) AS locations
            FROM geo_conn c
            JOIN geo.geo_v g ON g.geo_id = c.geo_id
        GROUP BY c.member_id
           ) g ON g.member_id = m.member_id
 LEFT JOIN (
          SELECT member_id
               , STRING_AGG(name, ',')
                    FILTER (WHERE name_type = 'display_name') AS display_name
               , JSON_AGG(name ORDER BY rank)
                    FILTER (WHERE name_type = 'alias') AS aliases
               , JSON_AGG(name ORDER BY rank)
                    FILTER (WHERE name_type = 'band') AS bands
               , JSON_AGG(JSON_BUILD_OBJECT('name', name, 'url', web_link) ORDER BY rank)
                    FILTER (WHERE name_type = 'affiliation') AS affiliations
               , JSON_AGG(JSON_BUILD_OBJECT(
                              'url', web_link,
                              'service', web_link_sm
                          ) ORDER BY rank)
                    FILTER (WHERE name_type = 'link') AS links
               , JSON_AGG(JSON_BUILD_OBJECT(
                              'region', region_project,
                              'name', name,
                              'email', email,
                              'webLink', web_link,
                              'phone', phone
                          ) ORDER BY rank)
                    FILTER (WHERE name_type = 'booking_contact') AS booking
            FROM names
        GROUP BY member_id
          ) n ON n.member_id = m.member_id
 LEFT JOIN (
          SELECT c.member_id
               , JSON_AGG(c.name ORDER BY c.rank)
                    FILTER (WHERE f.path[1] = 'work field') AS workfields
               , JSON_AGG(c.name ORDER BY c.rank)
                    FILTER (WHERE f.path[1] = 'music genre') AS genres
            FROM fieldsgenres_conn c
            JOIN fieldsgenres_v f ON f.name = c.name
        GROUP BY c.member_id
           ) wg ON wg.member_id = m.member_id
     WHERE m.member_id = $1
       AND member_status > 'approved'
  `
  const result = await runQuery<MemberRow>(queryString, [memberId], executor)
  if (result.length < 1 || result.length > 1) {
    throw new Error("member not found")
  }
  return toMember(result[0])
}

const fetchAdminMemberById = async function (
  memberId: string,
  executor?: Executor
): Promise<AdminMemberDetail> {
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
         , m.invited
         , n.display_name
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
         , to_char(m.member_since, 'YYYY-MM-DD')
           || CASE WHEN (m.member_since AT TIME ZONE 'Europe/Vienna')::time = '00:00'
                   THEN ' [estimate]' ELSE '' END AS member_since
         , to_char(m.last_updated, 'YYYY-MM-DD') AS last_updated
         , COALESCE(g.locations, '[]'::json) AS locations
         , n.aliases
         , n.bands
         , n.affiliations
         , n.links
         , COALESCE(wg.workfields, '[]'::json) AS workfields
         , COALESCE(wg.genres, '[]'::json) AS genres
         , JSON_BUILD_OBJECT(
            'email', m.disclose_email,
            'firstName', m.disclose_first_name,
            'lastName', m.disclose_last_name,
            'phone', m.disclose_phone,
            'pronouns', m.disclose_pronouns,
            'blurb', m.disclose_blurb,
            'nickname', m.disclose_nickname
         ) AS disclose
         , n.booking
      FROM members m
      -- LEFT: applicants and approved members have no location yet
 LEFT JOIN (
          SELECT c.member_id
               , JSON_AGG(JSON_BUILD_OBJECT(
                            'name', g.name || ' – ' || g.country,
                            'geoId', g.geo_id
                         ) ORDER BY c.rank) AS locations
            FROM geo_conn c
            JOIN geo.geo_v g ON g.geo_id = c.geo_id
        GROUP BY c.member_id
           ) g ON g.member_id = m.member_id
 LEFT JOIN (
          SELECT member_id
               , STRING_AGG(name, ',')
                    FILTER (WHERE name_type = 'display_name') AS display_name
               , JSON_AGG(name ORDER BY rank)
                    FILTER (WHERE name_type = 'alias') AS aliases
               , JSON_AGG(name ORDER BY rank)
                    FILTER (WHERE name_type = 'band') AS bands
               , JSON_AGG(JSON_BUILD_OBJECT('name', name, 'url', web_link) ORDER BY rank)
                    FILTER (WHERE name_type = 'affiliation') AS affiliations
               , JSON_AGG(JSON_BUILD_OBJECT(
                              'url', web_link,
                              'service', web_link_sm
                          ) ORDER BY rank)
                    FILTER (WHERE name_type = 'link') AS links
               , JSON_AGG(JSON_BUILD_OBJECT(
                              'region', region_project,
                              'name', name,
                              'email', email,
                              'webLink', web_link,
                              'phone', phone
                          ) ORDER BY rank)
                    FILTER (WHERE name_type = 'booking_contact') AS booking
            FROM names
        GROUP BY member_id
          ) n ON n.member_id = m.member_id
 LEFT JOIN (
          SELECT c.member_id
               , JSON_AGG(c.name ORDER BY c.rank)
                    FILTER (WHERE f.path[1] = 'work field') AS workfields
               , JSON_AGG(c.name ORDER BY c.rank)
                    FILTER (WHERE f.path[1] = 'music genre') AS genres
            FROM fieldsgenres_conn c
            JOIN fieldsgenres_v f ON f.name = c.name
        GROUP BY c.member_id
           ) wg ON wg.member_id = m.member_id
     WHERE m.member_id = $1
  `
  const result = await runQuery<AdminMemberDetailRow>(
    queryString,
    [memberId],
    executor
  )
  if (result.length < 1 || result.length > 1) {
    // its own class, so the member route can tell a deleted member from a failure
    throw new MemberNotFoundError()
  }
  return toMember(result[0])
}

/**
 * Drops the aborted writes behind the first refusal. Runs after the rollback,
 * so the catalog lookup may use the pool.
 */
const accountSetupErrors = async (error: unknown): Promise<Error[]> => {
  if (error instanceof RolledBackErrors) {
    return error.errors.filter((e) => !isAbortedTransaction(e))
  }
  if (error instanceof DataBaseError) {
    return [error]
  }
  // postgres's own text must not reach the page. the raw error goes to the log
  // with a reference the member can quote
  const fields = (await failedColumns(error, "members")).map(camelCase)
  return [
    new DataBaseError(unsavedChangesError(error), {
      cause: error,
      ...(fields.length > 0 && { fields }),
    }),
  ]
}

// display_name, genres, workfields and locations have to be set before
// member_status can advance to 'member'
async function setupMemberProfile(
  memberId: string,
  data: AccountSetupData
): Promise<Result<Member, MemberUpdateError[]>> {
  try {
    // one transaction, as for an invite: a refused write leaves nothing behind,
    // so the member can try again from where they started
    await withTransaction(async (client) => {
      const errors: Error[] = [
        // database bug:
        // ubert/fem-969-insert-of-display-name-not-possible-for-approved-member
        ...forField(
          "displayName",
          await updateSettings(
            memberId,
            "names",
            "display_name",
            [data.displayName],
            client
          )
        ),
        ...forField(
          "locations",
          await updateSettings(
            memberId,
            "geo_conn",
            "all",
            data.locations.map(({ geoId }) => geoId),
            client
          )
        ),
        ...forField(
          "workfields",
          await updateSettings(
            memberId,
            "fieldsgenres_conn",
            "work field",
            data.workfields ?? [],
            client
          )
        ),
        ...forField(
          "genres",
          await updateSettings(
            memberId,
            "fieldsgenres_conn",
            "music genre",
            data.genres ?? [],
            client
          )
        ),
      ]
      if (errors.length > 0) {
        throw new RolledBackErrors(errors)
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
      const membersResult = await runUpdateQuery(
        memberUpdateQuery,
        [
          memberId,
          data.firstName,
          data.lastName,
          data.nickname,
          data.password,
          data.disclose.email,
          data.disclose.firstName,
          data.disclose.lastName,
          data.disclose.nickname,
        ],
        client
      )
      if (membersResult === null) {
        throw new DataBaseError("member update failed")
      }
    })
  } catch (error: unknown) {
    return err(await accountSetupErrors(error))
  }

  return ok(await fetchMemberById(memberId))
}

async function setupAdminOnlyProfile(
  memberId: string,
  data: InviteAccountData
): Promise<Result<Member, MemberUpdateError[]>> {
  try {
    await withTransaction(async (client) => {
      // consent first: invitees have none, and the slug cascade from
      // display_name would fail the trigger's gdpr edit guard
      const consent = await runUpdateQuery(
        `UPDATE members
            SET gdpr_consent = true
          WHERE member_id = $1
            AND member_status = 'approved'`,
        [memberId],
        client
      )
      if (!consent) {
        throw new DataBaseError("account cannot be created in this state")
      }
      const settingsErrors = [
        ...forField(
          "displayName",
          await updateSettings(
            memberId,
            "names",
            "display_name",
            [data.displayName],
            client
          )
        ),
        ...forField(
          "locations",
          await updateSettings(
            memberId,
            "geo_conn",
            "all",
            data.locations.map(({ geoId }) => geoId),
            client
          )
        ),
        ...forField(
          "workfields",
          await updateSettings(
            memberId,
            "fieldsgenres_conn",
            "work field",
            data.workfields ?? [],
            client
          )
        ),
        ...(data.website
          ? forField(
              "website",
              await updateSettings(
                memberId,
                "names",
                "link",
                [webLinkForStorage(data.website)],
                client
              )
            )
          : []),
      ]
      if (settingsErrors.length > 0) {
        throw settingsErrors[0]
      }
      // pw_hash and status together; the trigger copies invited to
      // admin_status, nulls the token and clears account_until
      const advanced = await runUpdateQuery(
        `UPDATE members
            SET nickname = $2
              , pw_hash = crypt($3, gen_salt('bf'))
              , first_name = $4
              , last_name = $5
              , disclose_email = 'private'
              , disclose_first_name = 'private'
              , disclose_last_name = 'private'
              , disclose_nickname = 'private'
              , disclose_phone = 'private'
              , disclose_pronouns = 'private'
              , disclose_blurb = 'private'
              , member_status = 'admin_only'
          WHERE member_id = $1
            AND member_status = 'approved'`,
        [
          memberId,
          data.nickname || null,
          data.password,
          data.firstName,
          data.lastName,
        ],
        client
      )
      if (!advanced) {
        throw new DataBaseError("account could not be created")
      }
    })
  } catch (error: unknown) {
    return err(await accountSetupErrors(error))
  }

  return ok(await fetchMemberById(memberId))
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
      data.firstName,
      data.lastName,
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
  if (membersResult === 0) {
    return err([new MemberNotFoundError()])
  }
  if (membersResult === null) {
    return err([new DataBaseError("member update failed")])
  }

  // rows left out of the array keep their form position, so an error about one
  // entry can be traced back to the row the member sees
  const affiliations = (data.affiliations ?? []).flatMap((affiliation, row) =>
    affiliation.name.trim() ? [{ ...affiliation, row }] : []
  )
  const booking = (data.booking ?? []).flatMap((contact, row) =>
    contact.email || contact.webLink || contact.phone
      ? [{ ...contact, row }]
      : []
  )

  const errors: Error[] = [
    ...forField(
      "aliases",
      await updateSettings(
        memberId,
        "names",
        "alias",
        data.aliases ?? [],
        executor
      )
    ),
    ...forField(
      "bands",
      await updateSettings(
        memberId,
        "names",
        "band",
        data.bands ?? [],
        executor
      )
    ),
    ...forField(
      "affiliations",
      await updateSettings(
        memberId,
        "names",
        "affiliation",
        affiliations.map(({ name, url }) => [
          name,
          url ? webLinkForStorage(url) : null,
        ]),
        executor
      ),
      (position) => affiliations[position]?.row
    ),
    ...forField(
      "links",
      await updateSettings(
        memberId,
        "names",
        "link",
        (data.links || []).map(({ url }) => webLinkForStorage(url)),
        executor
      )
    ),
    ...forField(
      "locations",
      await updateSettings(
        memberId,
        "geo_conn",
        "all",
        data.locations.map(({ geoId }) => geoId),
        executor
      )
    ),
    ...forField(
      "workfields",
      await updateSettings(
        memberId,
        "fieldsgenres_conn",
        "work field",
        data.workfields ?? [],
        executor
      )
    ),
    ...forField(
      "genres",
      await updateSettings(
        memberId,
        "fieldsgenres_conn",
        "music genre",
        data.genres ?? [],
        executor
      )
    ),
    ...forField(
      "booking",
      await updateSettings(
        memberId,
        "names",
        "booking_contact",
        booking.map(({ region, name, email, webLink, phone }) => [
          name?.trim() ? name.trim() : null,
          webLink ? webLinkForStorage(webLink) : null,
          email,
          phone,
          region,
        ]),
        executor
      ),
      (position) => booking[position]?.row
    ),
  ]
  if (errors.length > 0) {
    return err(errors)
  }

  return ok(await fetchMemberById(memberId, executor))
}

async function updateMemberDiscloseLevel(
  memberId: string,
  name: string,
  value: DiscloseLevel,
  executor?: Executor
) {
  const query = `
    UPDATE members
       SET disclose_${name} = $2
     WHERE member_id = $1
  `
  return await runUpdateQuery(query, [memberId, value], executor)
}

// the edit-guard trigger blocks legacy members (no consent), hence the bypass
async function updateMemberDiscloseLevelAsAdmin(
  memberId: string,
  name: string,
  value: DiscloseLevel
) {
  return withLegacyConsentBypass(memberId, (client) =>
    updateMemberDiscloseLevel(memberId, name, value, client)
  )
}

async function getMember(
  memberId: string
): Promise<
  Pick<
    Member,
    | "email"
    | "firstName"
    | "lastName"
    | "nickname"
    | "greetingName"
    | "memberStatus"
  >
> {
  const queryString = `
    SELECT email
         , member_status
         , first_name
         , last_name
         , nickname
         , COALESCE(nickname, first_name) AS greeting_name
      FROM members
     WHERE member_id = $1
       AND member_status > 'approved'
  `
  const result = await runQuery<
    Pick<
      MemberRow,
      | "email"
      | "member_status"
      | "first_name"
      | "last_name"
      | "nickname"
      | "greeting_name"
    >
  >(queryString, [memberId])
  if (result.length < 1 || result.length > 1) {
    throw Error("member not found")
  }
  const [row] = result
  return {
    email: row.email,
    memberStatus: row.member_status,
    firstName: row.first_name,
    lastName: row.last_name,
    nickname: row.nickname,
    greetingName: row.greeting_name,
  }
}

// email_tobe too: many legacy members never verified, and it is often the only
// way to reach them. no status filter: an admin must reach any account
async function getMemberNotifyAddress(
  memberId: string,
  executor?: Executor
): Promise<{
  email: string | null
  email_verified: boolean
  greeting_name: string | null
} | null> {
  const query = `
    SELECT COALESCE(email, email_tobe) AS email
         , email IS NOT NULL AS email_verified
         , COALESCE(nickname, first_name) AS greeting_name
      FROM members
     WHERE member_id = $1
  `
  const result = await runQuery<{
    email: string | null
    email_verified: boolean
    greeting_name: string | null
  }>(query, [memberId], executor)
  return fetchOne(result)
}

// lets the admin panel tolerate a missing last name without letting one be
// deleted; read from the database, never from the payload the browser controls
async function hasLastName(
  memberId: string,
  executor?: Executor
): Promise<boolean> {
  const result = await runQuery<{ last_name: string | null }>(
    `SELECT last_name FROM members WHERE member_id = $1`,
    [memberId],
    executor
  )
  return result[0]?.last_name != null
}

async function getMemberStatus(
  memberId: string,
  executor?: Executor
): Promise<MemberStatus | null> {
  const result = await runQuery<{ member_status: MemberStatus }>(
    `SELECT member_status FROM members WHERE member_id = $1`,
    [memberId],
    executor
  )
  return result[0]?.member_status ?? null
}

async function getMemberProfileData(
  slug: string,
  accessMode: "public" | "member" | "self" | "admin" = "public",
  memberId: string,
  role: Role = "member"
): Promise<MemberProfileData | null> {
  const disclose =
    accessMode === "self" ||
    accessMode === "admin" ||
    hasAdminLevel(role, "approval")
      ? "private"
      : accessMode === "member"
        ? "members"
        : "public"

  const minStatus = accessMode === "admin" ? "admin_only" : "member"

  const queryString = `
    SELECT n.name
         , m.member_id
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
             WHEN m.disclose_blurb <= $2
             THEN m.blurb
           END AS blurb
         , CASE
             WHEN m.disclose_pronouns <= $2
             THEN m.pronouns
           END AS pronouns
          /* null: not logged in, no icon; false/true: outline/full heart */
         , CASE
             WHEN $3 = ''
             THEN NULL
             ELSE EXISTS (
                    SELECT FROM bookmarks bm
                     WHERE bm.bookmark_id = m.member_id
                       AND bm.member_id = $3::integer
                  )
             END AS is_bookmarked
         , CASE
             WHEN m.year_deceased IS NULL
             THEN
               JSON_BUILD_OBJECT(
                 'email', CASE WHEN m.disclose_email <= $2 THEN m.email END,
                 'phone', CASE WHEN m.disclose_phone <= $2 THEN m.phone END
               )
           END AS contact
         , g.location
         , n.aliases
         , n.bands
         , CASE
             WHEN m.year_deceased IS NULL
             THEN n.booking
           END as booking
         , wg.genres
         , wg.workfields
         , n.affiliations
         , n.links
         , m.year_deceased
      FROM members m
      -- LEFT: locations are mandatory, but that is the forms' job; an inner
      -- join reported a member without one as not found
 LEFT JOIN (
          SELECT c.member_id
               , JSON_AGG(g.name || ' – ' || g.country
                          ORDER BY c.rank) AS location
            FROM geo_conn c
            JOIN geo.geo_v g ON g.geo_id = c.geo_id
        GROUP BY c.member_id
           ) g ON g.member_id = m.member_id
 LEFT JOIN (
          SELECT member_id
               , STRING_AGG(name, ',')
                    FILTER (WHERE name_type = 'display_name') AS name
               , JSON_AGG(name ORDER BY rank)
                    FILTER (WHERE name_type = 'alias') AS aliases
               , JSON_AGG(name ORDER BY rank)
                    FILTER (WHERE name_type = 'band') AS bands
               , JSON_AGG(JSON_BUILD_OBJECT(
                              'region', region_project,
                              'name', name,
                              'email', email,
                              'webLink', web_link,
                              'phone', phone
                          ) ORDER BY rank)
                    FILTER (WHERE name_type = 'booking_contact') AS booking
               , JSON_AGG(JSON_BUILD_OBJECT('name', name, 'url', web_link) ORDER BY rank)
                    FILTER (WHERE name_type = 'affiliation') AS affiliations
               , JSON_AGG(JSON_BUILD_OBJECT(
                              'url', web_link,
                              'service', web_link_sm
                          ) ORDER BY rank)
                    FILTER (WHERE name_type = 'link') AS links
            FROM names
        GROUP BY member_id
          ) n ON n.member_id = m.member_id
 LEFT JOIN (
          SELECT c.member_id
               , JSON_AGG(c.name ORDER BY c.rank)
                    FILTER (WHERE f.path[1] = 'work field') AS workfields
               , JSON_AGG(c.name ORDER BY c.rank)
                    FILTER (WHERE f.path[1] = 'music genre') AS genres
            FROM fieldsgenres_conn c
            JOIN fieldsgenres_v f ON f.name = c.name
        GROUP BY c.member_id
           ) wg ON wg.member_id = m.member_id
     WHERE slug = $1
           AND member_status >= '${minStatus}'
  `
  const result = await runQuery(queryString, [slug, disclose, memberId])
  if (result.length < 1) {
    return null
  }
  return result[0] as MemberProfileData
}

const addBookmark = async (memberId: string, memberSlug: string) => {
  const query = `
    INSERT INTO bookmarks (member_id, bookmark_id)
         SELECT $1, m.member_id
           FROM members m
          WHERE m.slug = $2
    ON CONFLICT (member_id, bookmark_id)
                DO NOTHING
  `
  const filter = [memberId, memberSlug]
  return await runUpdateQuery(query, filter)
}

const removeBookmark = async (memberId: string, memberSlug: string) => {
  const query = `
    DELETE FROM bookmarks
     WHERE member_id = $1
           AND bookmark_id = (
             SELECT mm.member_id
               FROM members mm
              WHERE mm.slug = $2
           )
  `
  const filter = [memberId, memberSlug]
  return await runUpdateQuery(query, filter)
}

const fetchBookmarkedMembers = async (
  memberId: string
): Promise<SearchResultMember[]> => {
  const query = `
     ${baseSelect}
         , true as bookmarked
         , m.member_status
      FROM members m
      JOIN bookmarks bm
           ON bm.bookmark_id = m.member_id
     ${baseJoins}
     WHERE bm.member_id = $1
  ORDER BY m.slug
  `
  const filter = [memberId]
  return await runQuery<SearchResultMember>(query, filter)
}

async function getSitemapData(): Promise<SitemapMember[]> {
  const queryString = `
    SELECT n.name
         , m.slug
      FROM members m
      JOIN names n
           ON n.member_id = m.member_id
           AND n.name_type = 'display_name'
     WHERE member_status >= 'member'
  `
  const results = await runQuery<SitemapMember>(queryString)

  if (results.length < 1) {
    throw new Error("members not found")
  }
  return results
}

async function updateMember(
  memberId: string,
  data: Partial<UpdateableMemberFields>,
  executor?: Executor
) {
  const setColumns = (Object.keys(data) as (keyof UpdateableMemberFields)[])
    .map((key, i) => `${updateableColumns[key]} = $${i + 2}`)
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

/**
 * Case-only change of a verified address. last_updated deliberately stays: the
 * trigger compares with citext equality, where case is no change.
 */
async function updateEmailSpelling(
  memberId: string,
  email: string,
  executor?: Executor
) {
  const query = `
    UPDATE members
       SET email = $2
     WHERE member_id = $1
           AND email = $2
 RETURNING email
  `
  const result = await runQuery<{ email: string }>(
    query,
    [memberId, email],
    executor
  )
  return result[0]?.email ?? null
}

// clearAdminId: for a self-delete, so a stale lock doesn't log an admin as
// the one who deleted
async function deleteMember(
  memberId: string,
  { clearAdminId = false }: { clearAdminId?: boolean } = {}
) {
  const query = `
    DELETE FROM members
          WHERE member_id = $1
  `
  if (!clearAdminId) {
    return await runUpdateQuery(query, [memberId])
  }
  return await withTransaction(async (client) => {
    await runUpdateQuery(
      `UPDATE members
          SET admin_id = NULL
        WHERE member_id = $1
          AND admin_id IS NOT NULL`,
      [memberId],
      client
    )
    return await runUpdateQuery(query, [memberId], client)
  })
}

async function isMemberRecordLocked(
  memberId: string,
  adminMemberId: string,
  executor?: Executor
): Promise<boolean> {
  const query = `
    SELECT COALESCE(locked_until > current_timestamp, FALSE) AS is_locked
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
  // clear the own lock first, expired or not: the trigger only stamps a new
  // locked_until when admin_id changes, and that value is the page's token
  const clearOwn = `
    UPDATE members
       SET admin_id = NULL
     WHERE member_id = $1
       AND admin_id = $2
  `
  const lock = `
    UPDATE members
       SET admin_id = $2
     WHERE member_id = $1
       AND (
              admin_id IS NULL
              OR locked_until <= current_timestamp
       )
  `
  const run = async (client: Executor) => {
    await runUpdateQuery(clearOwn, [memberId, adminMemberId], client)
    return await runUpdateQuery(lock, [memberId, adminMemberId], client)
  }
  return executor ? await run(executor) : await withTransaction(run)
}

type OwnLock = { secondsLeft: number; token: string }

// the token is locked_until in microseconds since the epoch, as a string: a
// js number would round it, and tabs compare tokens to find the newer lock
async function ownLock(
  memberId: string,
  adminMemberId: string,
  executor?: Executor
): Promise<OwnLock | null> {
  const query = `
    SELECT ceil(extract(epoch FROM locked_until - current_timestamp))::int AS seconds_left,
           (extract(epoch FROM locked_until) * 1000000)::bigint::text AS token
      FROM members
     WHERE member_id = $1
       AND admin_id = $2
       AND locked_until > current_timestamp
  `
  const result = await runQuery<{ seconds_left: number; token: string }>(
    query,
    [memberId, adminMemberId],
    executor
  )
  return result.length > 0
    ? { secondsLeft: result[0].seconds_left, token: result[0].token }
    : null
}

type MemberLockState = "held" | "taken" | "expired"

// null when the record is gone, so the caller's not-found handling answers
async function memberLockState(
  memberId: string,
  adminMemberId: string,
  executor?: Executor
): Promise<MemberLockState | null> {
  const query = `
    SELECT CASE
             WHEN admin_id = $2 AND locked_until > current_timestamp THEN 'held'
             WHEN locked_until > current_timestamp THEN 'taken'
             ELSE 'expired'
           END AS lock_state
      FROM members
     WHERE member_id = $1
  `
  const result = await runQuery<{ lock_state: MemberLockState }>(
    query,
    [memberId, adminMemberId],
    executor
  )
  return result.length > 0 ? result[0].lock_state : null
}

// only the lock the page took: a newer lock of hers (another tab, or the page
// after a reload) has another token and stays
async function unlockMemberRecord(
  memberId: string,
  adminMemberId: string,
  token: string,
  executor?: Executor
) {
  const query = `
    UPDATE members
       SET admin_id = NULL
     WHERE member_id = $1
       AND admin_id = $2
       AND (extract(epoch FROM locked_until) * 1000000)::bigint = $3::bigint
  `
  return await runUpdateQuery(query, [memberId, adminMemberId, token], executor)
}

// for when all her sessions end
async function unlockAllRecordsOfAdmin(
  adminMemberId: string,
  executor?: Executor
) {
  const query = `
    UPDATE members
       SET admin_id = NULL
     WHERE admin_id = $1
  `
  return await runUpdateQuery(query, [adminMemberId], executor)
}

// for the member's own saves (she is never the holder). unlocking clears
// admin_id but leaves locked_until, hence the admin_id check
async function isRecordLockedByAdmin(
  memberId: string,
  executor?: Executor
): Promise<boolean> {
  const query = `
    SELECT admin_id IS NOT NULL
           AND COALESCE(locked_until > current_timestamp, FALSE) AS is_locked
      FROM members
     WHERE member_id = $1
  `
  const result = await runQuery<{ is_locked: boolean }>(
    query,
    [memberId],
    executor
  )
  return result.length > 0 && result[0].is_locked
}

export {
  accountSetupErrors,
  consentToGdpr,
  deleteMember,
  fetchBookmarkedMembers,
  fetchMemberById,
  fetchAdminMemberById,
  addBookmark,
  getMember,
  getMemberNotifyAddress,
  getMemberStatus,
  getMemberProfileData,
  getSitemapData,
  isMemberRecordLocked,
  isRecordLockedByAdmin,
  lockMemberRecord,
  ownLock,
  memberLockState,
  unlockMemberRecord,
  unlockAllRecordsOfAdmin,
  setSubscribeToMailinglist,
  hasRecentMailingListRequest,
  setupMemberProfile,
  setupAdminOnlyProfile,
  removeBookmark,
  toMember,
  updateMember,
  updateEmailSpelling,
  hasLastName,
  updateMemberProfile,
  updateMemberDiscloseLevel,
  updateMemberDiscloseLevelAsAdmin,
}
