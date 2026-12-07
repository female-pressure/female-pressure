import type { MetadataRoute } from "next"
import fs from "fs"
import path from "path"
import { getBaseUrl } from "@/lib/app"
const baseDir = "src/app/projects"
const excludeDirs: string[] = []
const baseUrl = getBaseUrl()

export async function staticPages(): Promise<MetadataRoute.Sitemap> {
  const fullPath = path.join(process.cwd(), baseDir)
  const entries = fs.readdirSync(fullPath, { withFileTypes: true })
  const routes: MetadataRoute.Sitemap = []

  entries.forEach((entry) => {
    if (entry.isDirectory() && !excludeDirs.includes(entry.name)) {
      routes.push({
        url: `${baseUrl}/projects/${entry.name}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.5,
      })
    }
  })

  const includePages = [
    "about",
    "code-of-conduct",
    "event-guidelines",
    "events",
    "faq",
    "imprint",
    "privacy",
    "interactive-globe",
    "links",
    "projects",
    "projects/podcast/guidelines",
    "search",
    "feedback",
    "pictures",
    "press-review",
  ]

  includePages.forEach((entry) => {
    routes.push({
      url: `${baseUrl}/${entry}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.5,
    })
  })
  return routes
}
