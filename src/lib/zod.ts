import { boolean, object, string } from "zod"

export const signInSchema = object({
  email: string({ required_error: "Email is required" })
    .trim()
    .min(1, "Email or Username is required"),
  password: string({ required_error: "Password is required" }).min(
    1,
    "Password is required"
  ),
})

export const verifyEmailSchema = object({
  email: string()
    .trim()
    .min(1, { message: "email is required" })
    .email("please enter a valid email address."),
  gdprConsent: boolean().refine(
    (c) => c === true,
    "please confirm that you consent with our GDPR privacy notice."
  ),
  token: string(),
})

export const passwordForgotSchema = object({
  email: string()
    .trim()
    .min(1, { message: "email can not be empty" })
    .email("please enter a valid email address."),
})
