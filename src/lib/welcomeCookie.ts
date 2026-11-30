// "<token>.<name>": a link token (hex or base64url) never contains ".", a
// name may contain anything
export const welcomeCookieValue = (token: string, name: string) =>
  `${token}.${name}`

// the greeting name, if the cookie belongs to this token
export function welcomeName(
  value: string | undefined,
  token: string
): string | null {
  const dot = value?.indexOf(".") ?? -1
  if (!value || dot < 0 || value.slice(0, dot) !== token) {
    return null
  }
  return value.slice(dot + 1)
}
