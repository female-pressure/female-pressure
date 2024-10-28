// @ts-check

const {
  PHASE_DEVELOPMENT_SERVER,
  PHASE_PRODUCTION_BUILD,
  PHASE_PRODUCTION_SERVER,
} = require("next/constants")

/**
 * @type {import('next').NextConfig}
 */
module.exports = async (phase, { defaultConfig }) => {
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
      env: {
        APP_SECRET_KEY: process.env.APP_SECRET_KEY,
        BASE_URL: process.env.BASE_URL,
      },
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
