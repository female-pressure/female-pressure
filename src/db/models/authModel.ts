import type { DeclineType } from "@/interfaces/models/declinedApplication"
import type User from "@/interfaces/User"
import type MemberStatus from "@/interfaces/MemberStatus"
import { hashLinkToken } from "@/lib/auth"
import { readLinkToken } from "@/lib/linkToken"
import { fetchOne, runQuery, runUpdateQuery, withTransaction } from "../db"

type MemberId = string

class AuthenticationFailure extends Error {
  constructor(message: string) {
    super(message)
  }
}

// migrated members may still log in with their old login
const login = async function (
  emailOrUsername: string,
  password: string
): Promise<User | null> {
  let result = await loginWithEmail(emailOrUsername, password)
  if (result.length === 0) {
    result = await loginWithUsername(emailOrUsername, password)
  }
  return fetchOne(result)
}

const loginWithUsername = async function (
  username: string,
  password: string
): Promise<User[]> {
  const queryString = `
    SELECT email
         , member_id AS "memberId"
         , admin_status AS "adminStatus"
         , member_status AS "memberStatus"
         , email_verified AS "emailVerified"
         , CASE
             WHEN admin_status >= 'approval'
             THEN admin_status::text
             WHEN member_status >= 'member'
             THEN 'member'
           END AS role
         , slug
      FROM members
     WHERE old_login = $1
       AND member_status > 'approved'
       AND pw_hash = fp_admin.crypt($2, pw_hash)
  `
  const filter = [username, password]
  return await runQuery(queryString, filter)
}

const loginWithEmail = async function (
  email: string,
  password: string
): Promise<User[]> {
  const queryString = `
    SELECT email
         , member_id AS "memberId"
         , admin_status AS "adminStatus"
         , member_status AS "memberStatus"
         , email_verified AS "emailVerified"
         , CASE
             WHEN admin_status >= 'approval'
             THEN admin_status::text
             WHEN member_status >= 'member'
             THEN 'member'
           END AS role
         , slug
      FROM members
     WHERE email = $1
       AND member_status > 'approved'
       AND pw_hash = fp_admin.crypt($2, pw_hash)
  `
  const filter = [email, password]
  const users = await runQuery<User>(queryString, filter)
  // knowing the password makes an open reset link pointless, or it wasn't hers
  if (users.length === 1) {
    await runUpdateQuery(
      `UPDATE members
          SET pw_reset_hash = null
        WHERE member_id = $1
          AND pw_reset_hash IS NOT NULL`,
      [users[0].memberId]
    )
  }
  return users
}

// a row per match, so the caller can count them and greet the member by name
const createPasswordResetHash = async function (email: string, hash: string) {
  const query = `
    UPDATE members
       SET pw_reset_hash = $2
     WHERE email = $1
       AND member_status > 'approved'
       AND old_login IS NULL
 RETURNING coalesce(nickname, first_name) AS greeting_name
  `
  const filter = [email, hash]
  return await runQuery<{ greeting_name: string | null }>(query, filter)
}

interface PossibleMember {
  member_id: number
  email: string | null
  email_tobe: string | null
  old_login: string | null
  member_status: MemberStatus
  email_verified: boolean
  invited: boolean
  // negative once expired; null without a deadline
  verify_seconds_left: number | null
  account_seconds_left: number | null
  greeting_name: string | null
}

// also finds those a reset excludes, so the mail can say what the matter is
const findPossibleMemberByEmail = async function (
  email: string
): Promise<PossibleMember | null> {
  const queryString = `
    SELECT member_id
         , email
         , email_tobe
         , old_login
         , member_status
         , email_verified IS NOT NULL AS email_verified
         , invited IS NOT NULL AS invited
         , extract(epoch FROM email_verify_until - current_timestamp)::int
             AS verify_seconds_left
         , extract(epoch FROM account_until - current_timestamp)::int
             AS account_seconds_left
         , coalesce(nickname, first_name) AS greeting_name
      FROM members
     WHERE email_tobe = $1
           OR email = $1
  `
  const filter = [email]
  const result = await runQuery<PossibleMember>(queryString, filter)
  return fetchOne(result)
}

// as maintenance.sh does at night: the trigger then clears email_tobe
const clearExpiredNewAddress = async function (memberId: number) {
  const query = `
    UPDATE members
       SET email_verify_hash = null
     WHERE member_id = $1
       AND member_status <> 'applicant'
       AND email_verify_until < current_timestamp
  `
  return await runUpdateQuery(query, [memberId])
}

const verifyOldLoginMember = async function (
  memberId: MemberId,
  oldLogin: string
): Promise<{ member_id: string }[]> {
  const queryString = `
    SELECT member_id
      FROM members
     WHERE member_id = $1
       AND lower(trim(old_login)) = lower(trim($2))
       AND member_status > 'approved'
  `
  const filter = [memberId, oldLogin]
  return await runQuery(queryString, filter)
}

// the legacy reset link proved her inbox: consent, verification and the new
// password in one go. two updates, since the trigger refuses email_verified
// when the hash changes in the same statement
const resetLegacyPassword = async function (
  memberId: MemberId,
  oldLogin: string,
  token: string,
  password: string
): Promise<boolean> {
  return withTransaction(async (client) => {
    const found = await runQuery(
      `SELECT member_id
         FROM members
        WHERE member_id = $1
          AND lower(trim(old_login)) = lower(trim($2))
          AND member_status > 'approved'
          FOR UPDATE`,
      [memberId, oldLogin],
      client
    )
    if (found.length !== 1) {
      return false
    }
    await runUpdateQuery(
      `UPDATE members
          SET gdpr_consent = true
            , email_verify_hash = $2
        WHERE member_id = $1`,
      [memberId, hashLinkToken(token)],
      client
    )
    await runUpdateQuery(
      `UPDATE members
          SET email_verified = current_timestamp
            , pw_hash = crypt($2, gen_salt('bf'))
        WHERE member_id = $1`,
      [memberId, password],
      client
    )
    return true
  })
}

// where the legacy reset mail went; null once her email is verified
const getLegacyResetAddress = async function (
  memberId: MemberId
): Promise<string | null> {
  const queryString = `
    SELECT email_tobe
      FROM members
     WHERE member_id = $1
       AND old_login IS NOT NULL
       AND email_tobe IS NOT NULL
       AND member_status > 'approved'
  `
  const result = await runQuery<{ email_tobe: string }>(queryString, [memberId])
  return result[0]?.email_tobe ?? null
}

// cleared by the trigger once her email is verified
const hasOldLogin = async function (memberId: MemberId): Promise<boolean> {
  const queryString = `
    SELECT member_id
      FROM members
     WHERE member_id = $1
       AND old_login IS NOT NULL
       AND member_status > 'approved'
  `
  const result = await runQuery(queryString, [memberId])
  return result.length === 1
}

const destroyPasswordResetHash = async function (token: string) {
  const read = readLinkToken(token)
  if (!read) {
    return 0
  }
  const query = `
    UPDATE members
       SET pw_reset_hash = null
     WHERE member_id = $1
       AND pw_reset_hash = $2
  `
  return await runUpdateQuery(query, [read.memberId, read.hash])
}

const verifyPasswordResetHash = async function (
  token: string
): Promise<{ email: string; expired: boolean; gdpr_consent: boolean }[]> {
  const query = `
    SELECT pw_reset_until - current_timestamp < interval '0 seconds' AS expired
         , email
      FROM members
     WHERE member_id = $1
       AND pw_reset_hash = $2
  `
  const read = readLinkToken(token)
  if (!read) {
    return []
  }
  return await runQuery(query, [read.memberId, read.hash])
}

// returns the member id so the caller can revoke her sessions
const resetPassword = async function (
  token: string,
  password: string
): Promise<MemberId | null> {
  const read = readLinkToken(token)
  if (!read) {
    return null
  }
  const query = `
    UPDATE members
       SET pw_hash = crypt($3, gen_salt('bf'))
     WHERE member_id = $1
       AND pw_reset_hash = $2
       AND pw_reset_until > current_timestamp
    RETURNING member_id
  `
  const filter = [read.memberId, read.hash, password]
  const result = await runQuery<{ member_id: number }>(query, filter)
  const row = await fetchOne(result)
  return row ? String(row.member_id) : null
}

const createVerifyEmailHash = async function (
  memberId: MemberId,
  hash: string,
  email: string
) {
  const query = `
    UPDATE members
       SET email_tobe = $3
         , email_verify_hash = $2
     WHERE member_id = $1
  `
  const filter = [memberId, hash, email]
  return await runUpdateQuery(query, filter)
}

const checkVerifyEmailHash = async function (token: string) {
  const query = `
    SELECT member_id
         , email_verified
         , email_verify_until - current_timestamp < interval '0 seconds' AS expired
         , email_tobe
         , member_status
         , invited
      FROM members
     WHERE member_id = $1
       AND email_verify_hash = $2
  `
  const read = readLinkToken(token)
  if (!read) {
    return null
  }
  const result = await runQuery<{
    member_id: number
    email_verified: Date
    email_tobe: string | null
    expired: boolean
    member_status: MemberStatus
    invited: string | null
  }>(query, [read.memberId, read.hash])
  return fetchOne(result)
}

const getVerifyEmailState = async function (memberId: MemberId) {
  const query = `
    SELECT email_verified
         , email_tobe
      FROM members
     WHERE member_id = $1
  `
  const result = await runQuery<{
    email_verified: Date | null
    email_tobe: string | null
  }>(query, [memberId])
  return fetchOne(result)
}

const redeemVerifyEmailHash = async function (token: string) {
  const read = readLinkToken(token)
  if (!read) {
    return 0
  }
  // a trigger copies email_tobe to email once email_verified is set
  const query = `
    UPDATE members
       SET email_verified = current_timestamp
     WHERE member_id = $1
       AND email_verify_hash = $2
  `
  return await runUpdateQuery(query, [read.memberId, read.hash])
}

type LinkColumn = "email_verify_hash" | "account_hash" | "pw_reset_hash"

// why a link no longer matches, so its page can say what happened
type LinkState =
  | {
      found: "member"
      link: "current" | "replaced" | "used"
      memberStatus: MemberStatus
      invited: boolean
      accountCreated: boolean
    }
  | {
      found: "deleted"
      memberStatus: MemberStatus
      invited: boolean
      // maintenance deletes without admin_id; admins delete under their lock
      byAdmin: boolean
      declineType: DeclineType | null
    }

const getLinkState = async function (
  token: string,
  column: LinkColumn
): Promise<LinkState | null> {
  const read = readLinkToken(token)
  if (!read) {
    return null
  }
  const [member] = await runQuery<{
    link: "current" | "replaced" | "used"
    member_status: MemberStatus
    invited: boolean
    account_created: boolean
  }>(
    `SELECT CASE WHEN ${column} = $2 THEN 'current'
                 WHEN ${column} IS NOT NULL THEN 'replaced'
                 ELSE 'used'
            END AS link
          , member_status
          , invited IS NOT NULL AS invited
          , member_status > 'approved'::member_status AS account_created
       FROM members
      WHERE member_id = $1`,
    [read.memberId, read.hash]
  )
  if (member) {
    return {
      found: "member",
      link: member.link,
      memberStatus: member.member_status,
      invited: member.invited,
      accountCreated: member.account_created,
    }
  }
  const [deleted] = await runQuery<{
    member_status: MemberStatus
    invited: boolean
    by_admin: boolean
    decline_type: DeclineType | null
  }>(
    `SELECT member_status
          -- account creation keeps inviter_id: invited only until then
          , inviter_id IS NOT NULL
            AND member_status <= 'approved'::member_status AS invited
          , admin_id IS NOT NULL AS by_admin
          , decline_type
       FROM log
      WHERE member_id = $1
        AND action = 'delete row'
      ORDER BY ts DESC
      LIMIT 1`,
    [read.memberId]
  )
  if (deleted) {
    return {
      found: "deleted",
      memberStatus: deleted.member_status,
      invited: deleted.invited,
      byAdmin: deleted.by_admin,
      declineType: deleted.decline_type,
    }
  }
  return null
}

const checkCurrentPassword = async function (
  memberId: MemberId,
  currentPassword: string
): Promise<boolean> {
  const query = `
    SELECT member_id
      FROM members
     WHERE member_id = $1
           AND pw_hash = fp_admin.crypt($2, pw_hash)
  `
  const filter = [memberId, currentPassword]
  const result = await runQuery<{ member_id: number }>(query, filter)
  return result.length > 0
}

// an open reset link goes first: the trigger refuses a new password while an
// expired one is set, and a changed password makes it pointless anyway
const updateCurrentPassword = async function (
  memberId: MemberId,
  currentPassword: string,
  newPassword: string
) {
  return withTransaction(async (client) => {
    await runUpdateQuery(
      `UPDATE members
          SET pw_reset_hash = null
        WHERE member_id = $1
          AND pw_hash = fp_admin.crypt($2, pw_hash)
          AND pw_reset_hash IS NOT NULL`,
      [memberId, currentPassword],
      client
    )
    return await runUpdateQuery(
      `UPDATE members
          SET pw_hash = fp_admin.crypt($3, fp_admin.gen_salt('bf'))
        WHERE member_id = $1
          AND pw_hash = fp_admin.crypt($2, pw_hash)`,
      [memberId, currentPassword, newPassword],
      client
    )
  })
}

const checkEmailExists = async function (email: string): Promise<boolean> {
  const query = `
    SELECT email
      FROM members
     WHERE email = $1
           OR email_tobe = $1
  `
  const result = await runQuery<{ count: string }>(query, [email])
  return result.length > 0
}

// role and status as they are now, for session validation
interface SessionMember {
  memberId: string
  email: string
  slug: string
  role: string | null
  isAdmin: boolean
}

const getMemberById = async function (
  memberId: string
): Promise<SessionMember | null> {
  const query = `
    SELECT member_id AS "memberId"
         , email
         , slug
         , CASE
             WHEN admin_status >= 'approval'
             THEN admin_status::text
             WHEN member_status >= 'member'
             THEN 'member'
           END AS role
         , admin_status >= 'approval' AS "isAdmin"
      FROM members
     WHERE member_id = $1
       AND member_status > 'approved'
  `
  const result = await runQuery<SessionMember>(query, [memberId])
  return fetchOne(result)
}

export type { LinkState }
export {
  login,
  checkCurrentPassword,
  checkEmailExists,
  checkVerifyEmailHash,
  getLinkState,
  clearExpiredNewAddress,
  createPasswordResetHash,
  createVerifyEmailHash,
  destroyPasswordResetHash,
  findPossibleMemberByEmail,
  getLegacyResetAddress,
  getMemberById,
  getVerifyEmailState,
  hasOldLogin,
  verifyOldLoginMember,
  verifyPasswordResetHash,
  redeemVerifyEmailHash,
  resetLegacyPassword,
  resetPassword,
  updateCurrentPassword,
  AuthenticationFailure,
}

export type { PossibleMember }
