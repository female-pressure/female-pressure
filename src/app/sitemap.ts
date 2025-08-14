import type { MetadataRoute } from "next"
import { getSitemapData } from "../db/models/memberModel"
import fs from "fs"
import path from "path"

const baseUrl = process.env.BASE_URL || "http://localhost:3000"
const baseDir = "src/app"
const excludeDirs = ["api", "fonts", "p", "styles", "home"]

export const dynamic = "force-dynamic"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const sitemapData = await getSitemapData()

  const fullPath = path.join(process.cwd(), baseDir)
  const entries = fs.readdirSync(fullPath, { withFileTypes: true })
  const routes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.5,
    },
  ]

  entries.forEach((entry) => {
    if (entry.isDirectory() && !excludeDirs.includes(entry.name)) {
      routes.push({
        url: `${baseUrl}/${entry.name}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.5,
      })
    }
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
