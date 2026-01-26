import type { Route } from "next"
import type AdminLevel from "@/interfaces/AdminLevel"

export default interface AdminMenuItem {
  id: string
  label: string
  path: string
  color: string
  dropdownItems?: Array<{
    name: string
    action: Route
  }>
  minimumRequiredAdminLevel?: AdminLevel
}
