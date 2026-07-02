"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"

// the green body gradient is suppressed on admin pages only, to set the admin
// area apart. keyed on the current pathname (the same signal the footer uses)
// so navigating away from /admin reliably restores the gradient. a
// body:has([data-admin]) selector was avoided because it lingers when the admin
// subtree persists across a soft navigation.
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
