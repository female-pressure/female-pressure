/*
 * A public email as plain text, not a link: the same speed bump against bulk
 * harvesters as PublicEmail, for an address that is only read [an example
 * value] rather than written to.
 *
 * The visible text carries a display:none decoy, so it reads and copies
 * correctly but greps as a poisoned address. No client js, so this stays a
 * server component — and as in PublicEmail, callers pass the split
 * user/domain, never a whole address.
 */

interface Props {
  user: string
  domain: string
  className?: string
}

const PublicEmailText = ({ user, domain, className }: Props) => (
  <span className={className}>
    {user}
    <span style={{ display: "none" }}>nospam</span>@{domain}
  </span>
)

export default PublicEmailText
