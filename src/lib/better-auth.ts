import { betterAuth } from "better-auth"
import { pool } from "@/db/db"
import { fpAuthPlugin, isAdminRole } from "./auth-plugin"

// Re-export isAdminRole from auth-plugin
export { isAdminRole }

export const auth = betterAuth({
  database: pool,

  // Disable all built-in auth methods - we use custom fpAuthPlugin
  emailAndPassword: {
    enabled: false,
  },

  plugins: [
    // Custom plugin for female:pressure authentication
    // - Authenticates against members table
    // - Creates database-backed sessions in sessions table
    // - Handles sign-in, sign-out, sign-out-all
    fpAuthPlugin(),
  ],
})

export type Auth = typeof auth
