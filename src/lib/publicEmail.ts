// Splits a validated address for PublicEmail so the clean user@domain never
// crosses to the client as one string. Assumes exactly one "@" (guaranteed by
// our email validation).
const splitEmail = (email: string) => {
  const [user, domain] = email.split("@")
  return { user, domain }
}

export { splitEmail }
