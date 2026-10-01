// a save runs only while the row's md5 still matches the one its form loaded,
// so it cannot overwrite a later change, even in columns no form shows.
// change detection, not security: a new column changes every version, so a
// form open during that migration is refused once, then works after a reload
export const rowVersionSql = (alias: string) => `md5(${alias}::text)`

// "changed": the row changed since the form loaded it; "gone": it was deleted
export type SaveOutcome = "saved" | "changed" | "gone"
