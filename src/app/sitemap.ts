import type { MetadataRoute } from "next"
import { getSitemapData } from "@/db/models/memberModel"
import { staticPages } from "@/components/sitemap/staticPages"
import { getBaseUrl } from "@/lib/app"
const baseUrl = getBaseUrl()

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const sitemapData = await getSitemapData()
  const staticList = await staticPages()
  const routes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.5,
    },
    ...staticList,
  ]

  sitemapData.forEach((item) => {
    routes.push({
      url: `${baseUrl}/p/${item.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.5,
    })
  })
  return routes
}
