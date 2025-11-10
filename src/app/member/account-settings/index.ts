export type FormErrors = { [key: string]: string[] | undefined }

export const initState = () => ({
  error: undefined,
  errors: undefined,
  success: false,
})
