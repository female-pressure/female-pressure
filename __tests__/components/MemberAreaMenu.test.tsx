import { describe, expect, it, jest } from "@jest/globals"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import type React from "react"
import type { default as MemberAreaMenuType } from "@/components/member/MemberAreaMenu"
import type { usePathname as usePathnameType } from "next/navigation"
import type { signOut as signOutType } from "@/lib/auth-client"

// True externals: routing context and the better-auth client. usePathname is
// consumed to decide the logout redirect; signOut talks to fetch + the auth
// client under the hood. next/link is also stubbed: outside a real Next
// router context it renders a plain anchor whose default click action jsdom
// can't fulfil ("Not implemented: navigation"), so the stub prevents that
// default action the same way the real router does in the browser.
//
// Note: with `jest` imported from "@jest/globals" (this repo's convention),
// SWC does not auto-hoist `jest.mock` calls above the ES `import`s that need
// mocking, so the module under test and the mocked modules are pulled in via
// `require()` below (after the mocks are registered) instead of `import`.
jest.mock("next/navigation", () => ({
  usePathname: jest.fn(() => "/member/profile-settings"),
}))
jest.mock("@/lib/auth-client", () => ({
  signOut: jest.fn(),
}))
jest.mock("next/link", () => ({
  __esModule: true,
  default: ({
    href,
    children,
    onClick,
    className,
  }: {
    href: string
    children: React.ReactNode
    onClick?: React.MouseEventHandler<HTMLAnchorElement>
    className?: string
  }) => (
    <a
      href={href}
      className={className}
      onClick={(event) => {
        event.preventDefault()
        onClick?.(event)
      }}
    >
      {children}
    </a>
  ),
}))

// eslint-disable-next-line @typescript-eslint/no-require-imports
const { usePathname } = require("next/navigation") as {
  usePathname: jest.MockedFunction<typeof usePathnameType>
}
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { signOut } = require("@/lib/auth-client") as {
  signOut: jest.MockedFunction<typeof signOutType>
}
const MemberAreaMenu: typeof MemberAreaMenuType =
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  require("@/components/member/MemberAreaMenu").default

describe("MemberAreaMenu", () => {
  it("hides the admin area link for a non-admin member", () => {
    render(<MemberAreaMenu isAdmin={false} setOpen={jest.fn()} />)

    expect(
      screen.queryByRole("link", { name: "admin area" })
    ).not.toBeInTheDocument()
    expect(screen.getByRole("link", { name: "profile settings" })).toBeVisible()
  })

  it("shows the admin area link for an admin member", () => {
    render(<MemberAreaMenu isAdmin={true} setOpen={jest.fn()} />)

    expect(screen.getByRole("link", { name: "admin area" })).toHaveAttribute(
      "href",
      "/admin/info-area"
    )
  })

  it("always shows the common member menu links regardless of role", () => {
    render(<MemberAreaMenu isAdmin={false} setOpen={jest.fn()} />)

    expect(screen.getByRole("link", { name: "profile settings" })).toBeVisible()
    expect(screen.getByRole("link", { name: "account settings" })).toBeVisible()
    expect(screen.getByRole("link", { name: "saved profiles" })).toBeVisible()
    expect(
      screen.getByRole("link", { name: "view your profile" })
    ).toBeVisible()
    expect(screen.getByRole("button", { name: "log out" })).toBeVisible()
  })

  it("closes the menu when a link is clicked", async () => {
    const user = userEvent.setup()
    const setOpen = jest.fn()
    render(<MemberAreaMenu isAdmin={false} setOpen={setOpen} />)

    await user.click(screen.getByRole("link", { name: "saved profiles" }))
    expect(setOpen).toHaveBeenCalledWith(false)
  })

  it("logs out with a redirect when on a protected page", async () => {
    usePathname.mockReturnValue("/member/account-settings")
    const user = userEvent.setup()
    render(<MemberAreaMenu isAdmin={false} setOpen={jest.fn()} />)

    await user.click(screen.getByRole("button", { name: "log out" }))
    expect(signOut).toHaveBeenCalledWith({ redirectTo: "/member/login" })
  })

  it("logs out back to the current page when it is not protected", async () => {
    usePathname.mockReturnValue("/faq")
    const user = userEvent.setup()
    render(<MemberAreaMenu isAdmin={false} setOpen={jest.fn()} />)

    await user.click(screen.getByRole("button", { name: "log out" }))
    expect(signOut).toHaveBeenCalledWith({ redirectTo: "/faq" })
  })
})
