import { beforeEach, describe, expect, it, jest } from "@jest/globals"
import { act, renderHook, waitFor } from "@testing-library/react"
import { useEditLock } from "@/hooks/useEditLock"
import { sessionEndedError } from "@/lib/validation/errorMessages"

type Answer = { status: number; body?: object }

// the lock route's answer per method; GET is the check
let answers: Record<string, Answer>
const calls: string[] = []
const urls: string[] = []
// tokens handed out by successive POSTs, newest last
let nextToken = 100

// BroadcastChannel between the hooks of one test, as between tabs: a message
// reaches every other open channel of that name
class FakeChannel {
  static open: FakeChannel[] = []
  onmessage: ((event: { data: unknown }) => void) | null = null
  constructor(public name: string) {
    FakeChannel.open.push(this)
  }
  postMessage(data: unknown) {
    for (const channel of FakeChannel.open) {
      if (channel !== this && channel.name === this.name) {
        setTimeout(() => channel.onmessage?.({ data }), 0)
      }
    }
  }
  close() {
    FakeChannel.open = FakeChannel.open.filter((channel) => channel !== this)
  }
}

const reply = ({ status, body = {} }: Answer) =>
  ({ ok: status < 400, status, json: async () => body }) as Response

beforeEach(() => {
  calls.length = 0
  urls.length = 0
  nextToken = 100
  FakeChannel.open = []
  global.BroadcastChannel = FakeChannel as unknown as typeof BroadcastChannel
  answers = {
    POST: { status: 200, body: { result: true, secondsLeft: 3600 } },
    DELETE: { status: 200 },
    GET: { status: 200, body: { result: false } },
  }
  global.fetch = jest.fn(async (url: unknown, init?: RequestInit) => {
    const method = init?.method ?? "GET"
    calls.push(method)
    urls.push(`${method} ${String(url)}`)
    const answer = answers[method]
    if (method === "POST" && answer.status < 400) {
      return reply({
        ...answer,
        body: { ...answer.body, token: String(nextToken++) },
      })
    }
    return reply(answer)
  }) as unknown as typeof fetch
})

const callbacks = () => ({
  onLockedByOther: jest.fn(),
  onError: jest.fn<(message: string) => void>(),
  onClosedAndReleased: jest.fn(),
  onLockExpired: jest.fn(),
  onTakenOver: jest.fn(),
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

describe("useEditLock releases only its own lock", () => {
  it("sends the token it got with the release", async () => {
    const cb = callbacks()
    const { unmount } = renderHook(() => useEditLock(4, cb))
    await waitFor(() => expect(calls).toContain("POST"))
    unmount()
    await waitFor(() =>
      expect(urls).toContain("DELETE /api/admin/member/4/lock?token=100")
    )
  })

  it("sends no release without a lock", async () => {
    answers.POST = { status: 500 }
    const cb = callbacks()
    const { unmount } = renderHook(() => useEditLock(5, cb))
    await waitFor(() => expect(cb.onError).toHaveBeenCalled())
    unmount()
    await new Promise((resolve) => setTimeout(resolve, 10))
    expect(calls).not.toContain("DELETE")
  })
})

describe("useEditLock with the record open in two tabs", () => {
  it("makes the older tab read-only and keeps its release out", async () => {
    const first = renderHook(() => useEditLock(6, callbacks()))
    await waitFor(() => expect(calls).toContain("POST"))
    const second = renderHook(() => useEditLock(6, callbacks()))
    await waitFor(() => expect(first.result.current.lockInOtherTab).toBe(true))
    expect(first.result.current.lockLost).toBe(true)
    expect(second.result.current.lockLost).toBe(false)
    first.unmount()
    await new Promise((resolve) => setTimeout(resolve, 10))
    expect(calls).not.toContain("DELETE")
  })

  it("takes the record back with edit here", async () => {
    const first = renderHook(() => useEditLock(7, callbacks()))
    await waitFor(() => expect(calls).toContain("POST"))
    const second = renderHook(() => useEditLock(7, callbacks()))
    await waitFor(() => expect(first.result.current.lockInOtherTab).toBe(true))
    act(() => first.result.current.relock())
    await waitFor(() => expect(second.result.current.lockInOtherTab).toBe(true))
    expect(first.result.current.lockLost).toBe(false)
    second.unmount()
    first.unmount()
    await waitFor(() =>
      expect(urls).toContain("DELETE /api/admin/member/7/lock?token=102")
    )
    expect(urls.filter((url) => url.startsWith("DELETE"))).toHaveLength(1)
  })
})

describe("useEditLock checkLock", () => {
  it("asks for her own lock state", async () => {
    answers.GET = { status: 200, body: { state: "expired" } }
    const { result } = renderHook(() => useEditLock(8, callbacks()))
    await waitFor(() => expect(calls).toContain("POST"))
    await expect(result.current.checkLock()).resolves.toBe("expired")
    expect(urls).toContain("GET /api/admin/member/8/lock?own=1")
  })

  it("does not ask once the lock is lost", async () => {
    const { result } = renderHook(() => useEditLock(9, callbacks()))
    await waitFor(() => expect(calls).toContain("POST"))
    act(() => result.current.markLost())
    const before = urls.filter((url) => url.endsWith("?own=1")).length
    await expect(result.current.checkLock()).resolves.toBeNull()
    expect(urls.filter((url) => url.endsWith("?own=1"))).toHaveLength(before)
  })
})
