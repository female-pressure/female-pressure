import { joinFormSchema } from "@/lib/validation/schemas"
import { z } from "zod"
import { pool } from "../db"

type MemberApplication = z.infer<typeof joinFormSchema>

type MemberId = string

async function setPrimaryWeblink(memberId: MemberId, url: string) {
  const setPrimaryWebLinkQuery = `
      INSERT INTO names (
          member_id
        , web_link
        , name_type
        , rank
      )
      VALUES (
          $1
        , $2
        , 'link'
        , 1
      )
  `
  await pool.query(setPrimaryWebLinkQuery, [memberId, url])
}

async function createMemberApplication(
  data: MemberApplication
): Promise<MemberId | null> {
  const {
    email,
    first_name,
    last_name,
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
        , join_motive
        , gender_explain
        , special_gender
        , gdpr_consent
        , subscribe_ml
        , member_status
      )
      VALUES (
          $1
        , $2
        , $3
        , $4
        , $5
        , $6
        , $7
        , $8
        , 'applicant'
      )
      RETURNING member_id
  `
  const result = await pool.query(queryString, [
    email,
    first_name,
    last_name,
    joinMotive || null,
    genderDetail || null,
    genderQuestion === "yes",
    gdprConsent,
    mailingList,
  ])
  return result.rows[0].member_id
}

export { createMemberApplication, setPrimaryWeblink }
