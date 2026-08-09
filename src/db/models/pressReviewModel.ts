import { runQuery, runUpdateQuery } from "../db"
import type PressReview from "../../interfaces/models/pressReview"

// A press row as stored: journal and article are the required parts of the
// primary key; art_link, iso2 and author are optional (nullable) in the table.
export interface PressReviewRow {
  date: Date
  journal: string
  article: string
  art_link: string | null
  iso2: string | null
  author: string | null
}

// The composite primary key (date, journal, article) identifying a row.
export interface PressReviewKey {
  date: string
  journal: string
  article: string
}

export interface PressReviewInsert {
  date: string
  journal: string
  article: string
  art_link: string | null
  iso2: string | null
  author: string | null
}

const pressReviewItems = async (): Promise<PressReview[]> => {
  const query = `
SELECT
    date, journal, article, art_link, iso2, author
  FROM press
  ORDER BY date DESC
    `

  return await runQuery(query)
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
      item.art_link,
      item.iso2,
      item.author,
    ]
  )
}

const updatePressReview = async (
  original: PressReviewKey,
  item: PressReviewInsert
): Promise<boolean> => {
  const rowCount = await runUpdateQuery(
    `
UPDATE press
SET date = $1, journal = $2, article = $3, art_link = $4, iso2 = $5, author = $6
WHERE date = $7 AND journal = $8 AND article = $9
    `,
    [
      item.date,
      item.journal,
      item.article,
      item.art_link,
      item.iso2,
      item.author,
      original.date,
      original.journal,
      original.article,
    ]
  )
  return rowCount === 1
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
