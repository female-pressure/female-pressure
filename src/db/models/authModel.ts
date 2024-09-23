/*
 * Functions to handle interactions between database and application
 */
import type User from "../../interfaces/User"
import { runQuery, runUpdateQuery } from "../db"

class AuthenticationFailure extends Error {
  constructor(message: string) {
    super(message)
  }
}

const login = async function (
  emailOrUsername: string,
  password: string
): Promise<User | null> {
  let result = await loginWithEmail(emailOrUsername, password)
  if (result.length === 0) {
    result = await loginWithUsername(emailOrUsername, password)
  }
  return new Promise((resolve) => {
    if (result.length === 0) {
      resolve(null)
    }
    resolve(result[0])
  })
}

const loginWithUsername = async function (
  username: string,
  password: string
): Promise<User[]> {
  const queryString = `
    SELECT email
         , admin_status as adminStatus
         , member_status as memberStatus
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
         , admin_status as adminStatus
         , member_status as memberStatus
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

const createPasswordResetHash = async function (email: string, token: string) {
  const createPwResetHashQuery = `
    UPDATE members
       SET pw_reset_hash = crypt($2, gen_salt('bf'))
         , pw_reset_until = current_timestamp + (15 * interval '1 minute')
     WHERE email = $1
       AND member_status > 'applicant'
  `
  const filter = [email, token]
  return await runUpdateQuery(createPwResetHashQuery, filter)
}

const destroyPasswordResetHash = async function (token: string) {
  const queryString = `
    UPDATE members
       SET pw_reset_hash = null
         , pw_reset_until = null
     WHERE pw_reset_hash = crypt($1, pw_reset_hash)
  `
  const filter = [token]
  return await runUpdateQuery(queryString, filter)
}

const verifyPasswordResetHash = async function (
  token: string
): Promise<{ email: string; expired: boolean; gdpr_consent: boolean }[]> {
  const queryString = `
    SELECT email
         , pw_reset_until - current_timestamp < interval '0 seconds' as expired
         , gdpr_consent
      FROM members
     WHERE pw_reset_hash = crypt($1, pw_reset_hash)
  `
  const filter = [token]
  return await runQuery(queryString, filter)
}

const consentToGdpr = async function (token: string) {
  const queryString = `
    UPDATE members
       SET gdpr_consent = true
     WHERE pw_reset_hash = crypt($1, pw_reset_hash)
  `
  const filter = [token]
  return await runUpdateQuery(queryString, filter)
}

const resetPassword = async function (token: string, password: string) {
  const result = await consentToGdpr(token)
  if (!result) {
    return
  }

  // TODO check for token expiration
  const queryString = `
    UPDATE members
       SET pw_hash = crypt($2, gen_salt('bf'))
         , pw_reset_hash = null
         , pw_reset_until = null
     WHERE pw_reset_hash = crypt($1, pw_reset_hash)
  `
  const filter = [token, password]
  return await runUpdateQuery(queryString, filter)
}

export {
  login,
  createPasswordResetHash,
  destroyPasswordResetHash,
  verifyPasswordResetHash,
  resetPassword,
  AuthenticationFailure,
}
