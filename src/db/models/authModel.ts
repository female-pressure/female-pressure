/*
 * Functions to handle user authentication interactions between database and
 * application
 */
import type User from "@/interfaces/User"
import type MemberStatus from "@/interfaces/MemberStatus"
import type VerifyEmailMember from "@/interfaces/VerifyEmailMember"
import { fetchOne, runQuery, runUpdateQuery } from "../db"

type MemberId = string

class AuthenticationFailure extends Error {
  constructor(message: string) {
    super(message)
  }
}

/*
 * Try to log a member in with either their email address or – if they are
 * migrated legacy members – their old_login
 */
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
  return await runQuery(queryString, filter)
}

/*
 * Sets the password reset hash and returns one row per member it matched, so
 * the caller can both count the matches (none / one / the impossible several)
 * and greet the member by name in the reset email.
 */
const createPasswordResetHash = async function (email: string, token: string) {
  const query = `
    UPDATE members
       SET pw_reset_hash = crypt($2, gen_salt('bf'))
     WHERE email = $1
       AND member_status > 'approved'
       AND old_login IS NULL
 RETURNING coalesce(nickname, first_name) AS greeting_name
  `
  const filter = [email, token]
  return await runQuery<{ greeting_name: string | null }>(query, filter)
}

/*
 * Find another possible user for password reset, previously excluded by the
 * createPasswordHash function, to be able to report meaningfull context
 * back to the user who requested the password reset.
 * maybe they weren't a fully qualified member to begin with, but an applicant
 * or a migrated legacy member
 */
const findPossibleMemberByEmail = async function (email: string): Promise<{
  member_id: number
  old_login: string | null
  member_status: MemberStatus
} | null> {
  const queryString = `
    SELECT member_id
         , old_login
         , member_status
      FROM members
     WHERE email_tobe = $1
           OR email = $1
  `
  const filter = [email]
  const result = await runQuery<{
    member_id: number
    old_login: string | null
    member_status: MemberStatus
  }>(queryString, filter)
  return fetchOne(result)
}

const verifyOldLoginMember = async function (
  memberId: MemberId,
  oldLogin: string
): Promise<{ member_id: string }[]> {
  const queryString = `
    SELECT member_id
      FROM members
     WHERE member_id = $1
       AND old_login = $2
       AND member_status > 'approved'
  `
  const filter = [memberId, oldLogin]
  return await runQuery(queryString, filter)
}

const destroyPasswordResetHash = async function (token: string) {
  const query = `
    UPDATE members
       SET pw_reset_hash = null
     WHERE pw_reset_hash = crypt($1, pw_reset_hash)
  `
  const filter = [token]
  return await runUpdateQuery(query, filter)
}

const verifyPasswordResetHash = async function (
  token: string
): Promise<{ email: string; expired: boolean; gdpr_consent: boolean }[]> {
  const query = `
    SELECT pw_reset_until - current_timestamp < interval '0 seconds' AS expired
      FROM members
     WHERE pw_reset_hash = crypt($1, pw_reset_hash)
  `
  const filter = [token]
  return await runQuery(query, filter)
}

/**
 * Set a new password from a reset link. Returns the member id of the account
 * that was reset (so the caller can revoke that member's sessions), or null
 * when the token is unknown or expired.
 */
const resetPassword = async function (
  token: string,
  password: string
): Promise<MemberId | null> {
  const query = `
    UPDATE members
       SET pw_hash = crypt($2, gen_salt('bf'))
     WHERE pw_reset_hash = crypt($1, pw_reset_hash)
       AND pw_reset_until > current_timestamp
    RETURNING member_id
  `
  const filter = [token, password]
  const result = await runQuery<{ member_id: number }>(query, filter)
  const row = await fetchOne(result)
  return row ? String(row.member_id) : null
}

const createVerifyEmailHash = async function (
  memberId: MemberId,
  token: string,
  email: string
) {
  const query = `
    UPDATE members
       SET email_tobe = $3
         , email_verify_hash = crypt($2, gen_salt('bf'))
     WHERE member_id = $1
  `
  const filter = [memberId, token, email]
  return await runUpdateQuery(query, filter)
}

const checkVerifyEmailHash = async function (params: VerifyEmailMember) {
  const query = `
    SELECT email_verified
         , email_verify_until - current_timestamp < interval '0 seconds' AS expired
         , email_verify_hash is not null AS has_verify_hash
         , email_verify_hash = crypt($2, email_verify_hash) AS matched
         , email_tobe
         , member_status
         , invited
      FROM members
     WHERE member_id = $1
     LIMIT 1
  `
  const filter = [params.memberId, params.randomString]
  const result = await runQuery<{
    email_verified: Date
    email_tobe: string | null
    expired: boolean
    has_verify_hash: boolean
    matched: boolean
    member_status: MemberStatus
    invited: string | null
  }>(query, filter)
  return fetchOne(result)
}

const redeemVerifyEmailHash = async function (token: string) {
  // Note: The update_members database trigger automatically copies
  // email_tobe to email when email_verified is set
  const query = `
    UPDATE members
       SET email_verified = current_timestamp
     WHERE email_verify_hash = crypt($1, email_verify_hash)
  `
  return await runUpdateQuery(query, [token])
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

const updateCurrentPassword = async function (
  memberId: MemberId,
  currentPassword: string,
  newPassword: string
) {
  const query = `
    UPDATE members
       SET pw_hash = fp_admin.crypt($3, pw_hash)
     WHERE member_id = $1
           AND pw_hash = fp_admin.crypt($2, pw_hash)
  `
  const data = [memberId, currentPassword, newPassword]
  return await runUpdateQuery(query, data)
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

/**
 * Get member by ID for session validation.
 * Returns current role/status from database on every request.
 */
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

export {
  login,
  checkCurrentPassword,
  checkEmailExists,
  checkVerifyEmailHash,
  createPasswordResetHash,
  createVerifyEmailHash,
  destroyPasswordResetHash,
  findPossibleMemberByEmail,
  getMemberById,
  verifyOldLoginMember,
  verifyPasswordResetHash,
  redeemVerifyEmailHash,
  resetPassword,
  updateCurrentPassword,
  AuthenticationFailure,
}
