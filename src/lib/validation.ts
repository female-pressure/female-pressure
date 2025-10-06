import type { ZodError } from "zod"
import type FormError from "../interfaces/FormError"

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

export { fromZodError }
