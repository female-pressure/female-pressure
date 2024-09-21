import NextAuth from "next-auth"
import type { Session } from "next-auth"
import Credentials from "next-auth/providers/credentials"

import type User from "@/interfaces/User"

import { ZodError } from "zod"
import { signInSchema } from "../lib/zod"
import { login } from "@/db/models/authModel"

export const { handlers, signIn, signOut, auth } = NextAuth({
  session: {
    strategy: "jwt",
  },
  callbacks: {
    session({ session, token, user }) {
      // The return type will match the one returned in `useSession()`
      return session
    },
  },
  providers: [
    Credentials({
      credentials: {
        email: {},
        password: {},
      },
      authorize: async (credentials): Promise<User | null> => {
        try {
          let user = null

          const { email, password } = await signInSchema.parseAsync(credentials)

          const result = await login(email, password)

          if (result && result.length === 1) {
            user = result[0]
          }

          if (!user) {
            throw new Error("user / password combo does not exist")
          }

          return user
        } catch (error) {
          if (error instanceof ZodError) {
            return null
          }
        }
        return null
      },
    }),
  ],
})
