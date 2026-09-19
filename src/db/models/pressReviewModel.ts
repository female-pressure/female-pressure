import { runQuery, runUpdateQuery } from "../db"
import { rowVersionSql, type SaveOutcome } from "../rowVersion"
import type PressReview from "@/interfaces/models/pressReview"
import { webLinkForStorage } from "@/lib/webLinkForStorage"

type PressReviewInsert = PressReview

// The composite primary key (date, journal, article) identifying a row.
type PressReviewKey = Pick<PressReviewInsert, "date" | "journal" | "article">

// withVersion for the admin page only: the public press review has no use for
// the row versions
const pressReviewItems = async ({
  withVersion = false,
}: { withVersion?: boolean } = {}): Promise<PressReview[]> => {
  const query = `
SELECT
    date::text AS date, journal, article, art_link, iso2, author
    ${withVersion ? `, ${rowVersionSql("p")} AS version` : ""}
  FROM press p
  ORDER BY date DESC
    `

  return await runQuery<PressReview>(query)
}

const pressReviewExists = async (
  date: string,
  journal: string,
  article: string
): Promise<boolean> => {
  const rows = await runQuery<{ exists: boolean }>(
    `SELECT EXISTS (
       SELECT FROM press WHERE date = $1 AND journal = $2 AND article = $3
     ) AS exists`,
    [date, journal, article]
  )
  return rows[0]?.exists ?? false
}

const insertPressReview = async (item: PressReviewInsert): Promise<void> => {
  await runUpdateQuery(
    `
INSERT INTO press (date, journal, article, art_link, iso2, author)
VALUES ($1, $2, $3, $4, $5, $6)
    `,
    [
      item.date,
      item.journal,
      item.article,
      item.art_link ? webLinkForStorage(item.art_link) : null,
      item.iso2,
      item.author,
    ]
  )
}

const updatePressReview = async (
  original: PressReviewKey,
  item: PressReviewInsert,
  version: string
): Promise<SaveOutcome> => {
  const rowCount = await runUpdateQuery(
    `
UPDATE press p
SET date = $1, journal = $2, article = $3, art_link = $4, iso2 = $5, author = $6
WHERE date = $7 AND journal = $8 AND article = $9
  AND ${rowVersionSql("p")} = $10
    `,
    [
      item.date,
      item.journal,
      item.article,
      item.art_link ? webLinkForStorage(item.art_link) : null,
      item.iso2,
      item.author,
      original.date,
      original.journal,
      original.article,
      version,
    ]
  )
  if (rowCount === 1) {
    return "saved"
  }
  return (await pressReviewExists(
    original.date,
    original.journal,
    original.article
  ))
    ? "changed"
    : "gone"
}

const deletePressReview = async (
  date: string,
  journal: string,
  article: string
): Promise<boolean> => {
  const rowCount = await runUpdateQuery(
    `DELETE FROM press WHERE date = $1 AND journal = $2 AND article = $3`,
    [date, journal, article]
  )
  return rowCount === 1
}

export {
  pressReviewItems,
  pressReviewExists,
  insertPressReview,
  updatePressReview,
  deletePressReview,
}
