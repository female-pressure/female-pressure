/**
 * a stable key for addable rows, which an index is not after reordering.
 * randomUUID needs a secure context, hence the http fallback; collisions do not
 * matter for an id that lives only as long as the form
 */
export const makeId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `id-${Math.random().toString(36).slice(2)}`
