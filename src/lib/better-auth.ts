import { betterAuth } from "better-auth"
import { pool } from "@/db/db"
import { fpAuthPlugin } from "./auth-plugin"

export const auth = betterAuth({
  database: pool,

  // 1.7 checks for better-auth's own tables (user, session, account,
  // verification) on every auth.api.* call and throws when they are missing.
  // this app has none of them: sign-in is fpAuthPlugin against members and
  // sessions, and nothing reads or writes through better-auth's adapter.
  // database is the app's own pool, passed because betterAuth requires one
  advanced: {
    database: {
      validateSchema: false,
    },
  },

  // built-in methods off: sign-in goes through fpAuthPlugin
  emailAndPassword: {
    enabled: false,
  },

  plugins: [fpAuthPlugin()],
})
