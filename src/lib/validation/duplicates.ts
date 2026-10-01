import type { Member } from "@/interfaces/Member"

import { urlKey } from "./validators"

/*
 * The groups on a profile whose entries must not repeat, mirroring the unique
 * indexes on fp_admin.names: (member_id, name_type, name) for aliases and
 * bands, (member_id, name_type, web_link), both for everything but booking
 * contacts, and (member_id, region_project, name, email, web_link, phone),
 * NULLS NOT DISTINCT, for those.
 *
 * Deliberately tighter than the indexes: urlKey folds together links they
 * compare as different strings [example.com and www.example.com], which is the
 * duplicate members actually add. The indexes stay as the second defence.
 */

// the fields this reads. narrower than Member so a test can build a case
// without inventing a whole profile.
type ProfileGroups = Pick<
  Member,
  "aliases" | "bands" | "affiliations" | "links" | "booking"
>

const repeats = (list: string[]) => {
  const kept = list.filter(Boolean)
  return new Set(kept).size !== kept.length
}

/**
 * Which groups hold a repeated entry, by field name, empty when none do. The
 * groups themselves, because a duplicate is no schema failure and never
 * reaches invalidFields — without them the note above the save button is mute.
 */
function fieldsWithDuplicates(profile: ProfileGroups): string[] {
  const affiliations = profile.affiliations ?? []
  const fields: string[] = []

  // AddableField compares them with trim().toLowerCase() while the member
  // types, so the same folding here keeps field and save button in agreement
  if (repeats((profile.aliases ?? []).map((a) => a.trim().toLowerCase()))) {
    fields.push("aliases")
  }

  if (repeats((profile.bands ?? []).map((b) => b.trim().toLowerCase()))) {
    fields.push("bands")
  }

  if (
    repeats(affiliations.map((a) => a.name.trim().toLowerCase())) ||
    repeats(affiliations.map((a) => urlKey(a.url)))
  ) {
    fields.push("affiliations")
  }

  if (repeats((profile.links ?? []).map((l) => urlKey(l.url)))) {
    fields.push("links")
  }

  // a booking contact is identified by its first usable channel plus the name
  // and region around it, matching the database's composite index.
  if (
    repeats(
      (profile.booking ?? []).map((c) => {
        const value =
          urlKey(c.webLink) ||
          (c.email ?? "").trim().toLowerCase() ||
          (c.phone ?? "").trim().replace(/\s+/g, " ")
        if (!value) {
          return ""
        }
        return [
          (c.name ?? "").trim().toLowerCase(),
          value,
          (c.region ?? "").trim().toLowerCase(),
        ].join("|")
      })
    )
  ) {
    fields.push("booking")
  }

  return fields
}

// names.name is citext
const isAlias = (name: string, aliases: string[] | null | undefined) => {
  const normalized = name.trim().toLowerCase()
  return (
    !!normalized &&
    (aliases ?? []).some((alias) => alias.trim().toLowerCase() === normalized)
  )
}

export { fieldsWithDuplicates, isAlias }
