"use client"

import { useEffect } from "react"
import { signOut } from "@/lib/auth-client"

// signOut sets window.location, so it runs in an effect: "use client" does not
// stop the component being server-rendered first
export default function SignOut() {
  useEffect(() => {
    signOut()
  }, [])
  return null
}
