import type AdminLevel from "../../../interfaces/AdminLevel"
import type AdminMenuItem from "../../../interfaces/AdminMenuItem"

export const canAccess = (item: AdminMenuItem, status: AdminLevel) => {
  if (!item.minimumRequiredAdminLevel) {
    return true
  }
  const levels: AdminLevel[] = ["approval", "admin", "superadmin"]
  return (
    levels.indexOf(status) >= levels.indexOf(item.minimumRequiredAdminLevel)
  )
}
