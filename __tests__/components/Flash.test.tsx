import { act, render, renderHook, screen } from "@testing-library/react"
import { expect, it } from "@jest/globals"

import Flash from "@/components/shared/Flash"
import { useFlash } from "@/hooks/useFlash"

it("links the address of an unsent mail", () => {
  const { result } = renderHook(() => useFlash())
  act(() =>
    result.current.showUnsentMail("join request declined", {
      to: "applicant@example.test",
      subject: "subject",
      body: "text",
    })
  )
  const { container } = render(
    <Flash flash={result.current.flash} onClear={() => {}} />
  )

  expect(container.textContent).toBe(
    "join request declined, but the email could not be sent. please write to applicant@example.test yourself"
  )
  expect(screen.getByRole("link").getAttribute("href")).toBe(
    "mailto:applicant@example.test?subject=subject&body=text"
  )
})
