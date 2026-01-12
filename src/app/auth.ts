import type User from "@/interfaces/User"
import type { Role } from "@/interfaces/Role"

import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { encryptObject } from "@/lib/crypto"
import { signInSchema } from "@/lib/validation/schemas"
import { login, AuthenticationFailure } from "@/db/models/authModel"

// extending AdapterUser
interface SignInUser {
  emailverified: string
  memberid: string
  role: Role
}

const packMember = (user: SignInUser): string => {
  return encryptObject({
    memberId: user.memberid,
  })
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.memberId = user.memberid
        token.slug = user.slug
        token.role = user.role ?? null
        token.adminStatus = user.adminStatus ?? null
      }
      return token
    },
    session({ session, token }) {
      // The return type will match the one returned in `useSession()`
      if (token && session.user) {
        session.user.memberid = token.memberId as string | undefined
        session.user.slug = token.slug as string | undefined
        session.user.role = token.role as
          | "member"
          | "admin"
          | "superadmin"
          | null
        session.user.adminStatus = token.adminStatus as
          | "approval"
          | "admin"
          | "superadmin"
          | null
      }
      return session
    },
    signIn({ user }) {
      /*
       * callback returns either true for default behaviour or
       * a string with an alternative redirect url – for a sign-up page –
       * which we can leverage to redirect to the verify-email page for
       * members without verified email.
       *
       * curious shape of user here (AdapterUser?), with lowercased keys:
       * potentially problematic: an 'emailVerified' key exists
       * already on the default User object referring to next-auth's
       * method of email verification.
       * https://authjs.dev/getting-started/authentication/email
       *
       * {
       *      email: 'admina@amina.at',
       *      adminstatus: null,
       *      memberstatus: 'member',
       *      emailverified: 2024-09-23T08:32:01.605Z,
       *      id: '0a564e37-1d3f-4843-9249-8d3b96ef75d8'
       * }
       */
      if (!(user as SignInUser).emailverified) {
        const encrypted = packMember(user as SignInUser)
        const token = Buffer.from(encrypted).toString("base64")
        return `/member/verify-email/${token}`
      }
      return true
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
