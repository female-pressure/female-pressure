/*
 * Renders a public email as plain, non-clickable text while keeping the clean
 * address out of the served HTML — the same speed bump against bulk spam
 * harvesters as PublicEmail, but without the mailto: link. Use this when the
 * address is shown for reading only (e.g. an example value), not as a contact
 * link.
 *
 * The visible text is server-rendered with a display:none decoy, so it reads
 * and copies correctly (the hidden "nospam" is skipped when selecting) but
 * greps as a poisoned address. No client JS is involved, so this stays a
 * server component. As with PublicEmail, pass the split user/domain (never a
 * whole address string) so the clean address never crosses to the client.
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
