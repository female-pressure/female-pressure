/**
 * A stable id for a row that has no key of its own yet — the addable field
 * groups use it so a react key survives reordering and removal, where an index
 * would not.
 *
 * randomUUID needs a secure context, so the fallback covers plain http (a local
 * dev host over the network, say). Collisions do not matter here: the id lives
 * only in the browser, for the lifetime of the form.
 */
export const makeId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `id-${Math.random().toString(36).slice(2)}`
