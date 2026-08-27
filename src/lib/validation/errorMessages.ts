// error message catalog

const firstNameRequiredError = "we need the first name"
const lastNameRequiredError = "we need the last name"
const invalidEmailError = "please enter a valid email address"
// an apostrophe is legal per RFC 5322 and google workspace issues addresses
// containing one, but the fp_admin.mail domain does not accept it. saying so
// specifically matters: a generic "invalid email address" would leave someone
// staring at an address they know is correct, with no way to act on it.
const apostropheEmailError =
  "sorry, we don't support email addresses with an apostrophe. if that's your only address, please use the feedback form and we'll sort it out."
const invalidUrlError = "please enter a valid link including http"
const duplicateEntryError = "this value has already been added"
const duplicateLinkError = "this link has already been added"
const aliasMatchesDisplayNameError =
  "an alias can't be the same as the display name"
const nonEmptyNameError = "please enter a name"

const invalidTokenError = "invalid token. please start the process again."
const multipleRecordsFoundError = "multiple records found for your request"

const recordLockedByAdminError =
  "your profile is currently being edited by an admin, please try again in a few minutes"

const memberDeletedDuringEditError = "this member profile was deleted"

const memberAlreadyDeletedError = "this member profile was already deleted"

const internalServerError =
  "an unexpected error occurred. please try again later."

const emailExistsCode = "email-exists"

export {
  aliasMatchesDisplayNameError,
  duplicateEntryError,
  duplicateLinkError,
  apostropheEmailError,
  invalidEmailError,
  invalidUrlError,
  firstNameRequiredError,
  lastNameRequiredError,
  nonEmptyNameError,
  // forgot password flow
  invalidTokenError,
  multipleRecordsFoundError,
  // admin record lock
  recordLockedByAdminError,
  // admin editing a member who was deleted mid-edit
  memberDeletedDuringEditError,
  memberAlreadyDeletedError,
  // general errors
  internalServerError,
  // join flow: email already in use (code, resolved to a rich message client-side)
  emailExistsCode,
}
