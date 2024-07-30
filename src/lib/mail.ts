import { createTransport, type TransportOptions } from "nodemailer"

async function sendMail(
  from: string,
  to: string,
  subject: string,
  text: string
) {
  const message = {
    from,
    to,
    subject,
    text,
  }
  const transporter = createTransport({
    host: process.env.MAIL_HOST || "localhost",
    port: 587,
    secure: false,
    auth: {
      user: process.env.MAIL_USER || "",
      pass: process.env.MAIL_PASS || "",
    },
    tls: {
      ciphers: "SSLv3",
    },
  } as TransportOptions)
  const result = await transporter.sendMail(message)
}

export { sendMail }
