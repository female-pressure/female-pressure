/*
 * "Changed meanwhile" check for the edit-pages tables: press, links, podcasts,
 * events and projects. An admin list query hands every row a version, an md5
 * of the whole row as postgres prints it; the form sends it back with a save,
 * and the update only runs while the row still has it. So a save cannot
 * overwrite what changed after the form was opened: another admin's save,
 * "use new link" on the link check page, the podcast refetch panel, an edit in
 * pgAdmin. All columns count, including the ones a form does not show.
 *
 * Only change detection, not security: md5 is fine for telling two versions of
 * a row apart. A new column changes every version, so a form open during such
 * a migration is refused once and works after a reload.
 */
export const rowVersionSql = (alias: string) => `md5(${alias}::text)`

// what a save came to: saved, refused because the row changed since the form
// loaded it, or refused because the row is gone
export type SaveOutcome = "saved" | "changed" | "gone"
