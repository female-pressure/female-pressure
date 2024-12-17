import Member from "../../interfaces/Member"
import { runQuery, runUpdateQuery } from "../db"

const consentToGdpr = async function (member_id: string) {
  const query = `
    UPDATE members
       SET gdpr_consent = true
     WHERE member_id = $1 
  `
  const filter = [member_id]
  return await runUpdateQuery(query, filter)
}

const fetchMemberByEmail = async function (
  email: string
): Promise<Member | null> {
  const queryString = `
    SELECT email
         , member_id
         , disclose_email
         , first_name
         , disclose_first_name
         , last_name
         , disclose_last_name
         , nickname
         , disclose_nickname
         , phone
         , disclose_phone
         , pronouns
         , disclose_pronouns
         , blurb
         , year_deceased
         , special_gender
         , gender_explain
      FROM members
     WHERE email = $1
       AND member_status > 'applicant'
  `
  const filter = [email]
  const result = await runQuery(queryString, filter)
  if (result.length < 1 || result.length > 1) {
    return null
  }
  return result[0] as Member
}

const getMember = async function (memberId: string): Promise<Member | null> {
  const queryString = `
    SELECT email
         , first_name
         , last_name
         , nickname
      FROM members
     WHERE member_id = $1
       AND member_status > 'applicant'
  `
  const filter = [memberId]
  const result = await runQuery(queryString, filter)
  if (result.length < 1 || result.length > 1) {
    return null
  }
  return result[0] as Member
}

export { consentToGdpr, fetchMemberByEmail, getMember }
