import type Email from "@/interfaces/Email"

import { createTransport, type TransportOptions } from "nodemailer"

const from = '"female:pressure notifications" <machine@femalepressure.net>'

async function sendMail(to: string, email: Email) {
  const { subject, body, footer } = email
  const text = `${body}\n\n${footer}`
  const message = {
    from,
    to,
    subject,
    text,
  }

  if (process.env.NODE_ENV !== "production") {
    // eslint-disable-next-line no-console
    console.log(message)
    return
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
  return await transporter.sendMail(message)
}

export { sendMail }
