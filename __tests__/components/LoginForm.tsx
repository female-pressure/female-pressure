import {
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  jest,
} from "@jest/globals"
import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"

const mockGoTo = jest.fn<(url: string) => void>()
jest.mock("@/lib/navigate", () => ({ goTo: (url: string) => mockGoTo(url) }))

// imported after the mock: jest.mock is not hoisted above static imports here
let LoginForm: typeof import("@/components/member/LoginForm").default
beforeAll(async () => {
  LoginForm = (await import("@/components/member/LoginForm")).default
})

const answer = (status: number, body: object) => {
  global.fetch = jest.fn(async () => ({
    ok: status < 400,
    status,
    json: async () => body,
  })) as unknown as typeof fetch
}

const logIn = async (login: string, password: string) => {
  const user = userEvent.setup()
  await user.type(screen.getByLabelText("email / username"), login)
  await user.type(screen.getByLabelText("password"), password)
  await user.click(screen.getByRole("button", { name: "log in" }))
}

beforeEach(() => {
  mockGoTo.mockReset()
})

describe("LoginForm", () => {
  it("calls onLoggedIn and stays on the page", async () => {
    answer(200, {})
    const onLoggedIn = jest.fn()
    render(<LoginForm acceptsUsername onLoggedIn={onLoggedIn} />)
    await logIn("member1", "a long password")
    await waitFor(() => expect(onLoggedIn).toHaveBeenCalled())
    expect(mockGoTo).not.toHaveBeenCalled()
  })

  it("goes to redirectTo, or home, without onLoggedIn", async () => {
    answer(200, {})
    const { unmount } = render(
      <LoginForm acceptsUsername redirectTo="/events" />
    )
    await logIn("member1", "a long password")
    await waitFor(() => expect(mockGoTo).toHaveBeenCalledWith("/events"))
    unmount()

    render(<LoginForm acceptsUsername />)
    await logIn("member1", "a long password")
    await waitFor(() => expect(mockGoTo).toHaveBeenLastCalledWith("/"))
  })

  it("still goes to email verification", async () => {
    answer(200, { redirectTo: "/member/verify-email/abc" })
    const onLoggedIn = jest.fn()
    render(<LoginForm acceptsUsername onLoggedIn={onLoggedIn} />)
    await logIn("member1", "a long password")
    await waitFor(() =>
      expect(mockGoTo).toHaveBeenCalledWith("/member/verify-email/abc")
    )
    expect(onLoggedIn).not.toHaveBeenCalled()
  })

  it("still goes to account settings for a short password", async () => {
    answer(200, {})
    const onLoggedIn = jest.fn()
    render(<LoginForm acceptsUsername onLoggedIn={onLoggedIn} />)
    await logIn("member1@example.test", "short")
    await waitFor(() =>
      expect(mockGoTo).toHaveBeenCalledWith(
        "/member/account-settings?notice=password-too-short"
      )
    )
    expect(onLoggedIn).not.toHaveBeenCalled()
  })

  it("shows the error and goes nowhere on a failed login", async () => {
    answer(401, { error: "wrong" })
    const onLoggedIn = jest.fn()
    render(<LoginForm acceptsUsername onLoggedIn={onLoggedIn} />)
    await logIn("member1", "a long password")
    await screen.findByText(/username \/ password combo does not exist/)
    expect(onLoggedIn).not.toHaveBeenCalled()
    expect(mockGoTo).not.toHaveBeenCalled()
  })

  it("shows the server's message when the login isn't a wrong password", async () => {
    answer(429, { error: "too many attempts, please try again later" })
    render(<LoginForm acceptsUsername />)
    await logIn("member1", "a long password")
    await screen.findByText(/too many attempts/)
    expect(
      screen.queryByText(/username \/ password combo does not exist/)
    ).toBeNull()
  })

  it("shows a server fault as a flash, not as the form's error", async () => {
    answer(500, { error: "an unexpected error occurred [code abc123]" })
    render(<LoginForm acceptsUsername />)
    await logIn("member1", "a long password")
    await screen.findByText(/code abc123/)
    expect(document.getElementById("login-error")).toBeNull()
  })
})
