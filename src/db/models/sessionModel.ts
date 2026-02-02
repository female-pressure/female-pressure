/**
 * Session model for database-backed sessions
 */
import crypto from "crypto"
import { fetchOne, runQuery, runUpdateQuery } from "../db"

// Session duration: 30 days in milliseconds
const SESSION_DURATION_MS = 30 * 24 * 60 * 60 * 1000

// Refresh threshold: 1 day in milliseconds
const REFRESH_THRESHOLD_MS = 24 * 60 * 60 * 1000

export interface DbSession {
  session_id: number
  member_id: number
  token: string
  expires_at: Date
  created_at: Date
  updated_at: Date
}

/**
 * Generate a random session token
 */
export function generateSessionToken(): string {
  return `fp_${crypto.randomBytes(32).toString("hex")}`
}

/**
 * Create a new session in the database
 */
export async function createSession(memberId: string): Promise<string> {
  const token = generateSessionToken()
  const expiresAt = new Date(Date.now() + SESSION_DURATION_MS)

  const query = `
    INSERT INTO sessions (member_id, token, expires_at, created_at, updated_at)
    VALUES ($1, $2, $3, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
    RETURNING token
  `
  await runQuery(query, [memberId, token, expiresAt.toISOString()])
  return token
}

/**
 * Get session by token
 */
export async function getSessionByToken(
  token: string
): Promise<DbSession | null> {
  const query = `
    SELECT session_id, member_id, token, expires_at, created_at, updated_at
    FROM sessions
    WHERE token = $1
  `
  const result = await runQuery<DbSession>(query, [token])
  return fetchOne(result)
}

/**
 * Check if session needs refresh (older than 1 day)
 */
export function sessionNeedsRefresh(session: DbSession): boolean {
  const updatedAt = new Date(session.updated_at).getTime()
  const age = Date.now() - updatedAt
  return age > REFRESH_THRESHOLD_MS
}

/**
 * Refresh session - update expires_at and updated_at
 */
export async function refreshSession(token: string): Promise<boolean> {
  const expiresAt = new Date(Date.now() + SESSION_DURATION_MS)

  const query = `
    UPDATE sessions
    SET expires_at = $2, updated_at = CURRENT_TIMESTAMP
    WHERE token = $1
  `
  const result = await runUpdateQuery(query, [token, expiresAt.toISOString()])
  return (result ?? 0) > 0
}

/**
 * Delete session by token (logout)
 */
export async function deleteSession(token: string): Promise<boolean> {
  const query = `
    DELETE FROM sessions
    WHERE token = $1
  `
  const result = await runUpdateQuery(query, [token])
  return (result ?? 0) > 0
}

/**
 * Delete all sessions for a member (logout from all devices)
 */
export async function deleteAllSessionsForMember(
  memberId: string
): Promise<number> {
  const query = `
    DELETE FROM sessions
    WHERE member_id = $1
  `
  return (await runUpdateQuery(query, [memberId])) ?? 0
}

/**
 * Delete expired sessions (cleanup)
 */
export async function deleteExpiredSessions(): Promise<number> {
  const query = `
    DELETE FROM sessions
    WHERE expires_at < CURRENT_TIMESTAMP
  `
  return (await runUpdateQuery(query)) ?? 0
}

/**
 * Check if session is expired
 */
export function isSessionExpired(session: DbSession): boolean {
  return new Date(session.expires_at) < new Date()
}

export { SESSION_DURATION_MS }
