import type { DeletedProfile } from "@/interfaces/models/memberApplication"

import { runQuery } from "../db"

export async function fetchDeletedProfiles(): Promise<DeletedProfile[]> {
  const queryString = `
      SELECT ts
           , member_id
           , COALESCE(nickname, first_name) AS greeting_name
           , display_name
           , COALESCE(email, email_tobe) AS email_address
        FROM log
       WHERE action = 'delete row'
         AND member_status >= 'member'
    ORDER BY ts DESC
  `
  return await runQuery<DeletedProfile>(queryString)
}
