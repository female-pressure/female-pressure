import type { DeclinedApplication } from "@/interfaces/models/declinedApplication"

import { runQuery } from "../db"

// declined or deleted by an admin: admins act under their lock, so admin_id is
// set; expired applications are deleted without it, withdrawn invites carry
// inviter_id
export async function fetchDeclinedApplications(): Promise<
  DeclinedApplication[]
> {
  const queryString = `
     SELECT l.ts
          , l.member_id
          , l.created
          , l.first_name
          , l.last_name
          , l.display_name
          , l.email
          , l.web_link
          , l.special_gender
          , l.gender_explain
          , l.join_motive
          , l.workfields
          , l.comment
          , l.decline_type
          , l.admin_id
          , n.name AS declined_by_name
       FROM log l
       LEFT JOIN names n
         ON n.member_id = l.admin_id
        AND n.name_type = 'display_name'
      WHERE l.action = 'delete row'
        AND l.member_status = 'applicant'
        AND l.admin_id IS NOT NULL
        AND l.inviter_id IS NULL
        AND l.ts > current_timestamp - interval '1 year'
   ORDER BY l.ts DESC
  `
  return await runQuery<DeclinedApplication>(queryString)
}
