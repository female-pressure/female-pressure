import type UnsentMail from "@/interfaces/UnsentMail"

export function mailtoHref({ to, subject, body }: UnsentMail) {
  const address = encodeURIComponent(to).replace("%40", "@")
  // RFC 6068 wants CRLF line breaks
  const text = encodeURIComponent(body.replace(/\r?\n/g, "\r\n"))
  return `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${text}`
}
