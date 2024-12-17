const VerifyEmail = (firstName: string, verifyEmailUrl: string) => {
  return {
    subject: "verify your email address",
    body: `dear ${firstName},

we need to verify your email address before you can access your account on femalepressure.net.
please verify your address by clicking this link:
${verifyEmailUrl}

the link will expire in 60 minutes.

best wishes from your machine@femalepressure.net
`,
  }
}

export default VerifyEmail
