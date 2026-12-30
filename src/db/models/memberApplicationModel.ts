import type { PoolClient } from "pg"
import type { Disclosure, Member } from "@/interfaces/Member"
import type {
  JoinRequest,
  PendingAccount,
} from "@/interfaces/models/memberApplication"
import type { MailingListRequest } from "@/interfaces/models/mailingListRequest"
import type { DeclineType } from "@/interfaces/models/declinedApplication"
import type AdminLevel from "@/interfaces/AdminLevel"
import type DuplicateProfile from "@/interfaces/DuplicateProfile"
import type AccountReminderRecipient from "@/interfaces/AccountReminderRecipient"

import { Result, err, ok } from "neverthrow"
import {
  type CreateAccountData,
  type MemberApplication,
} from "@/lib/validation/schemas"
import {
  fetchOne,
  runQuery,
  withTransaction,
  DataBaseError,
  RolledBackErrors,
} from "../db"
import { failedColumns } from "@/db/constraintColumns"
import {
  forField,
  isAbortedTransaction,
  updateSettings,
} from "./updateSettings"
import { unsavedChangesError } from "@/lib/validation/databaseErrors"
import { readLinkToken } from "@/lib/linkToken"
import {
  accountLinkExpiredError,
  inviteLinkExpiredError,
} from "@/lib/validation/errorMessages"
import {
  setupMemberProfile,
  setupAdminOnlyProfile,
  type InviteAccountData,
} from "./memberModel"
import { webLinkForStorage } from "@/lib/webLinkForStorage"

type MemberId = string

// the create-account token matches no pending account (any more)
class AccountLinkInvalidError extends Error {}

async function approveMemberApplication(
  memberId: MemberId,
  accountHash: string
) {
  const query = `
      UPDATE members
         SET account_hash = $2
           , member_status = 'approved'
       WHERE member_id = $1
             AND member_status = 'applicant'
             AND email IS NOT NULL
   RETURNING email, first_name
  `
  const result = await runQuery<{ email: string; first_name: string | null }>(
    query,
    [memberId, accountHash]
  )
  return fetchOne(result)
}

async function resetCreateAccountHash(email: string, accountHash: string) {
  const query = `
      UPDATE members
         SET account_hash = $2
       WHERE email = $1
             AND member_status = 'approved'
   RETURNING account_until
  `
  const result = await runQuery<{ account_until: Date }>(query, [
    email,
    accountHash,
  ])
  return result[0] ?? null
}

interface AccountHashRow {
  member_id: number
  email: string
  expired: boolean
  first_name: string
  last_name: string
  display_name: string
  workfields: string[]
  disclose: Omit<Disclosure, "phone" | "pronouns" | "blurb">
}

async function checkAccountHash(token: string): Promise<{
  memberId: number
  email: string
  expired: boolean
  firstName: string
  lastName: string
  displayName: string
  workfields: string[]
  disclose: Omit<Disclosure, "phone" | "pronouns" | "blurb">
} | null> {
  const query = `
      SELECT m.member_id
           , m.email
           , m.account_until < current_timestamp AS expired
           , first_name
           , last_name
           , COALESCE(m.display_name_tobe, '') AS display_name
           , wf.workfields
           , JSON_BUILD_OBJECT(
              'email', m.disclose_email,
              'firstName', m.disclose_first_name,
              'lastName', m.disclose_last_name,
              'nickname', m.disclose_nickname
           ) AS disclose
        FROM members m
   LEFT JOIN (
              SELECT c.member_id
                   , ARRAY_AGG(f.name ORDER BY c.rank) AS workfields
                FROM fieldsgenres_conn c
                JOIN fieldsgenres_v f ON f.name = c.name
               WHERE f.path[1] = 'work field'
            GROUP BY c.member_id
           ) wf
             ON wf.member_id = m.member_id
       WHERE m.member_id = $1
         AND account_hash = $2
         AND member_status = 'approved'
      `
  const read = readLinkToken(token)
  if (!read) {
    return null
  }
  const row = await fetchOne(
    await runQuery<AccountHashRow>(query, [read.memberId, read.hash])
  )
  return row === null
    ? null
    : {
        memberId: row.member_id,
        email: row.email,
        expired: row.expired,
        firstName: row.first_name,
        lastName: row.last_name,
        displayName: row.display_name,
        workfields: row.workfields,
        disclose: row.disclose,
      }
}

// a members column not listed here has no form field to outline
const joinFieldByColumn: Record<string, string> = {
  email_tobe: "email",
  first_name: "firstName",
  last_name: "lastName",
  display_name_tobe: "artistName",
  join_motive: "joinMotive",
  gender_explain: "genderDetail",
  special_gender: "genderQuestion",
  gdpr_consent: "gdprConsent",
}

/**
 * Drops the aborted writes behind the first refusal. Runs after the rollback,
 * so the catalog lookup may use the pool.
 */
const applicationErrors = async (error: unknown): Promise<Error[]> => {
  if (error instanceof RolledBackErrors) {
    return error.errors.filter((e) => !isAbortedTransaction(e))
  }
  const fields = (await failedColumns(error, "members"))
    .map((column) => joinFieldByColumn[column])
    .filter((field) => field !== undefined)
  return [
    new DataBaseError(unsavedChangesError(error), {
      cause: error,
      ...(fields.length > 0 && { fields }),
    }),
  ]
}

async function createMemberApplication(
  data: MemberApplication,
  emailVerificationHash: string
): Promise<Result<MemberId, Error[]>> {
  try {
    // one transaction: a refused write leaves no half applicant behind
    const memberId = await withTransaction(async (client) => {
      const memberId = await createMemberRecord(
        client,
        data,
        emailVerificationHash
      )
      const errors = [
        ...forField(
          "website",
          await updateSettings(
            memberId,
            "names",
            "link",
            [webLinkForStorage(data.website)],
            client
          )
        ),
        ...forField(
          "workfields",
          await updateSettings(
            memberId,
            "fieldsgenres_conn",
            "work field",
            data.workfields,
            client
          )
        ),
      ]
      if (errors.length > 0) {
        throw new RolledBackErrors(errors)
      }
      return memberId
    })
    return ok(memberId)
  } catch (error: unknown) {
    return err(await applicationErrors(error))
  }
}

async function deleteMemberApplication(
  memberId: string
): Promise<{ email: string; first_name: string | null } | null> {
  const query = `
    DELETE FROM members
          WHERE member_id = $1
            AND member_status = 'applicant'
            AND email IS NOT NULL     -- unverified applicants are not shown in the admin form
      RETURNING email, first_name
  `
  const result = await runQuery<{ email: string; first_name: string | null }>(
    query,
    [memberId]
  )
  return result.length > 0 ? result[0] : null
}

// frees the address again when the verification email could not be sent
async function deleteUnverifiedApplicant(memberId: MemberId): Promise<void> {
  await runQuery(
    `DELETE FROM members
           WHERE member_id = $1
             AND member_status = 'applicant'
             AND email IS NULL`,
    [memberId]
  )
}

// the trigger logs the delete; the type goes onto that log row in the same
// transaction, so a decline it can't be recorded for is rolled back
async function declineMemberApplication(
  memberId: string,
  declineType: DeclineType
): Promise<{ email: string; first_name: string | null } | null> {
  return await withTransaction(async (client) => {
    const [applicant] = await runQuery<{
      email: string
      first_name: string | null
    }>(
      `
    DELETE FROM members
          WHERE member_id = $1
            AND member_status = 'applicant'
            AND email IS NOT NULL     -- unverified applicants are not shown in the admin form
      RETURNING email, first_name
  `,
      [memberId],
      client
    )
    if (!applicant) {
      return null
    }
    const logged = await runQuery<{ member_id: number }>(
      `
    UPDATE log
       SET decline_type = $2
     WHERE member_id = $1
       AND action = 'delete row'
 RETURNING member_id
  `,
      [memberId, declineType],
      client
    )
    if (logged.length === 0) {
      throw new Error(`no log row for the decline of member ${memberId}`)
    }
    return applicant
  })
}

// null when the member is gone or no longer listed since the panel loaded
async function getDuplicateProfile(
  memberId: number
): Promise<DuplicateProfile | null> {
  const query = `
    SELECT slug
         , EXTRACT(YEAR FROM member_since)::int AS member_since_year
      FROM members
     WHERE member_id = $1
       AND member_status >= 'member'
       AND slug IS NOT NULL
       AND member_since IS NOT NULL
  `
  const result = await runQuery<{
    slug: string
    member_since_year: number
  }>(query, [memberId])
  const row = await fetchOne(result)
  return row ? { slug: row.slug, memberSinceYear: row.member_since_year } : null
}

// deleting nothing means the account was already created or revoked
async function deleteApprovedMember(
  memberId: string
): Promise<{ email: string; first_name: string | null } | null> {
  const query = `
    DELETE FROM members
          WHERE member_id = $1
            AND member_status = 'approved'
      RETURNING email, first_name
  `
  const result = await runQuery<{ email: string; first_name: string | null }>(
    query,
    [memberId]
  )
  return fetchOne(result)
}

// applicant: link not clicked; approved: clicked, account not yet created
async function deleteInvitedMember(
  memberId: string
): Promise<{ email: string | null; first_name: string | null } | null> {
  const query = `
    DELETE FROM members
          WHERE member_id = $1
            AND invited IS NOT NULL
            AND member_status IN ('applicant', 'approved')
      RETURNING COALESCE(email, email_tobe) AS email, first_name
  `
  const result = await runQuery<{
    email: string | null
    first_name: string | null
  }>(query, [memberId])
  return fetchOne(result)
}

async function createAccount(
  data: CreateAccountData
): Promise<Result<Member, Error[]>> {
  const { token, ...memberData } = data
  const query = `
     SELECT member_id
          , account_until < current_timestamp AS expired
       FROM members m
      WHERE member_id = $1
            AND account_hash = $2
            AND member_status = 'approved'
  `
  const read = readLinkToken(token)
  if (!read) {
    return err([new AccountLinkInvalidError()])
  }
  const queryResult = await runQuery<{
    member_id: MemberId
    expired: boolean
  }>(query, [read.memberId, read.hash])

  const result = await fetchOne(queryResult)
  if (result === null || result.member_id === null) {
    return err([new AccountLinkInvalidError()])
  }
  if (result.expired) {
    return err([new Error(accountLinkExpiredError)])
  }

  return await setupMemberProfile(result.member_id, memberData)
}

async function createMemberRecord(
  client: PoolClient,
  data: MemberApplication,
  emailVerificationHash: string
) {
  const {
    email,
    firstName,
    lastName,
    artistName,
    joinMotive,
    gdprConsent,
    genderQuestion,
    genderDetail,
    mailingList,
  } = data

  const queryString = `
   INSERT INTO members (
          email_tobe
        , first_name
        , last_name
        , display_name_tobe
        , join_motive
        , gender_explain
        , special_gender
        , gdpr_consent
        , subscribe_ml
        , email_verify_hash
        , member_status
      )
      VALUES (
          $1
        , $2
        , $3
        , NULLIF($4, '')
        , NULLIF($5, '')
        , NULLIF($6, '')
        , $7
        , $8
        , $9
        , $10
        , 'applicant'
      )
      RETURNING member_id
  `
  const result = await client.query(queryString, [
    email,
    firstName,
    lastName,
    artistName,
    joinMotive,
    genderDetail,
    genderQuestion === "yes",
    gdprConsent,
    mailingList,
    emailVerificationHash,
  ])
  return result.rows[0].member_id
}

async function fetchJoinRequests(): Promise<JoinRequest[]> {
  const queryString = `
    SELECT m.member_id
         , m.email
         , m.email_tobe
         , m.created
         , m.first_name
         , m.last_name
         , m.email_verified
         , m.special_gender
         , m.gender_explain
         , m.join_motive
         , wl.web_link
         , m.display_name_tobe AS artist_name
         , wf.workfields
         , m.comment
         , a.name AS locked_by
         , a.member_id AS locked_by_id
         , extract(epoch from m.locked_until - current_timestamp) AS seconds_locked
         , COALESCE(dpq.possible_duplicates, '[]'::json) AS possible_duplicates
      FROM members m
 LEFT JOIN names wl
           ON m.member_id = wl.member_id
             AND wl.name_type = 'link'
             AND wl.rank = 1 
 LEFT JOIN names a
           ON m.admin_id = a.member_id
             AND m.locked_until > current_timestamp 
             AND a.name_type = 'display_name' 
 LEFT JOIN (
          SELECT c.member_id
               , array_agg(f.name ORDER BY c.rank) AS workfields
            FROM fieldsgenres_conn c
            JOIN fieldsgenres_v f ON f.name = c.name
           WHERE f.path[1] = 'work field'
        GROUP BY c.member_id
           ) wf
           ON wf.member_id = m.member_id
 LEFT JOIN LATERAL (
          SELECT JSON_AGG(
                   JSON_BUILD_OBJECT(
                     'member_id', d.member_id,
                     'slug', d.slug,
                     'display_name', dn.name,
                     'is_legacy', d.old_login IS NOT NULL,
                     'matched_on', d.matched_on,
                     'member_since_year', EXTRACT(YEAR FROM d.member_since)::int
                   )
                   ORDER BY (d.old_login IS NOT NULL) DESC
                 ) AS possible_duplicates
            FROM (
                  SELECT dm.member_id
                       , dm.slug
                       , dm.old_login
                       , dm.member_since
                       , ARRAY_REMOVE(ARRAY[
                           CASE
                             WHEN m.first_name IS NOT NULL
                              AND m.last_name IS NOT NULL
                              AND fp_admin.lt_unaccent_flat(dm.first_name) = fp_admin.lt_unaccent_flat(m.first_name)
                              AND fp_admin.lt_unaccent_flat(dm.last_name) = fp_admin.lt_unaccent_flat(m.last_name)
                             THEN 'name'
                           END,
                           CASE
                             WHEN m.display_name_tobe IS NOT NULL
                              AND EXISTS (
                                    SELECT
                                      FROM names nx
                                     WHERE nx.member_id = dm.member_id
                                       AND nx.name_type IN (
                                             'display_name'::name_type,
                                             'alias'::name_type,
                                             'band'::name_type
                                           )
                                       AND (
                                             nx.flat_name = fp_admin.lt_unaccent_flat(m.display_name_tobe)
                                             OR nx.search_name = fp_admin.lt_unaccent(m.display_name_tobe)
                                           )
                                  )
                             THEN 'artist name'
                           END,
                           CASE
                             WHEN m.email_tobe IS NOT NULL
                              AND (dm.email = m.email_tobe OR dm.email_tobe = m.email_tobe)
                             THEN 'email'
                           END
                         ], NULL) AS matched_on
                    FROM members dm
                   WHERE dm.member_id <> m.member_id
                     AND dm.member_status >= 'member'
                     AND (
                           (
                             m.first_name IS NOT NULL
                             AND m.last_name IS NOT NULL
                             AND fp_admin.lt_unaccent_flat(dm.first_name) = fp_admin.lt_unaccent_flat(m.first_name)
                             AND fp_admin.lt_unaccent_flat(dm.last_name) = fp_admin.lt_unaccent_flat(m.last_name)
                           )
                           OR (
                             m.display_name_tobe IS NOT NULL
                             AND EXISTS (
                                   SELECT
                                     FROM names nx
                                    WHERE nx.member_id = dm.member_id
                                      AND nx.name_type IN (
                                            'display_name'::name_type,
                                            'alias'::name_type,
                                            'band'::name_type
                                          )
                                      AND (
                                            nx.flat_name = fp_admin.lt_unaccent_flat(m.display_name_tobe)
                                            OR nx.search_name = fp_admin.lt_unaccent(m.display_name_tobe)
                                          )
                                 )
                           )
                           OR (
                             m.email_tobe IS NOT NULL
                             AND (dm.email = m.email_tobe OR dm.email_tobe = m.email_tobe)
                           )
                         )
                 ) d
       LEFT JOIN names dn
              ON dn.member_id = d.member_id
             AND dn.name_type = 'display_name'::name_type
          ) dpq ON true
     WHERE member_status = 'applicant'
       AND invited IS NULL
  ORDER BY m.created DESC
  `
  return await runQuery(queryString)
}

async function fetchPendingAccounts(): Promise<PendingAccount[]> {
  const queryString = `
    SELECT m.member_id
         , m.created
         , m.account_until
         , m.approved
         , m.first_name
         , m.last_name
         , m.special_gender
         , m.display_name_tobe AS artist_name
         , m.email
         , wl.web_link
         , wf.workfields
         , m.join_motive
         , m.gender_explain
         , m.comment
         , a.name AS approved_by
         , locker.name AS locked_by
         , locker.member_id AS locked_by_id
      FROM members m
 LEFT JOIN names wl
        ON m.member_id = wl.member_id
       AND wl.name_type = 'link'
       AND wl.rank = 1
 LEFT JOIN (
          SELECT c.member_id
               , array_agg(f.name ORDER BY c.rank) AS workfields
            FROM fieldsgenres_conn c
            JOIN fieldsgenres_v f ON f.name = c.name
           WHERE f.path[1] = 'work field'
        GROUP BY c.member_id
           ) wf
        ON wf.member_id = m.member_id
 LEFT JOIN log l
        ON l.member_id = m.member_id
       AND l.approved = m.approved
       AND l.action = 'admin approved applicant'  
 LEFT JOIN names a
        ON a.member_id = l.admin_id
       AND a.name_type = 'display_name'
 LEFT JOIN names locker
        ON locker.member_id = m.admin_id
       AND locker.name_type = 'display_name'
       AND m.locked_until > current_timestamp
     WHERE m.member_status = 'approved'
       AND m.invited IS NULL
  ORDER BY m.approved DESC
  `
  return await runQuery<PendingAccount>(queryString)
}

async function fetchPendingMailingListRequests(): Promise<
  MailingListRequest[]
> {
  const queryString = `
      SELECT ml.request
           , ml.member_id
           , COALESCE(m.nickname, m.first_name) AS greeting_name
           , n.name AS display_name
           , m.slug AS profile_slug
           , m.email AS email_address
           , ml.done
        FROM ml_requests ml
        JOIN members m
          ON m.member_id = ml.member_id
   LEFT JOIN names n
          ON n.member_id = m.member_id
         AND n.name_type = 'display_name'
       WHERE ml.done IS NULL
    ORDER BY ml.request DESC
  `
  return await runQuery<MailingListRequest>(queryString)
}

async function fetchCompletedMailingListRequests(): Promise<
  MailingListRequest[]
> {
  const queryString = `
      SELECT ml.request
           , ml.member_id
           , COALESCE(m.nickname, m.first_name) AS greeting_name
           , n.name AS display_name
           , m.slug AS profile_slug
           , m.email AS email_address
           , ml.done
        FROM ml_requests ml
        JOIN members m
          ON m.member_id = ml.member_id
   LEFT JOIN names n
          ON n.member_id = m.member_id
         AND n.name_type = 'display_name'::name_type
       WHERE ml.done IS NOT NULL
    ORDER BY ml.done DESC
  `
  return await runQuery<MailingListRequest>(queryString)
}

async function completeMailingListRequest(memberId: string) {
  const query = `
    UPDATE ml_requests ml
       SET done = current_timestamp
         , done_email = m.email
      FROM members m
     WHERE ml.member_id = m.member_id
       AND ml.member_id = $1
       AND ml.done IS NULL
   RETURNING ml.member_id
  `
  const updatedRows = await runQuery<{ member_id: string }>(query, [memberId])
  return updatedRows.length > 0
}

async function createAdminOnlyInvite(
  data: {
    email: string
    firstName: string
    lastName: string
    adminStatus: AdminLevel
  },
  inviterId: string,
  emailVerificationHash: string
): Promise<MemberId | null> {
  const queryString = `
   INSERT INTO members (
          email_tobe
        , first_name
        , last_name
        , invited
        , inviter_id
        , gdpr_consent
        , special_gender
        , email_verify_hash
        , member_status
      )
      VALUES (
          $1
        , $2
        , $3
        , $4::fp_admin.admin_status
        , $5
        , false
        , false
        , $6
        , 'applicant'
      )
      RETURNING member_id
  `
  const result = await runQuery<{ member_id: number }>(queryString, [
    data.email,
    data.firstName,
    data.lastName,
    data.adminStatus,
    inviterId,
    emailVerificationHash,
  ])
  return result[0] ? result[0].member_id.toString() : null
}

// email_verify_until is left alone: a trigger owns it and refuses the write.
// once verified, an expired account_until blocks, which a new hash won't fix
async function reissueInviteToken(memberId: string, hash: string) {
  const query = `
      UPDATE members
         SET email_verify_hash = $2
       WHERE member_id = $1
             AND invited IS NOT NULL
             AND member_status = 'applicant'
   RETURNING member_id
           , first_name
           , COALESCE(email, email_tobe) AS email
  `
  const result = await runQuery<{
    member_id: number
    first_name: string | null
    email: string | null
  }>(query, [memberId, hash])
  return result[0] ?? null
}

interface InviteAccountRow {
  member_id: number
  email: string
  first_name: string
  last_name: string
  expired: boolean
}

async function getInviteAccountData(token: string): Promise<{
  memberId: number
  email: string
  firstName: string
  lastName: string
  expired: boolean
} | null> {
  const query = `
      SELECT m.member_id
           , m.email
           , m.first_name
           , m.last_name
           , m.account_until < current_timestamp AS expired
        FROM members m
       WHERE m.member_id = $1
         AND m.email_verify_hash = $2
         AND m.member_status = 'approved'
         AND m.invited IS NOT NULL
  `
  const read = readLinkToken(token)
  if (!read) {
    return null
  }
  const row = await fetchOne(
    await runQuery<InviteAccountRow>(query, [read.memberId, read.hash])
  )
  return row === null
    ? null
    : {
        memberId: row.member_id,
        email: row.email,
        firstName: row.first_name,
        lastName: row.last_name,
        expired: row.expired,
      }
}

async function createAdminOnlyAccount(
  token: string,
  data: InviteAccountData
): Promise<Result<Member, Error[]>> {
  const check = await getInviteAccountData(token)
  if (!check) {
    return err([new Error("invalid or already-used invite link")])
  }
  if (check.expired) {
    return err([new Error(inviteLinkExpiredError)])
  }
  return await setupAdminOnlyProfile(String(check.memberId), data)
}

// the caller supplies the member_id, but only an expired approval matches, so
// the secret alone cannot pick a recipient
interface ExpiredAccountRecipient {
  email: string
  greeting_name: string | null
  invited: boolean
}

const getExpiredAccountRecipient = async function (
  memberId: number
): Promise<ExpiredAccountRecipient | null> {
  const query = `
    SELECT email
         , coalesce(nickname, first_name) AS greeting_name
         , invited IS NOT NULL AS invited
      FROM members
     WHERE member_id = $1
       AND member_status = 'approved'::member_status
       AND account_until < current_timestamp
  `
  return await fetchOne(
    await runQuery<ExpiredAccountRecipient>(query, [memberId])
  )
}

// a trigger writes the log entry. an expiry, not an admin's delete: a stale
// lock's admin_id would otherwise be logged, and the link page reads it as
// withdrawn
async function deleteExpired(memberId: number, condition: string) {
  return await withTransaction(async (client) => {
    await runQuery(
      `UPDATE members
          SET admin_id = NULL
        WHERE member_id = $1
          AND admin_id IS NOT NULL
          AND ${condition}`,
      [memberId],
      client
    )
    const deleted = await runQuery<{ member_id: number }>(
      `DELETE FROM members
             WHERE member_id = $1
               AND ${condition}
         RETURNING member_id`,
      [memberId],
      client
    )
    return deleted.length
  })
}

const deleteExpiredAccount = async function (
  memberId: number
): Promise<number> {
  return await deleteExpired(
    memberId,
    "member_status = 'approved'::member_status AND account_until < current_timestamp"
  )
}

// the new hash makes the trigger renew account_until; the log entry keeps the
// reminder to one per member
const renewAccountLinkForReminder = async function (
  client: PoolClient,
  memberId: number,
  accountHash: string
): Promise<AccountReminderRecipient | null> {
  const query = `
    WITH renewed AS (
         UPDATE members m
            SET account_hash = $2
          WHERE m.member_id = $1
            AND m.member_status = 'approved'::member_status
            AND m.invited IS NULL
            AND m.account_until > current_timestamp
            AND m.account_until <= current_timestamp
                + (SELECT interval
                     FROM max_catalog
                    WHERE table_name = 'members'
                      AND type = 'create_account_reminder')
            AND NOT EXISTS (SELECT
                              FROM log l
                             WHERE l.member_id = m.member_id
                               AND l.reason = 'create_account_reminder')
      RETURNING m.member_id, m.member_status, m.email
              , coalesce(m.nickname, m.first_name) AS greeting_name
         )
       , logged AS (
         INSERT INTO log (member_id, action, reason, actor, member_status)
         SELECT member_id, 'new create account link sent'
              , 'create_account_reminder', 'account-links.sh', member_status
           FROM renewed
         )
    SELECT email, greeting_name FROM renewed
  `
  return await fetchOne(
    await runQuery<AccountReminderRecipient>(
      query,
      [memberId, accountHash],
      client
    )
  )
}

// as maintenance.sh does at night
const deleteExpiredApplicant = async function (
  memberId: number
): Promise<number> {
  return await deleteExpired(
    memberId,
    "member_status = 'applicant'::member_status AND email_verify_until < current_timestamp"
  )
}

export {
  AccountLinkInvalidError,
  approveMemberApplication,
  createAccount,
  createAdminOnlyInvite,
  reissueInviteToken,
  createAdminOnlyAccount,
  getInviteAccountData,
  applicationErrors,
  createMemberApplication,
  deleteMemberApplication,
  deleteUnverifiedApplicant,
  declineMemberApplication,
  getDuplicateProfile,
  deleteApprovedMember,
  deleteInvitedMember,
  checkAccountHash,
  completeMailingListRequest,
  fetchCompletedMailingListRequests,
  fetchPendingMailingListRequests,
  fetchPendingAccounts,
  fetchJoinRequests,
  getExpiredAccountRecipient,
  deleteExpiredAccount,
  deleteExpiredApplicant,
  renewAccountLinkForReminder,
  resetCreateAccountHash,
}
