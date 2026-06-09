import type { DeletedProfile } from "@/interfaces/models/deletedProfile"

import { runQuery } from "../db"

export async function fetchDeletedProfiles(): Promise<DeletedProfile[]> {
  const queryString = `
     SELECT l.ts
          , l.member_id
          , COALESCE(l.nickname, l.first_name) AS greeting_name
          , l.display_name
          , COALESCE(l.email, l.email_tobe) AS email_address
          , COALESCE(
              l.web_link,
              (
                SELECT previous.web_link
                FROM log previous
                WHERE previous.member_id = l.member_id
                  AND previous.web_link IS NOT NULL
                ORDER BY previous.ts DESC
                LIMIT 1
              )
            ) AS web_link
          , l.leave_motive
     FROM log l
     WHERE l.action = 'delete row'
     AND l.member_status >= 'member'
     ORDER BY l.ts DESC
  `
  return await runQuery<DeletedProfile>(queryString)
}
