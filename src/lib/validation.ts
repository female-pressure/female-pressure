import type { BookingContact } from "../interfaces/models/members"
import type { ZodError } from "zod"
import type FormError from "../interfaces/FormError"

import { guessContactType } from "./service"
import {
  e164Regex,
  invalidEmailError,
  invalidPhoneNumberError,
  invalidUrlError,
} from "./zod"

const emailRegex =
  /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
const webLinkRegex =
  /https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)/

class ValidationError extends Error {}

function validateContact(
  contact: Pick<BookingContact, "email" | "phone" | "web_link">
): Pick<BookingContact, "email" | "phone" | "web_link"> | ValidationError {
  const value = contact.email || contact.phone || contact.web_link || ""
  if (emailRegex.test(value)) {
    return { email: value, web_link: null, phone: null }
  }
  if (e164Regex.test(value)) {
    return { email: null, web_link: null, phone: value }
  }
  if (webLinkRegex.test(value)) {
    return { email: null, web_link: value, phone: null }
  }

  const guessed = guessContactType(value)
  switch (guessed) {
    case "email":
      return new ValidationError(invalidEmailError)
    case "phone":
      return new ValidationError(invalidPhoneNumberError)
    case "web_link":
    default:
      return new ValidationError(invalidUrlError)
  }
}

function fromZodError(error: ZodError): FormError {
  const result: FormError = {}
  error.issues.forEach((issue) => {
    const path = `${String(issue.path[0])}`
    // Only add the first error per field
    if (!result[path]) {
      result[path] = [issue.message]
    }
  })
  return result
}

export { fromZodError, ValidationError, validateContact }
