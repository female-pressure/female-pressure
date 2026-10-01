// the cookie carries the raw token and the database only its hash, so a leaked
// database does not hand over active sessions
import crypto from "crypto"
import { fetchOne, runQuery, runUpdateQuery } from "../db"

const SESSION_DURATION_MS = 30 * 24 * 60 * 60 * 1000

const REFRESH_THRESHOLD_MS = 24 * 60 * 60 * 1000

interface DbSession {
  member_id: number
  token: string // the hash, not the raw token
  expires_at: Date
  created_at: Date
  updated_at: Date
}

function hashToken(token: string): string {
  return crypto.createHash("sha256").update(token).digest("hex")
}

function generateSessionToken(): string {
  return `fp_${crypto.randomBytes(32).toString("hex")}`
}

export async function createSession(memberId: string): Promise<string> {
  const token = generateSessionToken()
  const tokenHash = hashToken(token)
  const expiresAt = new Date(Date.now() + SESSION_DURATION_MS)

  const query = `
    INSERT INTO sessions (
          member_id
        , token
        , expires_at
        , created_at
        , updated_at
    )
    VALUES (
          $1
        , $2
        , $3
        , CURRENT_TIMESTAMP
        , CURRENT_TIMESTAMP
    )
  `
  await runQuery(query, [memberId, tokenHash, expiresAt.toISOString()])
  return token
}

export async function getSessionByToken(
  token: string
): Promise<DbSession | null> {
  const tokenHash = hashToken(token)
  const query = `
    SELECT member_id
         , token
         , expires_at
         , created_at
         , updated_at
      FROM sessions
     WHERE token = $1
  `
  const result = await runQuery<DbSession>(query, [tokenHash])
  return fetchOne(result)
}

export function sessionNeedsRefresh(session: DbSession): boolean {
  const updatedAt = new Date(session.updated_at).getTime()
  const age = Date.now() - updatedAt
  return age > REFRESH_THRESHOLD_MS
}

export async function refreshSession(token: string): Promise<boolean> {
  const tokenHash = hashToken(token)
  const expiresAt = new Date(Date.now() + SESSION_DURATION_MS)

  const query = `
    UPDATE sessions
       SET expires_at = $2
         , updated_at = CURRENT_TIMESTAMP
    WHERE token = $1
  `
  const result = await runUpdateQuery(query, [
    tokenHash,
    expiresAt.toISOString(),
  ])
  return (result ?? 0) > 0
}

export async function deleteSession(token: string): Promise<boolean> {
  const tokenHash = hashToken(token)
  const query = `
    DELETE FROM sessions
     WHERE token = $1
  `
  const result = await runUpdateQuery(query, [tokenHash])
  return (result ?? 0) > 0
}

export async function deleteAllSessionsForMember(
  memberId: string
): Promise<number> {
  const query = `
    DELETE FROM sessions
     WHERE member_id = $1
  `
  return (await runUpdateQuery(query, [memberId])) ?? 0
}

// after a password change: the acting device stays logged in
export async function deleteOtherSessionsForMember(
  memberId: string,
  currentToken: string
): Promise<number> {
  const tokenHash = hashToken(currentToken)
  const query = `
    DELETE FROM sessions
     WHERE member_id = $1
       AND token <> $2
  `
  return (await runUpdateQuery(query, [memberId, tokenHash])) ?? 0
}

export async function deleteExpiredSessions(): Promise<number> {
  const query = `
    DELETE FROM sessions
     WHERE expires_at < CURRENT_TIMESTAMP
  `
  return (await runUpdateQuery(query)) ?? 0
}

export function isSessionExpired(session: DbSession): boolean {
  return new Date(session.expires_at) < new Date()
}

export { SESSION_DURATION_MS }
