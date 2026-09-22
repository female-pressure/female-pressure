// what the admin panel may do with a profile, by member_status:
//
//   editable – admin_only, member and deceased_member; applicants and approved
//     members belong to the join flow, where only their comment is editable.
//   canBeMadeAdmin – member and admin_only only: an applicant is unknown to us
//     and an approved member has no account yet, so neither may hold power
//     over other members.

const EDITABLE_STATUSES = ["admin_only", "member", "deceased_member"]
const ADMIN_ELIGIBLE_STATUSES = ["admin_only", "member"]

export function isMemberEditable(memberStatus: string): boolean {
  return EDITABLE_STATUSES.includes(memberStatus)
}

export function canBeMadeAdmin(memberStatus: string): boolean {
  return ADMIN_ELIGIBLE_STATUSES.includes(memberStatus)
}
