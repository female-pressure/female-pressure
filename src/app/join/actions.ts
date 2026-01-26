"use server"
import { joinFormSchema } from "@/lib/validation/schemas"
import { initiateEmailVerification } from "@/lib/emailVerification"
import { checkEmailExists } from "@/db/models/authModel"
import {
  createMemberApplication,
  setPrimaryWeblink,
} from "@/db/models/memberApplicationModel"
import { ZodError } from "zod"

export async function submitJoinForm(formData: unknown) {
  const errors: { [key: string]: string } = {}
  let data

  try {
    data = joinFormSchema.parse(formData)
  } catch (error) {
    if (error instanceof ZodError) {
      const fieldErrors = error.flatten().fieldErrors
      // Convert array errors to single strings by taking the first message
      // and ignoring subsequent ones
      Object.entries(fieldErrors).forEach(([key, messages]) => {
        if (Array.isArray(messages) && messages.length > 0) {
          errors[key] = messages[0]
        }
      })
    }
  }

  // extract email from form data (even if validation failed)
  const { email } = data!

  // Check for duplicate email regardless of other validation errors
  // if the email itself is invalid, it is not gonna find a duplicate as all
  // emails in the database will be valid
  const emailExists = await checkEmailExists(email)
  if (emailExists) {
    errors.email =
      "sorry, this email is already associated with a member account. please double check, perhaps you already have an entry in our database. if not, please choose a different address."
  }

  // if there are any errors, return them now
  if (Object.keys(errors).length > 0) {
    return {
      success: false,
      errors,
    }
  }

  let memberId: string
  try {
    const result = await createMemberApplication(data!)
    if (result === null) {
      return {
        success: false,
        error: "member could not be created",
      }
    }
    memberId = result.toString()
  } catch (error: unknown) {
    // eslint-disable-next-line no-console
    console.error(error)
    return { success: false, error: (error as Error).message }
  }

  // how shall we deal with a failure in creation of the primary weblink?
  try {
    await setPrimaryWeblink(memberId, data!.website)
  } catch (error: unknown) {
    // eslint-disable-next-line no-console
    console.error("primary weblink could not be created", error)
  }

  {
    const result = await initiateEmailVerification(
      memberId,
      email,
      data!.first_name,
      "applicant"
    )
    if (result.isErr()) {
      return {
        error: result.error.message,
      }
    }
  }

  return {
    success: true,
    message:
      "application submitted successfully. please check your email for verification.",
  }
}
