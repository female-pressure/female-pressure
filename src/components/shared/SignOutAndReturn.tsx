"use client"

import { useEffect } from "react"
import { signOut } from "@/lib/auth-client"

// a create-account flow is authenticated by its token, not the session: signed
// out and returned here, the form renders instead of flashing and bouncing home
export default function SignOutAndReturn({ to }: { to: string }) {
  useEffect(() => {
    signOut({ redirectTo: to })
  }, [to])
  return null
}
