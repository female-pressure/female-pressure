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
  if (phase === PHASE_DEVELOPMENT_SERVER) {
    return {
      env: {
        APP_SECRET_KEY: process.env.APP_SECRET_KEY,
        BASE_URL: process.env.BASE_URL,
      },
    }
  }
  if (phase === PHASE_PRODUCTION_BUILD) {
    return {
      output: "standalone",
    }
  }
  if (phase === PHASE_PRODUCTION_SERVER) {
    return {
      env: {
        APP_SECRET_KEY: process.env.APP_SECRET_KEY,
        BASE_URL: process.env.BASE_URL,
      },
    }
  }
  return defaultConfig
}

export default nextConfig
