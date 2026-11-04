import Link from "next/link"

const EmailExistsError = () => (
  <>
    this email address is already registered with us. please{" "}
    <Link href="/member/login" className="errorLink" scroll={true}>
      log in
    </Link>
    , or use{" "}
    <Link href="/member/forgot-password" className="errorLink" scroll={true}>
      forgot password
    </Link>
    : we’ll send you an email with the next step. you can also{" "}
    <Link href="/search" className="errorLink" scroll={true}>
      search for your profile
    </Link>
    .
  </>
)

export default EmailExistsError
