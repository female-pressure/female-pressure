import { beforeEach, describe, expect, it, jest } from "@jest/globals"
import { act, renderHook, waitFor } from "@testing-library/react"
import { useEditLock } from "@/hooks/useEditLock"
import { sessionEndedError } from "@/lib/validation/errorMessages"

type Answer = { status: number; body?: object }

// the lock route's answer per method; GET is the check
let answers: Record<string, Answer>
const calls: string[] = []

const reply = ({ status, body = {} }: Answer) =>
  ({ ok: status < 400, status, json: async () => body }) as Response

beforeEach(() => {
  calls.length = 0
  answers = {
    POST: { status: 200, body: { result: true, secondsLeft: 3600 } },
    DELETE: { status: 200 },
    GET: { status: 200, body: { result: false } },
  }
  global.fetch = jest.fn(async (_url: unknown, init?: RequestInit) => {
    const method = init?.method ?? "GET"
    calls.push(method)
    return reply(answers[method])
  }) as unknown as typeof fetch
})

const callbacks = () => ({
  onLockedByOther: jest.fn(),
  onError: jest.fn<(message: string) => void>(),
  onClosedAndReleased: jest.fn(),
  onLockExpired: jest.fn(),
  onRelocked: jest.fn(),
  onLockTaken: jest.fn(),
  onLockFree: jest.fn(),
})

describe("useEditLock after the session has ended", () => {
  it("says so when locking is refused", async () => {
    answers.POST = { status: 401 }
    const cb = callbacks()
    renderHook(() => useEditLock(1, cb))
    await waitFor(() =>
      expect(cb.onError).toHaveBeenCalledWith(sessionEndedError)
    )
  })

  it("says so when releasing is refused", async () => {
    answers.DELETE = { status: 401 }
    const cb = callbacks()
    const { unmount } = renderHook(() => useEditLock(2, cb))
    await waitFor(() => expect(calls).toContain("POST"))
    unmount()
    await waitFor(() =>
      expect(cb.onError).toHaveBeenCalledWith(sessionEndedError)
    )
  })

  it("keeps the background check of a lost lock silent", async () => {
    answers.GET = { status: 401 }
    const cb = callbacks()
    const { result } = renderHook(() => useEditLock(3, cb))
    await waitFor(() => expect(calls).toContain("POST"))
    act(() => result.current.markLost())
    await waitFor(() => expect(calls).toContain("GET"))
    expect(cb.onError).not.toHaveBeenCalled()
    expect(cb.onLockTaken).not.toHaveBeenCalled()
    expect(cb.onLockFree).not.toHaveBeenCalled()
  })
})
