import Link from "next/link"

const EmailExistsError = () => (
  <>
    this email is linked to an existing member account. you likely already have
    a profile. please{" "}
    <Link href="/member/login" className="errorLink" scroll={true}>
      log in
    </Link>{" "}
    or{" "}
    <Link href="/member/forgot-password" className="errorLink" scroll={true}>
      reset your password
    </Link>{" "}
    instead, or{" "}
    <Link href="/search" className="errorLink" scroll={true}>
      search for your profile
    </Link>{" "}
    to double check.
  </>
)

export default EmailExistsError
