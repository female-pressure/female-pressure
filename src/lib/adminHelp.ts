import type AdminHelpTopic from "@/interfaces/AdminHelpTopic"
import type { Role } from "@/interfaces/Role"
import { hasAdminLevel } from "@/lib/adminAccess"

// each slug has its text in src/content/admin-help/<slug>.mdx
const ADMIN_HELP_TOPICS: AdminHelpTopic[] = [
  {
    slug: "admin-levels",
    title: "admin levels",
    description: "what approval admins, admins, and superadmins can do",
    minLevel: "approval",
  },
  {
    slug: "member-flows",
    title: "member flows",
    description:
      "joining, forgot password, and how legacy members get into their account",
    minLevel: "approval",
  },
  {
    slug: "link-check",
    title: "link check",
    description:
      "how links are checked, and what to do with the ones that need a decision",
    minLevel: "approval",
  },
  {
    slug: "limits",
    title: "limits and validity periods",
    description:
      "the maximums per profile, and how long links and waiting times last",
    minLevel: "approval",
  },
]

export function adminHelpTopicsFor(
  role: Role | null | undefined
): AdminHelpTopic[] {
  return ADMIN_HELP_TOPICS.filter((topic) =>
    hasAdminLevel(role, topic.minLevel)
  )
}

export function findAdminHelpTopic(slug: string): AdminHelpTopic | undefined {
  return ADMIN_HELP_TOPICS.find((topic) => topic.slug === slug)
}
