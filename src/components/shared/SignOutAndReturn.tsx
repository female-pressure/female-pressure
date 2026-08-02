"use client"

import { useEffect } from "react"
import { signOut } from "@/lib/auth-client"

// a create-account flow is authenticated by its token, not the session, so a
// logged-in visitor is signed out and returned to the same url — the reload
// then renders the form logged out instead of flashing it and bouncing home.
export default function SignOutAndReturn({ to }: { to: string }) {
  useEffect(() => {
    signOut({ redirectTo: to })
  }, [to])
  return null
}
