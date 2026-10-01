"use client"

import type { Route } from "next"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

// a soft navigation for the admin_only invite flow, so the header stays mounted
// on the way to the create-account form instead of the page reloading
const ClientRedirect = ({ to }: { to: string }) => {
  const router = useRouter()
  useEffect(() => {
    router.replace(to as Route)
  }, [to, router])
  return null
}

export default ClientRedirect
