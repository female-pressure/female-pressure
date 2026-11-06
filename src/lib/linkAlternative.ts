// a new address the link check found without a redirect: the same address with
// the other protocol (http or https). a permanent redirect always fills redir
export const isAlternative = (row: {
  location: string | null
  redir: string | null
}) => !!row.location && !row.redir
