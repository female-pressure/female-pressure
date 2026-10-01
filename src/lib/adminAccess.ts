import type AdminLevel from "@/interfaces/AdminLevel"
import type { Role } from "@/interfaces/Role"

// least to most privileged: a level grants every level below it
const ADMIN_LEVELS: AdminLevel[] = ["approval", "admin", "superadmin"]

// a non-admin role is not in ADMIN_LEVELS, so its -1 fails every check
export function hasAdminLevel(
  role: Role | null | undefined,
  minimum: AdminLevel
): boolean {
  const have = ADMIN_LEVELS.indexOf(role as AdminLevel)
  return have >= ADMIN_LEVELS.indexOf(minimum)
}

// the header menu and each section's layout guard both read this, so what the
// menu hides and what the page blocks cannot disagree
export const ADMIN_SECTION_MIN_LEVEL = {
  "info-area": "approval",
  "join-requests": "approval",
  "member-updates": "admin",
  "edit-pages": "admin",
  "edit-catalogs": "superadmin",
  "admin-members": "superadmin",
} as const satisfies Record<string, AdminLevel>
