import type { DeletedProfile } from "@/interfaces/models/deletedProfile"

import { runQuery } from "../db"

export async function fetchDeletedProfiles(): Promise<DeletedProfile[]> {
  const queryString = `
     SELECT l.ts
          , l.member_id
          , COALESCE(l.nickname, l.first_name) AS greeting_name
          , l.display_name
          , COALESCE(l.email, l.email_tobe) AS email_address
          , l.web_link
          , l.leave_motive
          , l.comment
          , l.admin_id
          , n.name AS deleted_by_name
     FROM log l
     LEFT JOIN names n
       ON n.member_id = l.admin_id
      AND n.name_type = 'display_name'
     WHERE l.action = 'delete row'
     AND l.member_status >= 'member'
     AND l.ts > current_timestamp - interval '1 year'
     ORDER BY l.ts DESC
  `
  return await runQuery<DeletedProfile>(queryString)
}
