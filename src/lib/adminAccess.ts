import type AdminLevel from "@/interfaces/AdminLevel"
import type { Role } from "@/interfaces/Role"

// The admin hierarchy, least to most privileged. A member's admin_status grants
// access to its own level and every level below it (the ">=" rule).
export const ADMIN_LEVELS: AdminLevel[] = ["approval", "admin", "superadmin"]

// True when `status` meets or exceeds `minimum`. Takes the full Role (which
// includes the non-admin "member"); non-admin values aren't in ADMIN_LEVELS, so
// indexOf returns -1 and the check is false.
export function hasAdminLevel(
  status: Role | null | undefined,
  minimum: AdminLevel
): boolean {
  const have = ADMIN_LEVELS.indexOf(status as AdminLevel)
  return have >= ADMIN_LEVELS.indexOf(minimum)
}

// Single source of truth for which admin section requires which minimum level.
// The header menu (via canAccess) and each admin section's layout guard (which
// passes the value to requireAdminLevel) both take their level from this map, so
// what the menu hides and what the page blocks can never disagree.
export const ADMIN_SECTION_MIN_LEVEL = {
  "info-area": "approval",
  "join-requests": "approval",
  "member-updates": "admin",
  "edit-pages": "admin",
  "edit-catalogs": "superadmin",
  "admin-members": "superadmin",
} as const satisfies Record<string, AdminLevel>

export type AdminSection = keyof typeof ADMIN_SECTION_MIN_LEVEL
