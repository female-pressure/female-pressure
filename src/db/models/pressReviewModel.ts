import { runQuery } from "../db"
import type PressReview from "../../interfaces/models/pressReview"

const pressReviewItems = async (): Promise<PressReview[]> => {
  const query = `
SELECT 
    date,journal, article, art_link, iso2, author

  FROM press
  order by date DESC
    `

  return await runQuery(query)
}

export { pressReviewItems }
