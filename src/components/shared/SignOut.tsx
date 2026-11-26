"use client"

import { useEffect } from "react"
import { signOut, useSession } from "@/lib/auth-client"

// stays on the page; the refetch shows the header logged out. in an effect:
// "use client" does not stop the component being server-rendered first
export default function SignOut() {
  const { refetch } = useSession()
  useEffect(() => {
    signOut({ redirectTo: false }).then(refetch)
  }, [])
  return null
}
