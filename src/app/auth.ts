import NextAuth from "next-auth"
import type { Session } from "next-auth"
import Credentials from "next-auth/providers/credentials"

import type User from "@/interfaces/User"

import { signInSchema } from "../lib/zod"
import { login, AuthenticationFailure } from "@/db/models/authModel"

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
        const { email, password } = await signInSchema.parseAsync(credentials)

        const user = await login(email, password)

        if (!user) {
          throw new AuthenticationFailure(
            "user / password combo does not exist"
          )
        }

        return user
      },
    }),
  ],
})
