import type AdminLevel from "@/interfaces/AdminLevel"

export default interface AdminHelpTopic {
  slug: string
  title: string
  description?: string
  minLevel: AdminLevel
}
