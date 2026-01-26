import { describe, expect, it } from "@jest/globals"
import AdminMenuItem from "../../src/interfaces/AdminMenuItem"
import { canAccess } from "../../src/components/header/desktop/access"

describe("canAccess", () => {
  it("does not allow an approval admin to an admin item", () => {
    const testItem: AdminMenuItem = {
      id: "admin",
      label: "",
      path: "/admin",
      color: "#89C7C6",
      minimumRequiredAdminLevel: "admin",
    }
    expect(canAccess(testItem, "approval")).toBe(false)
  })
  it("does allow an admin access to an admin item", () => {
    const testItem: AdminMenuItem = {
      id: "admin",
      label: "",
      path: "/admin",
      color: "#89C7C6",
      minimumRequiredAdminLevel: "admin",
    }
    expect(canAccess(testItem, "admin")).toBe(true)
  })
  it("does allow an admin access to an approval admin item", () => {
    const testItem: AdminMenuItem = {
      id: "admin",
      label: "",
      path: "/admin",
      color: "#89C7C6",
      minimumRequiredAdminLevel: "approval",
    }
    expect(canAccess(testItem, "admin")).toBe(true)
  })
})
