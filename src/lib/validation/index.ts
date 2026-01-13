import type { BookingContact } from "../../interfaces/models/members"
import type FormError from "../../interfaces/FormError"

import { ZodError } from "zod"
import { guessContactType } from "../service"
import {
  // e164Regex,
  invalidEmailError,
  invalidPhoneNumberError,
  invalidUrlError,
} from "./errorMessages"
import { phoneValidator } from "./validators"

const emailRegex =
  /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
const webLinkRegex =
  /https?:\/\/(www\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_+.~#?&\/=]*)/

class ValidationError extends Error {}

function validateContact(
  contact: Pick<BookingContact, "email" | "phone" | "web_link">
): Pick<BookingContact, "email" | "phone" | "web_link"> | ValidationError {
  const value = contact.email || contact.phone || contact.web_link || ""

  const type = guessContactType(value)

  switch (type) {
    case "email":
      if (emailRegex.test(value)) {
        return { email: value, phone: null, web_link: null }
      }
      return new ValidationError(invalidEmailError)

    case "phone":
      try {
        phoneValidator.parse(value)
        return { email: null, phone: value, web_link: null }
      } catch (err) {
        if (err instanceof ZodError) {
          return new ValidationError(
            err.issues[0]?.message || invalidPhoneNumberError
          )
        }
        return new ValidationError(invalidPhoneNumberError)
      }

    case "web_link":
      if (webLinkRegex.test(value)) {
        return { email: null, phone: null, web_link: value }
      }
      return new ValidationError(invalidUrlError)
  }
}

function fromZodError(error: ZodError): FormError {
  const result: FormError = {}
  error.issues.forEach((issue) => {
    const path = String(issue.path[0])
    if (!result[path]) {
      // only take the first error message per field
      result[path] = [issue.message]
    }
  })
  return result
}

export { fromZodError, ValidationError, validateContact }
