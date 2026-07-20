// the admin edit panel's behavioural axes, all derived from member_status:
//
//   editable        – can the profile/account fields be changed here?
//                     yes for admin_only, member, deceased_member
//                     no for applicant, approved (managed in the join/approval
//                     flow; only their comment stays editable)
//
//   hasPublicProfile – does this member have a public page, i.e. a display
//                      name and slug? only member and deceased_member
//
//   canBeMadeAdmin   – may this account be given an admin status? applicants are
//                      unknown to us; approved members haven't created an account
//                      yet, so neither may hold power over other members. only
//                      member_status member and admin_only can be made admins.

const EDITABLE_STATUSES = ["admin_only", "member", "deceased_member"]
const PUBLIC_PROFILE_STATUSES = ["member", "deceased_member"]
const ADMIN_ELIGIBLE_STATUSES = ["admin_only", "member"]

export function isMemberEditable(memberStatus: string): boolean {
  return EDITABLE_STATUSES.includes(memberStatus)
}

export function hasPublicProfile(memberStatus: string): boolean {
  return PUBLIC_PROFILE_STATUSES.includes(memberStatus)
}

export function canBeMadeAdmin(memberStatus: string): boolean {
  return ADMIN_ELIGIBLE_STATUSES.includes(memberStatus)
}
