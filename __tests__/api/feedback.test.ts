/**
 * @jest-environment node
 */
import {
  describe,
  expect,
  it,
  jest,
  beforeEach,
  afterEach,
} from "@jest/globals"
import { NextRequest } from "next/server"

const dbTests = process.env.DB_TESTS === "1" ? describe : describe.skip

function feedbackRequest(body: unknown) {
  return new NextRequest("http://test.local/api/feedback", {
    method: "POST",
    body: typeof body === "string" ? body : JSON.stringify(body),
  })
}

const validFeedback = {
  name: "Test Name",
  email: "feedback-sender@example.test",
  subject: "A test subject",
  message: "This is a long enough test message.",
}

dbTests("POST /api/feedback", () => {
  let POST: typeof import("@/app/api/feedback/route").POST
  let logSpy: jest.SpiedFunction<typeof console.log>
  let errorSpy: jest.SpiedFunction<typeof console.error>

  beforeEach(async () => {
    ;({ POST } = await import("@/app/api/feedback/route"))
    // sendMail() console.log()s the composed message outside production
    // instead of actually sending it — scope-spy it so a valid submission
    // doesn't spam the test output, and restore afterward.
    logSpy = jest.spyOn(console, "log").mockImplementation(() => {})
    errorSpy = jest.spyOn(console, "error").mockImplementation(() => {})
  })

  afterEach(() => {
    logSpy.mockRestore()
    errorSpy.mockRestore()
  })

  it("rejects a submission missing required fields", async () => {
    const response = await POST(feedbackRequest({}))
    expect(response.status).toBe(400)
    const body = await response.json()
    expect(body.errors.name).toBeDefined()
    expect(body.errors.email).toBeDefined()
    expect(body.errors.subject).toBeDefined()
    expect(body.errors.message).toBeDefined()
  })

  it("rejects an invalid email address", async () => {
    const response = await POST(
      feedbackRequest({ ...validFeedback, email: "not-an-email" })
    )
    expect(response.status).toBe(400)
    const body = await response.json()
    // fromZodError maps each field to a list of messages
    expect(body.errors.email).toEqual(["please enter a valid email address"])
  })

  it("rejects a message shorter than 10 characters", async () => {
    const response = await POST(
      feedbackRequest({ ...validFeedback, message: "too short" })
    )
    expect(response.status).toBe(400)
    const body = await response.json()
    expect(body.errors.message).toEqual([
      "please enter a message with at least 10 characters",
    ])
  })

  it("accepts a valid submission", async () => {
    const response = await POST(feedbackRequest(validFeedback))
    expect(response.status).toBe(200)
    await expect(response.json()).resolves.toEqual({ success: true })
    expect(logSpy).toHaveBeenCalled()
  })

  it("drops a submission with the honeypot filled in", async () => {
    const response = await POST(
      feedbackRequest({ ...validFeedback, website: "https://spam.example" })
    )
    expect(response.status).toBe(200)
    await expect(response.json()).resolves.toEqual({ success: true })
    expect(logSpy).not.toHaveBeenCalled()
  })

  it("returns a 500 for a request body that fails to parse as JSON", async () => {
    const response = await POST(feedbackRequest("not json"))
    expect(response.status).toBe(500)
    const body = await response.json()
    expect(body.error).toBe("failed to send feedback")
    expect(errorSpy).toHaveBeenCalled()
  })
})
