import type { MaxCatalogLimits } from "@/interfaces/models/maxCatalog"

/*
Array-length caps live in the max_catalog table, so they cannot be expressed in
the static zod schemas — those are built once at import time and cannot query the
database. They are counted here instead, in one place, for every form that writes
these catalogs.

The database is the authority: max_watch reads max_catalog itself and raises
"maximum of % for % exceeded" on insert and update. This check exists so the member
gets an inline field error instead of a raw trigger exception, which means the
limits must be fetched server-side in the action -- never taken from the submitted
payload, which the browser controls.
*/

const removalSuffix = (count: number, limit: number) =>
  `please remove ${count - limit} before saving.`

// every form supplies a subset of these; a field that is absent is not counted
interface CatalogCounts {
  aliases?: string[] | null
  bands?: string[] | null
  affiliations?: { name: string }[] | null
  locations?: unknown[] | null
  booking?: unknown[] | null
  workfields?: unknown[] | null
  genres?: unknown[] | null
  links?: unknown[] | null
}

function checkCatalogLimits(
  data: CatalogCounts,
  limits: MaxCatalogLimits
): Record<string, string[]> {
  const limitErrors: Record<string, string[]> = {}

  const aliasCount = data.aliases?.length ?? 0
  if (aliasCount > limits.aliases) {
    limitErrors.aliases = [
      `you can have a maximum of ${limits.aliases} alias${limits.aliases === 1 ? "" : "es"}. ` +
        removalSuffix(aliasCount, limits.aliases),
    ]
  }
  const bandCount = data.bands?.length ?? 0
  if (bandCount > limits.bands) {
    limitErrors.bands = [
      `you can have a maximum of ${limits.bands} band name${limits.bands === 1 ? "" : "s"}. ` +
        removalSuffix(bandCount, limits.bands),
    ]
  }
  const affiliationCount =
    data.affiliations?.filter((a) => a.name.trim()).length ?? 0
  if (affiliationCount > limits.affiliations) {
    limitErrors.affiliations = [
      `you can have a maximum of ${limits.affiliations} affiliation${limits.affiliations === 1 ? "" : "s"}. ` +
        removalSuffix(affiliationCount, limits.affiliations),
    ]
  }
  const locationCount = data.locations?.length ?? 0
  if (locationCount > limits.locations) {
    limitErrors.locations = [
      `you can have a maximum of ${limits.locations} location${limits.locations === 1 ? "" : "s"}. ` +
        removalSuffix(locationCount, limits.locations),
    ]
  }
  const bookingCount = data.booking?.length ?? 0
  if (bookingCount > limits.booking_contacts) {
    limitErrors.booking = [
      `you can have a maximum of ${limits.booking_contacts} booking contact${limits.booking_contacts === 1 ? "" : "s"}. ` +
        removalSuffix(bookingCount, limits.booking_contacts),
    ]
  }
  const workfieldCount = data.workfields?.length ?? 0
  if (workfieldCount > limits.work_fields) {
    limitErrors.workfields = [
      `you can have a maximum of ${limits.work_fields} work field${limits.work_fields === 1 ? "" : "s"}. ` +
        removalSuffix(workfieldCount, limits.work_fields),
    ]
  }
  const genreCount = data.genres?.length ?? 0
  if (genreCount > limits.genres) {
    limitErrors.genres = [
      `you can have a maximum of ${limits.genres} music genre${limits.genres === 1 ? "" : "s"}. ` +
        removalSuffix(genreCount, limits.genres),
    ]
  }
  const linkCount = data.links?.length ?? 0
  if (linkCount > limits.links) {
    limitErrors.links = [
      `you can have a maximum of ${limits.links} link${limits.links === 1 ? "" : "s"}. ` +
        removalSuffix(linkCount, limits.links),
    ]
  }

  return limitErrors
}

export { checkCatalogLimits }
export type { CatalogCounts }
