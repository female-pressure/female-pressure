import { NextConfig } from "next"
import {
  PHASE_DEVELOPMENT_SERVER,
  PHASE_PRODUCTION_BUILD,
  PHASE_PRODUCTION_SERVER,
} from "next/constants"

const nextConfig: NextConfig = async (
  phase: NextConfig["phase"],
  { defaultConfig }: NextConfig
) => {
  const config = { ...defaultConfig, turbopack: {}, typedRoutes: true }
  if (phase === PHASE_DEVELOPMENT_SERVER) {
    return {
      ...config,
      env: {
        APP_SECRET_KEY: process.env.APP_SECRET_KEY,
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
        BASE_URL: process.env.BASE_URL,
      },
    }
  }
  return config
}

export default nextConfig
