// applicants and approved members belong to the join flow (only their comment
// is editable), and may not be made admin: an applicant is unknown to us and an
// approved member has no account yet

const EDITABLE_STATUSES = ["admin_only", "member", "deceased_member"]
const ADMIN_ELIGIBLE_STATUSES = ["admin_only", "member"]

export function isMemberEditable(memberStatus: string): boolean {
  return EDITABLE_STATUSES.includes(memberStatus)
}

export function canBeMadeAdmin(memberStatus: string): boolean {
  return ADMIN_ELIGIBLE_STATUSES.includes(memberStatus)
}
