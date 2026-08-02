"use client"

import type { Route } from "next"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

// soft client-side navigation used only by the admin_only invite flow, so the
// shared root-layout header stays mounted across the hand-off to the
// create-account form instead of the whole page reloading.
const ClientRedirect = ({ to }: { to: string }) => {
  const router = useRouter()
  useEffect(() => {
    router.replace(to as Route)
  }, [to, router])
  return null
}

export default ClientRedirect
