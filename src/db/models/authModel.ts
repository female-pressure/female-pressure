/*
 * userModel.js
 * Functions to handle interactions between data model and returned data
 */
import User from "../../interfaces/User"
import { runQuery } from "../db"

/**********************************************************************
 * get user login data from the database
 *********************************************************************/
const login = async function (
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
  const result = await runQuery(createPwResetHashQuery, filter)
  if (!result) {
    // password hash creation did not work out
    return null
  }
  return token
}

const verifyPasswordResetHash = async function (token: string) {
  const queryString = `
    SELECT email
         , pw_reset_until - current_timestamp < interval '0 seconds' as expired
      FROM members
     WHERE pw_reset_hash = crypt($1, pw_reset_hash)
  `
  const filter = [token]
  return await runQuery(queryString, filter)
}

export { login, adminLogin, createPasswordResetHash, verifyPasswordResetHash }
