/**
 * A stable id for a row that has no key of its own yet, so the addable field
 * groups survive reordering and removal, where an index would not.
 *
 * randomUUID needs a secure context, hence the fallback for plain http.
 * Collisions do not matter: the id lives in the browser, for the lifetime of
 * the form.
 */
export const makeId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `id-${Math.random().toString(36).slice(2)}`
