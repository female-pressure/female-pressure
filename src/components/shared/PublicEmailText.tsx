// the speed bump of PublicEmail, for an address that is only read, not written
// to. no client js, so it stays a server component; callers pass the split
// user/domain, never a whole address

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
