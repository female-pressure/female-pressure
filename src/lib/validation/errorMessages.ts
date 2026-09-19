// error message catalog

const firstNameRequiredError = "we need the first name"
const lastNameRequiredError = "we need the last name"
const invalidEmailError = "please enter a valid email address"
const invalidPhoneNumberError = "please enter a valid phone number"
const invalidUrlError = "please enter a valid link including http"

// a domain violation names the domain and carries no value, so when the write
// held several values there is no way to say which one was refused
const ambiguousUrlError =
  "one of these links was refused, please check that each is valid including http"
const ambiguousEmailError =
  "one of these email addresses was refused, please check that each is valid"
const ambiguousPhoneNumberError =
  "one of these phone numbers was refused, please check that each is valid"

// the one url problem with no obvious repair: which # starts the fragment is a
// choice only the member can make. bare brackets and a lone % are encoded for
// them on blur instead (see encodeReservedLiterals).
const multipleFragmentsError = "a link can only contain one # sign"
// https://female-pressure.net@evil.com/ reads as a female:pressure link and goes
// to evil.com, because everything before the @ is a username. profile links are
// public and clickable, so this is refused rather than explained away.
const credentialsInUrlError = "a link can't contain an @ sign before the domain"
// link_check1_auth_puny allows at most 253 characters for the domain
const linkDomainTooLongError =
  "the domain of a link can't be longer than 253 characters"
const duplicateEntryError = "this value has already been added"
const duplicateLinkError = "this link has already been added"
const aliasMatchesDisplayNameError =
  "an alias can't be the same as the display name"
const nonEmptyNameError = "please enter a name"

const invalidTokenError = "invalid token. please start the process again."
const multipleRecordsFoundError = "multiple records found for your request"

const profileLockedMessage =
  "your profile is currently being edited by an admin, please try again in a few minutes"

const recordLockedError = "this record is locked by another admin"
const lockCheckFailedError = "could not check the lock"
const lockExpiredMessage =
  "your lock on this record has expired, other admins can open it now"
// an admin write refused because her lock has run out: another admin holds the
// record now, or nobody does and she can lock it again
const lockTakenError =
  "your lock has expired, another admin is locking this record"
const lockNotHeldError = "your lock has expired, lock the record again to save"
// in the panel, in place of "lock again", while another admin holds the record
const lockTakenNote = "another admin is locking this record"
// the record left the list while the lock was lost, handled by another admin
const joinRequestGoneError = "this join request is no longer pending"
const pendingAccountGoneError = "this account is no longer pending"
const sessionEndedError = "your session has ended, please log in again"
// an edit-pages save refused because the entry changed after the form loaded
// it: another admin, the link check page, the podcast refetch, pgAdmin
const changedMeanwhileError =
  "this entry was changed since you opened it, reload the page to see the change"

const memberDeletedDuringEditError = "this member profile was deleted"

const memberAlreadyDeletedError = "this member profile was already deleted"

const internalServerError =
  "an unexpected error occurred. please try again later."
// the same thing with a reference the member can quote. the raw database error
// is logged beside this code, so an admin can find the exact failure from a
// screenshot without the message itself having to describe our schema on a
// public form.
const internalServerErrorWithReference = (reference: string) =>
  `an unexpected error occurred [code ${reference}]`

const emailExistsCode = "email-exists"

export {
  aliasMatchesDisplayNameError,
  duplicateEntryError,
  duplicateLinkError,
  invalidEmailError,
  invalidPhoneNumberError,
  invalidUrlError,
  ambiguousUrlError,
  ambiguousEmailError,
  ambiguousPhoneNumberError,
  credentialsInUrlError,
  linkDomainTooLongError,
  multipleFragmentsError,
  firstNameRequiredError,
  lastNameRequiredError,
  nonEmptyNameError,
  // forgot password flow
  invalidTokenError,
  multipleRecordsFoundError,
  // the admin record lock as the member sees it: a standing notice on arrival,
  // and on a save attempt when the admin took the lock after the member had
  // already opened the page
  profileLockedMessage,
  recordLockedError,
  lockCheckFailedError,
  lockExpiredMessage,
  lockTakenError,
  lockNotHeldError,
  lockTakenNote,
  joinRequestGoneError,
  pendingAccountGoneError,
  sessionEndedError,
  changedMeanwhileError,
  memberDeletedDuringEditError,
  memberAlreadyDeletedError,
  // general errors
  internalServerError,
  internalServerErrorWithReference,
  // join flow: email already in use (code, resolved to a rich message client-side)
  emailExistsCode,
}
