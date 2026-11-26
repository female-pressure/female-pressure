import Link from "next/link"

// closes the create-account "link invalid" texts
const AlreadyCreatedLogin = () => (
  <>
    {" "}
    if you have already created your account, please{" "}
    <Link href="/member/login" className="errorLink">
      log in
    </Link>
    .
  </>
)

export default AlreadyCreatedLogin
