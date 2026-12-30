import type Email from "@/interfaces/Email"

import { createTransport, type TransportOptions } from "nodemailer"

const from = '"female:pressure notifications" <machine@femalepressure.net>'
// nobody reads machine@, only bounces should go there
const defaultReplyTo = "info@femalepressure.net"

async function sendMail(to: string, email: Email) {
  const { subject, body, footer, replyTo = defaultReplyTo } = email
  const text = footer ? `${body}\n\n${footer}` : body
  const message = {
    from,
    replyTo,
    to,
    subject,
    text,
  }

  // MAIL_LOG_ONLY: the e2e build, a production build without a mail server
  if (
    process.env.NODE_ENV !== "production" ||
    process.env.MAIL_LOG_ONLY === "1"
  ) {
    // eslint-disable-next-line no-console
    console.log(message)
    return
  }

  const transporter = createTransport({
    host: process.env.MAIL_HOST || "localhost",
    port: 587,
    secure: false,
    requireTLS: true,
    connectionTimeout: 15_000, // default: 2 minutes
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
