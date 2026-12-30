/**
 * @jest-environment node
 */
import { expect, it, jest } from "@jest/globals"

import { mailtoHref } from "@/lib/mailtoHref"

jest.mock("@/lib/email", () => ({ sendMail: jest.fn() }))

const mail = { subject: "s & t?", body: "dear ä,\n\n1 + 1", footer: "footer" }

it("returns nothing for a sent mail, and a failed one without its footer", async () => {
  const { trySendMail } = await import("@/lib/trySendMail")
  const { sendMail } = (await import("@/lib/email")) as unknown as {
    sendMail: jest.MockedFunction<typeof import("@/lib/email").sendMail>
  }
  expect(await trySendMail("a@b.test", mail)).toBeUndefined()

  const errorSpy = jest.spyOn(console, "error").mockImplementation(() => {})
  sendMail.mockRejectedValueOnce(new Error("mail server down"))
  expect(await trySendMail("a@b.test", mail)).toEqual({
    to: "a@b.test",
    subject: mail.subject,
    body: mail.body,
  })
  expect(errorSpy).toHaveBeenCalled()
  errorSpy.mockRestore()
})

it("puts address, subject and text into the mailto link", () => {
  const url = new URL(mailtoHref({ to: "a+b@c.test", ...mail }))
  expect(decodeURIComponent(url.pathname)).toBe("a+b@c.test")
  const [subject, body] = url.search
    .slice(1)
    .split("&")
    .map((part) => decodeURIComponent(part.split("=")[1]))
  expect(subject).toBe(mail.subject)
  expect(body).toBe("dear ä,\r\n\r\n1 + 1")
})
