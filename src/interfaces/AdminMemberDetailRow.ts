import type { MemberRow } from "./models/members"

// the row behind an AdminMemberDetail
export interface AdminMemberDetailRow extends Omit<
  MemberRow,
  "slug" | "display_name" | "workfields"
> {
  slug: string | null
  display_name: string | null
  workfields: string[] | null
}
