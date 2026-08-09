import { cache } from "react"
import { runQuery } from "../db"

export interface IconLink {
  name: string
  icon_svg: string
  dom_parts: string[]
}

// Cache the query results for 1 hour
const CACHE_TTL = 60 * 60 * 1000 // 1 hour in milliseconds
let cachedData: IconLink[] | null = null
let lastFetchTime = 0

export const getIconLinks = cache(async (): Promise<IconLink[]> => {
  // Return cached data if it's still valid
  const now = Date.now()
  if (cachedData && now - lastFetchTime < CACHE_TTL) {
    return cachedData
  }

  try {
    const query = `
      SELECT mc.name,
             mc.icon_svg,
             array_agg(md.dom_part) AS dom_parts
        FROM media_catalog mc
   LEFT JOIN media_dom md
             ON mc.name = md.name
    GROUP BY mc.name
    ORDER BY mc.name
    `
    const results = await runQuery<IconLink>(query)

    // Update cache
    cachedData = results
    lastFetchTime = now

    return results
  } catch (error) {
    // Return cached data if available, even if expired
    if (cachedData) {
      return cachedData
    }
    throw error
  }
})

// TODO: replace with Next.js `revalidateTag`-based invalidation once the
// social-media catalog admin page exists. This in-memory cache is per-worker,
// so the manual reset below only clears the current worker's copy.
export const revalidateIconLinks = () => {
  cachedData = null
  lastFetchTime = 0
}
