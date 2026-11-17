import type { Member } from "./Member"

// a member as fetchAdminMemberById returns it: applicants and approved members
// may have no slug, display name or work fields yet
export interface AdminMemberDetail extends Omit<
  Member,
  "slug" | "displayName" | "workfields"
> {
  slug: string | null
  displayName: string | null
  workfields: string[] | null
}
