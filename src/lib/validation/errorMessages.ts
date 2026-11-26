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

// the one url problem with no obvious repair: which # starts the fragment is
// the member's choice. brackets and a lone % are encoded for her on blur
const multipleFragmentsError = "a link can only contain one # sign"
// female-pressure.net@evil.com reads as ours but opens evil.com; profile links
// are public and clickable, so this is refused rather than explained
const credentialsInUrlError = "a link can't contain an @ sign before the domain"
// link_check1_auth_puny allows at most 253 characters for the domain
const linkDomainTooLongError =
  "the domain of a link can't be longer than 253 characters"
const duplicateEntryError = "this value has already been added"
const duplicateLinkError = "this link has already been added"
const aliasMatchesDisplayNameError =
  "an alias can't be the same as the display name"
const displayNameIsAliasError =
  "this name is already an alias. to use it as the display name, remove the alias first."
const nonEmptyNameError = "please enter a name"

const invalidTokenError = "invalid token. please start the process again."
const multipleRecordsFoundError = "multiple records found for your request"

const profileLockedMessage =
  "your profile is currently being edited by an admin, please try again in a few minutes"
const displayNameLockedMessage =
  "your profile is currently being edited by an admin, changing your display name is blocked for now"

const recordLockedError = "this record is locked by another admin"
const lockCheckFailedError = "could not check the lock"
const lockExpiredMessage =
  "your lock on this record has expired, other admins can open it now"
// an admin write refused because her lock has run out: another admin holds the
// record now, or nobody does and she can lock it again
const lockTakenError =
  "your lock has expired, another admin is locking this record"
const lockNotHeldError =
  "your lock has expired, lock the record again to make changes"
// in the panel, in place of "lock again", while another admin holds the record
const lockTakenNote = "another admin is locking this record"
// flash while another tab or window of hers has opened the same record
const lockInOtherTabNote = "this record is open in another window"
// the record left the list while the lock was lost, handled by another admin
const joinRequestGoneError = "this join request is no longer pending"
const pendingAccountGoneError = "this account is no longer pending"
// as const: the admin guards return it, and their callers narrow on it
const sessionEndedError = "your session has ended, please log in again" as const
// an edit-page save refused because the entry changed after the form loaded it
const changedMeanwhileError =
  "this entry was changed since you opened it, reload the page to see the change"

const memberDeletedDuringEditError = "this member profile was deleted"

const memberAlreadyDeletedError = "this member profile was already deleted"

const internalServerError =
  "an unexpected error occurred. please try again later."
// the same with a reference the member can quote, logged beside the raw error,
// so a screenshot finds the failure without the message describing the schema
const internalServerErrorWithReference = (reference: string) =>
  `an unexpected error occurred [code ${reference}]`
// a page opened before a deploy calls an action the new build no longer has
const staleDeploymentError =
  "the site was just updated. please reload the page, your last changes were not saved"
// our own wording with the code an admin route sent, and its database text below
const withReference = (
  message: string,
  body?: { reference?: string; databaseText?: string } | null
) =>
  body?.reference
    ? `${message} [code ${body.reference}]${
        body.databaseText ? `\n${body.databaseText}` : ""
      }`
    : message

// for a save: every saving form rolls back a refused write, so nothing was kept
const unsavedChangesWithReference = (reference: string) =>
  `your changes could not be saved because of an unexpected error [code ${reference}]`
// the same for a verification link: `retry` when the link still works
const emailNotVerifiedWithReference = (reference: string, retry = false) =>
  `your email address could not be verified because of an unexpected error [code ${reference}]${retry ? ". please try the link again later." : ""}`
// a max_watch cap the app's own count did not catch, under the section, with
// the unsaved changes message in the flash
const maximumReachedError = (maximum: number, noun: string) =>
  `the marked entry can't be added, the maximum of ${maximum} ${noun} is reached`

// andreas's test raise in update_members()
const firstNameWrongEndingError = "a first name can't end with 🤡💚🏆"

const emailTakenError =
  "sorry, this email is already associated with another account. please choose a different address."
// with the date when the database sends it
const slugBlockedError = (date?: string) =>
  date
    ? `the change would result in a different profile url. your profile url can't be changed until after ${date}.`
    : "the change would result in a different profile url, which can't be changed yet"

const accountLinkInvalidError = "sorry, the link you have clicked is invalid"
const verifyLinkInvalidError =
  "sorry, the link you have clicked is invalid. if you were sent a newer one, please use that."
// both followed by <AlreadyCreatedLogin />
const createAccountLinkInvalidError =
  "sorry, the link you have clicked is invalid. if you were sent a newer one, please use that."
// the link stopped matching while the form was open
const createAccountLinkLostError =
  "this link is no longer valid, so your entries could not be saved. if you were sent a newer link, please use that one."
const accountLinkExpiredError =
  "sorry, the link you have clicked has expired. we'll send you an email with a link to start again."
const inviteLinkExpiredError =
  "sorry, the link to create your account has expired. please ask the admin who invited you for a new one."

const emailExistsCode = "email-exists"

const tooManyAttemptsError = "too many attempts, please try again later"

export {
  aliasMatchesDisplayNameError,
  displayNameIsAliasError,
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
  // the admin record lock as the member sees it: on arrival, and on a save
  // when the admin took the lock after she opened the page
  profileLockedMessage,
  displayNameLockedMessage,
  recordLockedError,
  lockCheckFailedError,
  lockExpiredMessage,
  lockTakenError,
  lockNotHeldError,
  lockTakenNote,
  lockInOtherTabNote,
  joinRequestGoneError,
  pendingAccountGoneError,
  sessionEndedError,
  changedMeanwhileError,
  memberDeletedDuringEditError,
  memberAlreadyDeletedError,
  // general errors
  internalServerError,
  internalServerErrorWithReference,
  staleDeploymentError,
  unsavedChangesWithReference,
  withReference,
  emailNotVerifiedWithReference,
  maximumReachedError,
  emailTakenError,
  firstNameWrongEndingError,
  slugBlockedError,
  // app-built links: verify-email form, old-username reset
  accountLinkInvalidError,
  // emailed links
  verifyLinkInvalidError,
  createAccountLinkInvalidError,
  createAccountLinkLostError,
  accountLinkExpiredError,
  inviteLinkExpiredError,
  // join flow: email already in use (code, resolved to a rich message client-side)
  emailExistsCode,
  tooManyAttemptsError,
}
