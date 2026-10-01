import type { Member } from "@/interfaces/Member"

import { urlKey } from "./validators"

/*
 * The profile groups whose entries must not repeat, mirroring the unique
 * indexes on fp_admin.names. Deliberately tighter: urlKey folds together links
 * the indexes compare as different strings, the duplicate members actually
 * add. The indexes stay as the second defence.
 */

// narrower than Member, so a test can build a case without a whole profile
type ProfileGroups = Pick<
  Member,
  "aliases" | "bands" | "affiliations" | "links" | "booking"
>

const repeats = (list: string[]) => {
  const kept = list.filter(Boolean)
  return new Set(kept).size !== kept.length
}

/**
 * A duplicate is no schema failure and never reaches invalidFields, so without
 * this the note above the save button would stay mute.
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
