import type { Member } from "@/interfaces/models/members"

import { urlKey } from "./validators"

/*
 * The groups on a profile whose entries must not repeat, mirroring the unique
 * indexes on fp_admin.names:
 *
 *   names_member_id_name_type_name_idx      UNIQUE (member_id, name_type, name)
 *     — this is the one that covers aliases and bands
 *   names_member_id_name_type_web_link_idx  UNIQUE (member_id, name_type, web_link)
 *     both WHERE name_type <> 'booking_contact'
 *   names_member_id_region_project_name_email_web_link_phone_idx
 *     UNIQUE (member_id, region_project, name, email, web_link, phone)
 *     NULLS NOT DISTINCT, WHERE name_type = 'booking_contact'
 *
 * Deliberately tighter than those indexes, per the app/db parity rule: urlKey
 * folds together links the index compares as different strings (example.com and
 * www.example.com), which is the duplicate members actually add. The indexes
 * stay as the second line of defence.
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
 * Which groups on this profile contain a repeated entry, by field name —
 * ["affiliations", "links"] and so on, empty when nothing collides.
 *
 * The groups that collide, not just whether any do: a duplicate is not a schema
 * failure, so it never reaches invalidFields, and naming the group here is what
 * keeps the note above the save button from going silent.
 */
function fieldsWithDuplicates(profile: ProfileGroups): string[] {
  const affiliations = profile.affiliations ?? []
  const fields: string[] = []

  // plain string lists. AddableField already compares them with
  // trim().toLowerCase() while the member types, so the same normalisation here
  // keeps its red field and the greyed save button in agreement.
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
          urlKey(c.web_link) ||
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

export { fieldsWithDuplicates }
