import { betterAuth } from "better-auth"
import { pool } from "@/db/db"
import { fpAuthPlugin } from "./auth-plugin"

export const auth = betterAuth({
  database: pool,

  // built-in methods off: sign-in goes through fpAuthPlugin
  emailAndPassword: {
    enabled: false,
  },

  plugins: [fpAuthPlugin()],
})
