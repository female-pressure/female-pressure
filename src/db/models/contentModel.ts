import { runQuery } from "../db"
import type Category from "../../interfaces/models/content"

const linkPageItems = async (): Promise<Category[]> => {
  const query = `
    SELECT
      category,
      json_agg(
        json_build_object(
          'link_name', link_name,
          'link', link,
          'language', language
        )
      ) AS links
    FROM links
    GROUP BY category
    ORDER BY category;
    `

  return await runQuery(query)
}

export { linkPageItems }
