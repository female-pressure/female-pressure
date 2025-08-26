import type { MetadataRoute } from "next"
import { getSitemapData } from "../db/models/memberModel"

const baseUrl = process.env.BASE_URL || "http://localhost:3000"

const includePages = [
  "about",
  "code-of-conduct",
  "components",
  "event-guidelines",
  "events",
  "faq",
  "imprint",
  "gdpr",
  "interactive-map",
  "links",
  "projects",
  "search",
  "feedback",
  "projects/japan-tour",
  "projects/rojava",
  "projects/japan-tour/tourgallery",
  "projects/die-vorspielservice",
  "projects/opensounds",
  "projects/dvd1",
  "projects/dvd1/stills",
  "/merch",
  "pictures",
  "projects/rojava",
  "projects/call-for-diversity",
]

export const dynamic = "force-dynamic"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const sitemapData = await getSitemapData()

  const routes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.5,
    },
  ]

  includePages.forEach((entry) => {
    routes.push({
      url: `${baseUrl}/${entry}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.5,
    })
  })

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
