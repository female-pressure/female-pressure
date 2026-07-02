"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"

// the green body gradient is suppressed on admin pages only. keyed on the
// current pathname (the same signal the footer uses) so navigating away from
// /admin reliably restores the gradient — unlike a body:has() selector, which
// lingers when the admin subtree persists across a soft navigation.
const AdminGradientToggle = () => {
  const pathname = usePathname()

  useEffect(() => {
    const isAdminRoute = pathname?.startsWith("/admin") ?? false
    document.body.classList.toggle("adminNoGradient", isAdminRoute)

    return () => {
      document.body.classList.remove("adminNoGradient")
    }
  }, [pathname])

  return null
}

export default AdminGradientToggle
