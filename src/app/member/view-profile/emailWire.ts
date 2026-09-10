/*
 * The profile-preview page renders <ProfileData> inside a client component
 * (ViewProfileClient). Anything passed as a prop across the server→client
 * boundary is serialized into the page's HTML, so passing a member whose
 * contact/booking emails are clean "user@domain" strings would leak those
 * addresses into view-source — defeating the PublicEmail obfuscation.
 *
 * To avoid that, the server strips each email to its split { user, domain }
 * form before it crosses the boundary (stripMemberEmails), and the client
 * rebuilds the joined address only in memory, just before rendering
 * (restoreMemberEmails). The joined string therefore never appears in the
 * served HTML. ProfileData and the shared MemberProfileData type are unchanged.
 */
import type { BookingContact } from "@/interfaces/BookingContact"
import type { MemberProfileData } from "@/interfaces/models/members"
import { splitEmail } from "@/lib/publicEmail"

type SplitAddress = ReturnType<typeof splitEmail>

type WireBookingContact = Omit<BookingContact, "email"> & {
  email: SplitAddress | null
}

export type WireMemberProfileData = Omit<
  MemberProfileData,
  "contact" | "booking"
> & {
  contact: { email: SplitAddress | null; phone: string | null }
  booking: WireBookingContact[] | null
}

const splitOrNull = (email: string | null): SplitAddress | null =>
  email ? splitEmail(email) : null

const joinOrNull = (address: SplitAddress | null): string | null =>
  address ? `${address.user}@${address.domain}` : null

// server side: replace clean email strings with split { user, domain } before
// the member object is serialized into the client boundary
export const stripMemberEmails = (
  member: MemberProfileData
): WireMemberProfileData => ({
  ...member,
  contact: { ...member.contact, email: splitOrNull(member.contact.email) },
  booking: member.booking
    ? member.booking.map((b) => ({ ...b, email: splitOrNull(b.email) }))
    : null,
})

// client side: rebuild the joined addresses in memory for ProfileData; the
// result is never serialized, so the clean address stays out of the HTML
export const restoreMemberEmails = (
  wire: WireMemberProfileData
): MemberProfileData => ({
  ...wire,
  contact: { ...wire.contact, email: joinOrNull(wire.contact.email) },
  booking: wire.booking
    ? wire.booking.map((b) => ({ ...b, email: joinOrNull(b.email) }))
    : null,
})
