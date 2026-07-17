import PublicEmail from "@/components/shared/PublicEmail"
import { EMAILS } from "@/lib/publicEmail"

type Mode = "username" | "email address"

const UserNotFoundError = ({ mode }: { mode: Mode }) => (
  <>
    sorry, we can't find this {mode}. please try another.
    <br />
    <br />
    if you can't remember the {mode} used for your account, please contact{" "}
    <PublicEmail className="errorLink" {...EMAILS.info} /> for help.
  </>
)

export default UserNotFoundError
