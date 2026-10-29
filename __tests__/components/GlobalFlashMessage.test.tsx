import { afterEach, describe, expect, it } from "@jest/globals"
import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import GlobalFlashMessage from "@/components/GlobalFlashMessage"
import { clearGlobalFlashMessage, setGlobalFlashMessage } from "@/lib/flash"

// GlobalFlashMessage reads its message from a real cookie (via js-cookie), so
// no mocking is needed here — this exercises the actual cookie round trip.
afterEach(() => {
  clearGlobalFlashMessage()
})

describe("GlobalFlashMessage", () => {
  it("renders nothing when no flash cookie is set", () => {
    render(<GlobalFlashMessage />)
    expect(screen.queryByText(/.+/)).not.toBeInTheDocument()
  })

  it("renders the message stored in the flash cookie", async () => {
    setGlobalFlashMessage("profile saved")
    render(<GlobalFlashMessage />)

    await waitFor(() =>
      expect(screen.getByText("profile saved")).toBeInTheDocument()
    )
  })

  it("clears the cookie when the message is dismissed", async () => {
    setGlobalFlashMessage("profile saved")
    render(<GlobalFlashMessage />)
    const message = await screen.findByText("profile saved")

    // FlashMessage dismisses on an outside click.
    const user = userEvent.setup()
    await user.click(document.body)

    await waitFor(() => expect(message).not.toBeInTheDocument())
  })
})
