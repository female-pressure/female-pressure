"use client"

import { useEffect } from "react"
import { signOut } from "@/lib/auth-client"

// signOut sets window.location, so it must not run while the page is rendered
// on the server: "use client" marks the boundary for hydration, it does not
// stop the component being server-rendered first. useEffect runs in the
// browser only, which is also what SignOutAndReturn does.
export default function SignOut() {
  useEffect(() => {
    signOut()
  }, [])
  return null
}
