/*
 * The "changed meanwhile" check for press, links, podcasts, events and
 * projects. Every listed row carries a version, an md5 of the whole row as
 * postgres prints it; the form sends it back and the update runs only while
 * the row still has it. So a save cannot overwrite a change made after the
 * form was opened — another admin, "use new link", the refetch panel, pgAdmin
 * — and every column counts, the ones no form shows included.
 *
 * Change detection, not security. A new column changes every version, so a
 * form open during that migration is refused once and works after a reload.
 */
export const rowVersionSql = (alias: string) => `md5(${alias}::text)`

// what a save came to: saved, refused because the row changed since the form
// loaded it, or refused because the row is gone
export type SaveOutcome = "saved" | "changed" | "gone"
