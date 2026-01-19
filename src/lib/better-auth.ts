import { betterAuth } from "better-auth"
import { pool } from "@/db/db"
import { fpAuthPlugin, isAdminRole } from "./auth-plugin"

// Re-export isAdminRole from auth-plugin
export { isAdminRole }

export const auth = betterAuth({
  database: pool,

  // Use existing members table as the user table
  user: {
    modelName: "members",
    fields: {
      id: "member_id",
      email: "email",
      name: "greeting_name",
      emailVerified: "email_verified",
      createdAt: "date_joined",
      updatedAt: "last_profile_update",
    },
    additionalFields: {
      slug: {
        type: "string",
        required: true,
        fieldName: "slug",
      },
      role: {
        type: "string",
        required: false,
        fieldName: "member_status", // Will be computed in callback
      },
      adminStatus: {
        type: "string",
        required: false,
        fieldName: "admin_status",
      },
      oldLogin: {
        type: "string",
        required: false,
        fieldName: "old_login",
      },
    },
  },

  // Use JWT sessions (no database table needed)
  session: {
    strategy: "jwt",
    expiresIn: 60 * 60 * 24 * 30, // 30 days
    updateAge: 60 * 60 * 24, // 24 hours
    // Enable cookie caching so getSession reads from session_data cookie
    // This is critical for our custom plugin to work
    cookieCache: {
      enabled: true,
      maxAge: 5 * 60, // 5 minutes
      strategy: "jwt", // Use JWT format for the cached session data
    },
    additionalFields: {
      memberid: {
        type: "string",
        required: false,
      },
      slug: {
        type: "string",
        required: false,
      },
      role: {
        type: "string",
        required: false,
      },
      isAdmin: {
        type: "boolean",
        required: false,
      },
    },
  },

  // Disable built-in email/password (we use credentials plugin instead)
  emailAndPassword: {
    enabled: false,
  },

  plugins: [
    // Custom plugin for female:pressure authentication
    // Authenticates against members table and creates JWT sessions
    // No account table needed
    fpAuthPlugin(),
  ],

  // Advanced options
  advanced: {
    // Use fp_admin schema
    database: {
      // PostgreSQL schema configuration
    },
  },
})

export type Auth = typeof auth
