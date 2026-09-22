/*
 * The profile preview renders <ProfileData> inside a client component, and
 * every prop crossing that boundary is serialized into the html — so a clean
 * "user@domain" would sit in view-source and defeat the PublicEmail
 * obfuscation.
 *
 * So the server splits each address into { user, domain } before the boundary
 * and the client rejoins it in memory, just before rendering. The joined
 * string never reaches the served html.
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
