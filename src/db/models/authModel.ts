/*
 * Functions to handle interactions between database and application
 */
import type User from "../../interfaces/User"
import type MemberStatus from "../../interfaces/MemberStatus"
import { runQuery, runUpdateQuery } from "../db"

class AuthenticationFailure extends Error {
  constructor(message: string) {
    super(message)
  }
}

const queryOne = <T>(result: T[]): Promise<T | null> =>
  new Promise((resolve) => {
    if (result.length === 0) {
      resolve(null)
    }
    resolve(result[0])
  })

const login = async function (
  emailOrUsername: string,
  password: string
): Promise<User | null> {
  let result = await loginWithEmail(emailOrUsername, password)
  if (result.length === 0) {
    result = await loginWithUsername(emailOrUsername, password)
  }
  return queryOne(result)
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
             WHEN admin_status = 'superadmin'
             THEN 'superadmin'
             WHEN admin_status IS NOT NULL
             THEN 'admin'
             WHEN member_status >= 'member'
             THEN 'member'
           END AS role
         , slug
      FROM members
     WHERE old_login = $1
       AND member_status > 'applicant'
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
             WHEN admin_status = 'superadmin'
             THEN 'superadmin'
             WHEN admin_status IS NOT NULL
             THEN 'admin'
             WHEN member_status >= 'member'
             THEN 'member'
           END AS role
         , slug
      FROM members
     WHERE email = $1
       AND member_status > 'applicant'
       AND pw_hash = fp_admin.crypt($2, pw_hash)
  `
  const filter = [email, password]
  return await runQuery(queryString, filter)
}

const createPasswordResetHash = async function (
  email: string,
  token: string,
  validMinutes = 15
) {
  const query = `
    UPDATE members
       SET pw_reset_hash = crypt($2, gen_salt('bf'))
         , pw_reset_until = current_timestamp + ($3 * interval '1 minute')
     WHERE email = $1
       AND member_status > 'applicant'
       AND old_login IS NULL
  `
  const filter = [email, token, validMinutes.toString()]
  return await runUpdateQuery(query, filter)
}

const lookupWithEmailTobe = async function (
  emailTobe: string
): Promise<
  { member_id: number; old_login: string | null; member_status: MemberStatus }[]
> {
  const queryString = `
    SELECT member_id
         , old_login
         , member_status
      FROM members
     WHERE email_tobe = $1
       AND member_status > 'applicant'
       AND old_login IS NOT NULL
  `
  const filter = [emailTobe]
  return await runQuery(queryString, filter)
}

const verifyOldLoginMember = async function (
  memberId: string,
  oldLogin: string
): Promise<{ member_id: string }[]> {
  const queryString = `
    SELECT member_id
      FROM members
     WHERE member_id = $1
       AND old_login = $2
       AND member_status > 'applicant'
  `
  const filter = [memberId, oldLogin]
  return await runQuery(queryString, filter)
}

const destroyPasswordResetHash = async function (token: string) {
  const query = `
    UPDATE members
       SET pw_reset_hash = null
         , pw_reset_until = null
     WHERE pw_reset_hash = crypt($1, pw_reset_hash)
  `
  const filter = [token]
  return await runUpdateQuery(query, filter)
}

const verifyPasswordResetHash = async function (
  token: string
): Promise<{ email: string; expired: boolean; gdpr_consent: boolean }[]> {
  const query = `
    SELECT pw_reset_until - current_timestamp < interval '0 seconds' as expired
      FROM members
     WHERE pw_reset_hash = crypt($1, pw_reset_hash)
  `
  const filter = [token]
  return await runQuery(query, filter)
}

const resetPassword = async function (token: string, password: string) {
  // TODO check for token expiration
  const query = `
    UPDATE members
       SET pw_hash = crypt($2, gen_salt('bf'))
     WHERE pw_reset_hash = crypt($1, pw_reset_hash)
  `
  const filter = [token, password]
  return await runUpdateQuery(query, filter)
}

const createVerifyEmailHash = async function (
  member_id: string,
  token: string,
  email: string,
  validMinutes = 60
) {
  const query = `
    UPDATE members
       SET email_tobe = $3
         , email_verify_hash = crypt($2, gen_salt('bf'))
         , email_verify_until = current_timestamp + ($4 * interval '1 minute')
     WHERE member_id = $1
       AND member_status > 'applicant'
  `
  const filter = [member_id, token, email, validMinutes.toString()]
  return await runUpdateQuery(query, filter)
}

const checkVerifyEmailHash = async function (params: {
  memberId: string
  randomString: string
}) {
  const query = `
    SELECT email_verified
         , email_verify_until - current_timestamp < interval '0 seconds' AS expired
         , email_verify_hash is not null AS has_verify_hash
         , email_verify_hash = crypt($2, email_verify_hash) AS matched
         , email_tobe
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
  }>(query, filter)
  return queryOne(result)
}

const redeemVerifyEmailHash = async function (token: string) {
  // Note: The update_members database trigger automatically copies
  // email_tobe to email when email_verified is set
  const query = `
    UPDATE members
       SET email_verified = current_timestamp
     WHERE email_verify_hash = crypt($1, email_verify_hash)
           AND member_status > 'applicant'
  `
  return await runUpdateQuery(query, [token])
}

const checkCurrentPassword = async function (
  memberId: string,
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
  memberId: string,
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

export {
  login,
  checkCurrentPassword,
  checkEmailExists,
  checkVerifyEmailHash,
  createPasswordResetHash,
  createVerifyEmailHash,
  destroyPasswordResetHash,
  lookupWithEmailTobe,
  verifyOldLoginMember,
  verifyPasswordResetHash,
  redeemVerifyEmailHash,
  resetPassword,
  updateCurrentPassword,
  AuthenticationFailure,
}
