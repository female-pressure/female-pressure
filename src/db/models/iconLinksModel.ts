// lib/getIconLinks.ts
import { runQuery } from "../db"
import { cache } from "react"

export interface IconLink {
  name: string
  icon_svg: string
  dom_parts: string[]
}

export const getIconLinks = cache(async (): Promise<IconLink[]> => {
  const query = `
    SELECT 
        mc.name, 
        mc.icon_svg,
        array_agg(md.dom_part) AS dom_parts
    FROM 
        media_catalog mc
    LEFT JOIN 
        media_dom md
    ON 
        mc.name = md.name
    GROUP BY 
        mc.name
    ORDER BY 
        mc.name;
  `

  return await runQuery(query)
})
