/*
 * Functions to handle interactions between database and application
 */
import type User from "../../interfaces/User"
import { runQuery, runUpdateQuery } from "../db"
import { consentToGdpr } from "./memberModel"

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
         , member_id as memberId
         , admin_status as adminStatus
         , member_status as memberStatus
         , email_verified as emailVerified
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
         , member_id as memberId
         , admin_status as adminStatus
         , member_status as memberStatus
         , email_verified as emailVerified
      FROM members
     WHERE email = $1
       AND member_status > 'applicant'
       AND pw_hash = fp_admin.crypt($2, pw_hash)
  `
  const filter = [email, password]
  return await runQuery(queryString, filter)
}

const adminLogin = async function (password: string, email: string) {
  const queryString = `
    SELECT email
      FROM members
     WHERE email = $1
       AND admin_status >= 'admin'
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
  `
  const filter = [email, token, validMinutes.toString()]
  return await runUpdateQuery(query, filter)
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
    SELECT email
         , pw_reset_until - current_timestamp < interval '0 seconds' as expired
         , gdpr_consent
      FROM members
     WHERE pw_reset_hash = crypt($1, pw_reset_hash)
  `
  const filter = [token]
  return await runQuery(query, filter)
}

const resetPassword = async function (token: string, password: string) {
  const result = await consentToGdpr(token)
  if (!result) {
    return
  }

  // TODO check for token expiration
  const query = `
    UPDATE members
       SET pw_hash = crypt($2, gen_salt('bf'))
         , pw_reset_hash = null
         , pw_reset_until = null
     WHERE pw_reset_hash = crypt($1, pw_reset_hash)
  `
  const filter = [token, password]
  return await runUpdateQuery(query, filter)
}

const createVerifyEmailHash = async function (
  member_id: string,
  token: string,
  email: string,
  validMinutes = 15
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
         , email_verify_until - current_timestamp < interval '0 seconds' as expired
         , email_verify_hash = crypt($2, email_verify_hash) as matched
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
    matched: boolean
  }>(query, filter)
  return queryOne(result)
}

const redeemVerifyEmailHash = async function (token: string) {
  const query = `
    UPDATE members
       SET email_verified = current_timestamp
     WHERE email_verify_hash = crypt($1, email_verify_hash)
       AND member_status > 'applicant'
  `
  const filter = [token]
  return await runUpdateQuery(query, filter)
}

export {
  login,
  checkVerifyEmailHash,
  createPasswordResetHash,
  createVerifyEmailHash,
  destroyPasswordResetHash,
  verifyPasswordResetHash,
  redeemVerifyEmailHash,
  resetPassword,
  AuthenticationFailure,
}
