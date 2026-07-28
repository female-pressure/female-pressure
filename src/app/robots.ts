import type { MetadataRoute } from "next"
import { getBaseUrl } from "@/lib/app"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      disallow: "/",
    },
    sitemap: `${getBaseUrl()}/sitemap.xml`,
  }
}
