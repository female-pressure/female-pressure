const errorMessages: Record<string, React.ReactNode> = {
  email_not_found: (
    <>
      sorry, we cannot find this email address. please try another.
      <br />
      <br />
      if you can't remember the email used for your account, please contact{" "}
      <a href="mailto:info@femalepressure.net" className="errorLink">
        info@femalepressure.net
      </a>{" "}
      for help.
    </>
  ),
  old_login_not_found: (
    <>
      sorry, we cannot find this username. please try another.
      <br />
      <br />
      if you can't remember the username used for your account, please contact{" "}
      <a href="mailto:info@femalepressure.net" className="errorLink">
        info@femalepressure.net
      </a>{" "}
      for help.
    </>
  ),
  invalid_token: "invalid token. please start the process again.",
  multiple_records_found: "multiple records found for your request.",
  internal_server_error:
    "an unexpected error occurred. please try again later.",
}

export default errorMessages
