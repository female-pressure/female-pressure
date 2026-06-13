// the admin edit panel's two behavioural axes, both derived from member_status:
//
//   editable        – can the profile/account fields be changed here?
//                     yes for admin_only, member, deceased_member
//                     no for applicant, approved (managed in the join/approval
//                     flow; only their comment stays editable)
//
//   hasPublicProfile – does this member have a public page, i.e. a display
//                      name and slug? only member and deceased_member

const EDITABLE_STATUSES = ["admin_only", "member", "deceased_member"]
const PUBLIC_PROFILE_STATUSES = ["member", "deceased_member"]

export function isMemberEditable(memberStatus: string): boolean {
  return EDITABLE_STATUSES.includes(memberStatus)
}

export function hasPublicProfile(memberStatus: string): boolean {
  return PUBLIC_PROFILE_STATUSES.includes(memberStatus)
}
