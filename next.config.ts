import type { NextConfig } from "next"
import createMDX from "@next/mdx"

import {
  PHASE_DEVELOPMENT_SERVER,
  PHASE_PRODUCTION_BUILD,
  PHASE_PRODUCTION_SERVER,
} from "next/constants"

// plugins as strings: Turbopack cannot take functions
const withMDX = createMDX({
  options: { remarkPlugins: ["remark-gfm"] },
})

const nextConfig = async (
  phase: string,
  { defaultConfig }: { defaultConfig: NextConfig }
): Promise<NextConfig> => {
  const config: NextConfig = {
    ...defaultConfig,
    turbopack: {},
    typedRoutes: true,
    cacheComponents: true, // Enable Cache Components mode
    partialPrefetching: true, // 16.3 Instant Navigations: prefetch loading shells to fix the click-blocking (#86182)
    agentRules: false, // next dev writes no blocks into AGENTS.md
    experimental: {
      authInterrupts: true,
      agentUpgrade: false, // same
    },

    async headers() {
      return [
        {
          source: "/(.*)",
          headers: [
            {
              key: "Strict-Transport-Security",
              value: "max-age=31536000; includeSubDomains",
            },
            {
              key: "X-Frame-Options",
              value: "SAMEORIGIN",
            },
            {
              key: "X-Content-Type-Options",
              value: "nosniff",
            },
            {
              key: "Referrer-Policy",
              value: "strict-origin-when-cross-origin",
            },
            {
              // text and data mining rights are reserved, per Art. 4(3) of
              // Directive (EU) 2019/790 and § 42h UrhG. see also
              // /.well-known/tdmrep.json and the imprint page.
              key: "tdm-reservation",
              value: "1",
            },
          ],
        },
      ]
    },

    async redirects() {
      return [
        {
          source: "/admin",
          destination: "/admin/info-area",
          permanent: false,
        },
        {
          // password managers follow this to offer "change password"
          source: "/.well-known/change-password",
          destination: "/member/account-settings",
          permanent: false,
        },
        {
          source: "/japan.html",
          destination: "/projects/japan-tour",
          permanent: true,
        },
        {
          source: "/tourgallery.html",
          destination: "/projects/japan-tour",
          permanent: true,
        },
        {
          source: "/opensounds.html",
          destination: "/projects/opensounds",
          permanent: true,
        },
        {
          source: "/dvd.html",
          destination: "/projects/dvd1",
          permanent: true,
        },
        {
          source: "/stills.html",
          destination: "/projects/dvd1",
          permanent: true,
        },
        {
          source: "/pressrelease.html",
          destination: "/projects/call-for-diversity",
          permanent: true,
        },
        {
          source: "/pussyriot.html",
          destination: "/projects/pussyriot",
          permanent: true,
        },
        {
          source: "/pictures.html",
          destination: "/pictures",
          permanent: true,
        },
        {
          source: "/rojava.html",
          destination: "/projects/rojava",
          permanent: true,
        },
        {
          source: "/vs.html",
          destination: "/projects/die-vorspielservice",
          permanent: true,
        },
        {
          source: "/fempress.html",
          destination: "/about",
          permanent: true,
        },
        {
          source: "/eventguidelines.html",
          destination: "/event-guidelines",
          permanent: true,
        },
        {
          source: "/coc.html",
          destination: "/code-of-conduct",
          permanent: true,
        },
      ]
    },
  }
  if (phase === PHASE_DEVELOPMENT_SERVER) {
    return {
      ...config,
      env: {
        APP_SECRET_KEY: process.env.APP_SECRET_KEY,
        LINK_TOKEN_KEY: process.env.LINK_TOKEN_KEY,
        BASE_URL: process.env.BASE_URL,
      },
    }
  }
  if (phase === PHASE_PRODUCTION_BUILD) {
    return {
      ...config,
      output: "standalone",
    }
  }
  if (phase === PHASE_PRODUCTION_SERVER) {
    return {
      ...config,
      env: {
        APP_SECRET_KEY: process.env.APP_SECRET_KEY,
        LINK_TOKEN_KEY: process.env.LINK_TOKEN_KEY,
        BASE_URL: process.env.BASE_URL,
      },
    }
  }
  return config
}

export default async (phase: string, context: { defaultConfig: NextConfig }) =>
  withMDX(await nextConfig(phase, context))
