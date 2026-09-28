import type DiscloseLevel from "@/interfaces/DiscloseLevel"
import { genericDatabaseError } from "@/lib/validation/databaseErrors"
import type { Member } from "@/interfaces/Member"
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

type MemberUpdateError = DataBaseError

// the token is consumed when the member is looked up by account_hash; what
// happens after is given the member id and has no use for it
type OmitToken<T> = Omit<T, "token">

// the account payload without the token, for setupMemberProfile. named apart
// from CreateAccountData, which still carries it
type AccountSetupData = OmitToken<CreateAccountData>
export type InviteAccountData = OmitToken<
  z.infer<typeof inviteCreateAccountSchema>
>
// inferred from the admin variant, the wider of the two: it allows the null
// last name of legacy members, and the member schema's output assigns to it
type MemberProfileSettingsData = z.infer<typeof adminMemberProfileSchema>

interface UpdateableMemberFields {
  leaveMotive: string
  firstName: string
  // nullable like the column: ~160 legacy members have no last name and the
  // admin panel may save such a profile [adminMemberProfileSchema]; a member
  // editing her own still needs one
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

// the column each updateable field is written to. updateMember builds its SET
// from these names only, never from a key it was handed.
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

// a member row as the app sees it. the nested objects already carry app names,
// because the queries build them as json with those keys.
const toMember = (row: MemberRow): Member => ({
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
})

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
 * The full member record for the member's own pages. Throws when there is no
 * row: every caller has just written it or holds a session, which auth() grants
 * only after finding the same row — so no rows means it was deleted
 * mid-request, a fault rather than a case to handle.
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
         , to_char(m.member_since, 'YYYY-MM-DD') AS member_since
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
      -- LEFT (not inner): locations are mandatory for a member, but enforcing
      -- that is the forms' job, not a join's. inner made a member with no
      -- location return no rows at all, which this function then reports as
      -- "member not found" - a wrong answer rather than a missing location.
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
         , to_char(m.member_since, 'YYYY-MM-DD') AS member_since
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
      -- LEFT (not inner): this query also returns applicants and approved
      -- members, who have no location yet.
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
  const result = await runQuery<MemberRow>(queryString, [memberId], executor)
  if (result.length < 1 || result.length > 1) {
    // its own class, so the member route can tell a deleted member from a failure
    throw new MemberNotFoundError()
  }
  return toMember(result[0])
}

/*
 * The initial profile from the CreateAccountForm: fewer fields than
 * updateMemberProfile, and display_name, genres, workfields and locations have
 * to be set before member_status can advance to 'member'.
 */
/**
 * A failed account setup as the form can show it: the refused sets as they
 * were reported, without the aborted-transaction errors behind the first; a
 * refused members row as a reference code, with the fields postgres named so
 * the form can outline them. Runs after the rollback, so the catalog lookup is
 * free to use the pool.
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
    new DataBaseError(genericDatabaseError(error), {
      cause: error,
      ...(fields.length > 0 && { fields }),
    }),
  ]
}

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
      // 1. record the invitee's consent first, so the display_name -> slug
      // cascade passes the trigger's gdpr edit guard (they were gdpr=false)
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
      // 2. profile data in the historized tables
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
      // 3. advance approved -> admin_only (pw_hash + status together; the trigger
      // copies invited -> admin_status, nulls the token, clears account_until)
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

// admin path: the edit-guard trigger blocks a legacy member [gdpr_consent =
// false], so the disclose update runs in the same consent-bypass transaction as
// the full admin save; for consented members it stays a plain update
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
    throw Error("Member not found")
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

/*
 * Where to notify this member and how to greet her.
 *
 * COALESCE(email, email_tobe): much of the legacy membership never verified, so
 * their address sits in email_tobe only. Those often still work and are the
 * only way to reach them, so they are used, and the caller is told which it
 * got. Neither column set gives a null address. No member_status filter — an
 * admin has to reach an account in any state.
 */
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

// whether the member has a last name, so the admin panel can tolerate a missing
// one without letting an existing one be deleted. read from the database, never
// from the payload, which the browser controls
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

/*
 * The profile page's data: how much comes back depends on each field's privacy
 * setting and the status of whoever is asking.
 */
async function getMemberProfileData(
  slug: string,
  accessMode: "public" | "member" | "self" | "admin" = "public",
  memberId: string,
  role: Role = "member"
): Promise<MemberProfileData | null> {
  const disclose =
    accessMode === "self" ||
    accessMode === "admin" ||
    role === "admin" ||
    role === "superadmin"
      ? "private"
      : accessMode === "member"
        ? "members"
        : "public"

  const minStatus = accessMode === "admin" ? "admin_only" : "member"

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
             WHEN m.disclose_blurb <= $2
             THEN m.blurb
           END AS blurb
         , CASE
             WHEN m.disclose_pronouns <= $2
             THEN m.pronouns
           END AS pronouns
          /* null: not logged in, no icon; false: outline heart;
             true: full heart */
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
      JOIN (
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
    throw new Error("Members not found")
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
 * Changes only the capitalisation of a verified address, susanne@example.com ->
 * Susanne@Example.com. `last_updated` deliberately does not move: the trigger
 * compares records with citext equality, where a case-only change is none.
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
  // an expired lock of her own is cleared first: re-setting admin_id to the
  // same value changes nothing, so the trigger would stamp no fresh
  // locked_until. an active lock is left alone — locks are not renewed
  const clearOwnExpired = `
    UPDATE members
       SET admin_id = NULL
     WHERE member_id = $1
       AND admin_id = $2
       AND locked_until <= current_timestamp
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
    await runUpdateQuery(clearOwnExpired, [memberId, adminMemberId], client)
    return await runUpdateQuery(lock, [memberId, adminMemberId], client)
  }
  return executor ? await run(executor) : await withTransaction(run)
}

// seconds until this admin's lock on the record expires, or null when she
// does not hold an active one
async function lockSecondsLeft(
  memberId: string,
  adminMemberId: string,
  executor?: Executor
): Promise<number | null> {
  const query = `
    SELECT ceil(extract(epoch FROM locked_until - current_timestamp))::int AS seconds_left
      FROM members
     WHERE member_id = $1
       AND admin_id = $2
       AND locked_until > current_timestamp
  `
  const result = await runQuery<{ seconds_left: number }>(
    query,
    [memberId, adminMemberId],
    executor
  )
  return result.length > 0 ? result[0].seconds_left : null
}

type MemberLockState = "held" | "taken" | "expired"

/*
 * This admin's standing on the record's edit lock, before an admin write: held
 * [hers and current], taken [another's and current] or expired. null when the
 * record is gone, so the caller's own not-found handling answers.
 */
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

/*
 * Releases every lock an admin holds, for when all her sessions end.
 */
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

/*
 * isMemberRecordLocked for the member's own save paths: is there a fresh admin
 * lock at all — the member is never the holder, so nobody is excluded. The
 * admin_id guard matters because unlockMemberRecord clears admin_id but leaves
 * locked_until, so a holder must still be present.
 */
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
  lockSecondsLeft,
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
