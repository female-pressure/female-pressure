import type { MetadataRoute } from "next"
import { getSitemapData } from "../db/models/memberModel"
import fs from "fs"

import path from "path"

const baseUrl = process.env.BASE_URL || "http://localhost:3000"

const baseDir = "src/app/projects"
const excludeDirs: string[] = []

export const revalidate = 3600 // revalidate at most every hour

async function getRoutes(): Promise<MetadataRoute.Sitemap> {
  const fullPath = path.join(process.cwd(), baseDir)
  const entries = fs.readdirSync(fullPath, { withFileTypes: true })
  const routes: string[] = []

  entries.forEach((entry) => {
    if (entry.isDirectory() && !excludeDirs.includes(entry.name)) {
      routes.push(`/${entry.name}`)
    }
  })

  return routes.map((route) => ({
    url: `${baseUrl}/projects${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.5,
  }))
}

const includePages = [
  "about",
  "code-of-conduct",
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
  "merch",
  "pictures",
]

export const dynamic = "force-dynamic"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const sitemapData = await getSitemapData()
  const project = await getRoutes()
  const routes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.5,
    },
    ...project,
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
