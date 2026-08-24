import type FormError from "../../interfaces/FormError"

import { ZodError } from "zod"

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

export { fromZodError }
