import type { ZodError } from "zod"
import type FormError from "../interfaces/FormError"

function fromZodError(error: ZodError) {
  const result: FormError = {}
  error.issues.forEach((issue) => {
    const path = `${String(issue.path[0])}`
    if (Array.isArray(result[path])) {
      result[path].push(issue.message)
    } else {
      result[path] = [issue.message]
    }
  })
  return result
}

export { fromZodError }
