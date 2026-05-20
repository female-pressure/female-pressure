import { runQuery, runUpdateQuery } from "../db"

async function getComment(memberId: string): Promise<string | null> {
  const sql = `
    SELECT comment
      FROM members
     WHERE member_id = $1
  `
  const result = await runQuery<{ comment: string }>(sql, [memberId])
  return result.length > 0 ? result[0].comment : null
}

async function setComment(memberId: string, comment: string) {
  const sql = `
    UPDATE members
       SET comment = $2
     WHERE member_id = $1
  `
  return runUpdateQuery(sql, [memberId, comment])
}

export { getComment, setComment }
