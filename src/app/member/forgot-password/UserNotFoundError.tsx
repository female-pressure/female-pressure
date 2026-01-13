type Mode = "username" | "email address"

const UserNotFoundError = ({ mode }: { mode: Mode }) => (
  <>
    sorry, we can't find this {mode}. please try another.
    <br />
    <br />
    if you can't remember the {mode} used for your account, please contact{" "}
    <a href="mailto:info@femalepressure.net" className="errorLink">
      info@femalepressure.net
    </a>{" "}
    for help.
  </>
)

export default UserNotFoundError
