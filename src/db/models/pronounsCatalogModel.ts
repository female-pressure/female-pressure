import { runQuery } from "../db"

async function getPronouns() {
  const query = `
      SELECT pronoun
        FROM pronouns_catalog
  `
  const result = await runQuery<{ pronoun: string }>(query)
  return result.map((r) => r.pronoun)
}

export { getPronouns }
