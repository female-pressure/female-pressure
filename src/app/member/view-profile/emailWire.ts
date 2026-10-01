/*
 * Props crossing into a client component are serialized into the html, so a
 * whole address would sit in view-source and defeat the PublicEmail
 * obfuscation: the server splits each address, the client rejoins it in memory.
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

// server side, before the client boundary
export const stripMemberEmails = (
  member: MemberProfileData
): WireMemberProfileData => ({
  ...member,
  contact: { ...member.contact, email: splitOrNull(member.contact.email) },
  booking: member.booking
    ? member.booking.map((b) => ({ ...b, email: splitOrNull(b.email) }))
    : null,
})

// client side: the result is never serialized
export const restoreMemberEmails = (
  wire: WireMemberProfileData
): MemberProfileData => ({
  ...wire,
  contact: { ...wire.contact, email: joinOrNull(wire.contact.email) },
  booking: wire.booking
    ? wire.booking.map((b) => ({ ...b, email: joinOrNull(b.email) }))
    : null,
})
