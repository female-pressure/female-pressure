import type Email from "@/interfaces/Email"
import type { EmailAddress } from "@/interfaces/Email"
import type UnsentMail from "@/interfaces/UnsentMail"
import { sendMail } from "@/lib/email"
import { logError } from "@/lib/log"

/** for mails about something already saved: a failed one is returned, not thrown */
export async function trySendMail(
  to: EmailAddress,
  email: Email
): Promise<UnsentMail | undefined> {
  try {
    await sendMail(to, email)
  } catch (e) {
    logError(e)
    return { to, subject: email.subject, body: email.body }
  }
}
