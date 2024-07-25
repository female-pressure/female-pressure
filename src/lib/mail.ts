import { createTransport } from "nodemailer"

async function sendMail(
  from: string,
  to: string,
  subject: string,
  text: string
) {
  const options = {
    host: process.env.MAIL_HOST || "localhost",
    port: process.env.MAIL_PORT || 25,
    auth: {
      user: process.env.MAIL_USER || "",
      pass: process.env.MAIL_PASS || "",
    },
  }
  const message = {
    from,
    to,
    subject,
    text,
  }
  const transporter = createTransport(options)
  const result = await transporter.sendMail(message)
}

export { sendMail }
