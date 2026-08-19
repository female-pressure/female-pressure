// error message catalog

const nameRequiredErrorMessage =
  "we need your name. you can set the value below to private if you don't want to disclose it."
const invalidEmailError = "please enter a valid email address"
const invalidPhoneNumberError = "please enter a valid phone number"
const invalidUrlError = "please enter a valid link including http"
const maximumLength50CharactersError = "the maximum length is 50 characters"
const duplicateEntryError = "this value has already been added"
const duplicateLinkError = "this link has already been added"
const aliasMatchesDisplayNameError =
  "an alias can't be the same as your display name"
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
  invalidEmailError,
  invalidUrlError,
  invalidPhoneNumberError,
  maximumLength50CharactersError,
  nameRequiredErrorMessage,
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
