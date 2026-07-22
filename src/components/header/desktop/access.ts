import type AdminLevel from "../../../interfaces/AdminLevel"
import type AdminMenuItem from "../../../interfaces/AdminMenuItem"
import { hasAdminLevel } from "@/lib/adminAccess"

export const canAccess = (item: AdminMenuItem, status: AdminLevel) =>
  !item.minimumRequiredAdminLevel ||
  hasAdminLevel(status, item.minimumRequiredAdminLevel)
