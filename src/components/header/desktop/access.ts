import type { Role } from "@/interfaces/Role"
import type AdminMenuItem from "../../../interfaces/AdminMenuItem"
import { hasAdminLevel } from "@/lib/adminAccess"

export const canAccess = (item: AdminMenuItem, role: Role | null | undefined) =>
  !item.minimumRequiredAdminLevel ||
  hasAdminLevel(role, item.minimumRequiredAdminLevel)
