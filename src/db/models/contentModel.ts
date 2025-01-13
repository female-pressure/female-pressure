import { runQuery } from "../db"
import type Category from "../../interfaces/models/content"

const linkPageItems = async (): Promise<Category[]> => {
  const query = `
  SELECT c.cat_title AS cat_title
       , json_agg(
           json_build_object(
             'link_name', l.link_name,
             'link', l.link,
             'language', l.language
           )
         ) AS links
    FROM links l
    JOIN categories c ON l.category = c.category
GROUP BY c.cat_title
ORDER BY c.cat_title
    `

  return await runQuery(query)
}

export { linkPageItems }
