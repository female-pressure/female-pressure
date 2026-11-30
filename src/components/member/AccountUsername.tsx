// hidden: tells password managers whose password a form sets, so they save or
// update the right login instead of guessing from other fields
const AccountUsername = ({ email }: { email: string | null }) =>
  email ? (
    <input
      type="email"
      name="username"
      autoComplete="username"
      value={email}
      readOnly
      hidden
    />
  ) : null

export default AccountUsername
