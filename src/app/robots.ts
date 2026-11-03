import type { MetadataRoute } from "next"
import { getBaseUrl } from "@/lib/app"

const PRODUCTION_URL = "https://femalepressure.net"

// no training on the database for AI models and text/data miners
const AI_CRAWLERS = [
  "GPTBot",
  "ChatGPT-User",
  "PerplexityBot",
  "Anthropic-ai",
  "ClaudeBot",
  "Google-Extended",
  "CCBot",
  "OAI-SearchBot",
]

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getBaseUrl()

  // staging, local dev and any other host stay out of search engines
  if (baseUrl !== PRODUCTION_URL) {
    return { rules: { userAgent: "*", disallow: "/" } }
  }

  return {
    rules: [
      { userAgent: AI_CRAWLERS, disallow: "/" },
      { userAgent: "*", allow: "/" },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
