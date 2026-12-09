"use client"
import type { Role } from "@/interfaces/Role"
import type AdminMenuItem from "@/interfaces/AdminMenuItem"

import React, { useEffect, useRef, useState } from "react"
import { useSession } from "@/lib/auth-client"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useClickOutside } from "@/hooks/useClickOutside"
import { moveFocus, visibleItems } from "@/lib/arrowKeys"
import type { Route } from "next"
import classnames from "classnames"

import { MemberTab } from "./MemberTab"

import fpLogo from "../../../../public/fp-main-logo.svg"
import headerStyles from "./HeaderDesktop.module.scss"
import adminStyles from "./AdminHeaderDesktop.module.scss"
import memberAreaStyles from "../../member/MemberArea.module.scss"
import { canAccess } from "./access"
import { ADMIN_SECTION_MIN_LEVEL } from "@/lib/adminAccess"

interface Props {
  isLoggedIn: boolean
  isLoading: boolean
  isAdmin: boolean
  role: Role | null
}

const menuItems: AdminMenuItem[] = [
  {
    id: "admin",
    label: "",
    path: "/admin",
    color: "#89C7C6",
  },
  {
    id: "info-area",
    label: "info area",
    path: "/admin/info-area",
    color: "#0083A5",
    minimumRequiredAdminLevel: ADMIN_SECTION_MIN_LEVEL["info-area"],
    // no dropdown: the info area page's tiles reach its lists, with counts and
    // filters, which a menu entry could not carry
  },
  {
    id: "join-requests",
    label: "join requests",
    path: "/admin/join-requests",
    color: "#05A1B8",
    minimumRequiredAdminLevel: ADMIN_SECTION_MIN_LEVEL["join-requests"],
    dropdownItems: [
      {
        name: "pending join requests",
        action: "/admin/join-requests/pending-join-requests" as Route,
      },
      {
        name: "pending accounts",
        action: "/admin/join-requests/pending-accounts" as Route,
      },
      {
        name: "incomplete applications",
        action: "/admin/join-requests/incomplete-applications" as Route,
      },
      {
        name: "declined applications",
        action: "/admin/join-requests/declined-applications" as Route,
      },
    ],
  },
  {
    id: "member-updates",
    label: "member updates",
    path: "/admin/member-updates",
    color: "#19B8D0",
    minimumRequiredAdminLevel: ADMIN_SECTION_MIN_LEVEL["member-updates"],
    dropdownItems: [
      {
        name: "subscription requests",
        action: "/admin/member-updates/subscription-requests" as Route,
      },
      {
        name: "deleted profiles",
        action: "/admin/member-updates/deleted-profiles" as Route,
      },
    ],
  },
  {
    id: "edit-pages",
    label: "edit pages",
    path: "/admin/edit-pages",
    color: "#00CBEA",
    minimumRequiredAdminLevel: ADMIN_SECTION_MIN_LEVEL["edit-pages"],
    dropdownItems: [
      {
        name: "events",
        action: "/admin/edit-pages/events" as Route,
      },
      {
        name: "links",
        action: "/admin/edit-pages/links" as Route,
      },
      {
        name: "podcast",
        action: "/admin/edit-pages/podcast" as Route,
      },
      {
        name: "press review",
        action: "/admin/edit-pages/press-review" as Route,
      },
      {
        name: "projects",
        action: "/admin/edit-pages/projects" as Route,
      },
    ],
  },
  {
    id: "edit-catalogs",
    label: "edit catalogs",
    path: "/admin/edit-catalogs",
    color: "#44D6EE",
    minimumRequiredAdminLevel: ADMIN_SECTION_MIN_LEVEL["edit-catalogs"],
    dropdownItems: [
      {
        name: "link categories",
        action: "/admin/edit-catalogs/link-categories" as Route,
      },
      {
        name: "maximums",
        action: "/admin/edit-catalogs/maximums" as Route,
      },
      {
        name: "music genres",
        action: "/admin/edit-catalogs/music-genres" as Route,
      },
      {
        name: "pronouns",
        action: "/admin/edit-catalogs/pronouns" as Route,
      },
      {
        name: "work fields",
        action: "/admin/edit-catalogs/work-fields" as Route,
      },
    ],
  },
  {
    id: "admin-members",
    label: "admin members",
    path: "/admin/admin-members",
    color: "#8EE7F6",
    minimumRequiredAdminLevel: ADMIN_SECTION_MIN_LEVEL["admin-members"],
    dropdownItems: [
      { name: "member list", action: "/admin/admin-members" as Route },
      {
        name: "invite admin_only",
        action: "/admin/admin-members/invite-admin-only" as Route,
      },
    ],
  },
  {
    id: "login",
    label: "member",
    path: "member",
    color: "#D8F2F6",
  },
]

const homeItem = menuItems.find((item) => item.id === "admin")
const loginItem = menuItems.find((item) => item.id === "login")

export default function AdminHeaderDesktop({
  isLoggedIn,
  isLoading,
  isAdmin,
  role,
}: Props) {
  const pathname = usePathname()
  // the server rendered it logged in; an ended session shows the login tab
  const { status } = useSession()
  const activeMenuItem =
    pathname === "/admin" ? "admin" : pathname.split("/")[2] || "admin"

  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null)
  const openItemRef = useRef<HTMLDivElement>(null)
  // set by arrow down on a closed tab: focus its first item once open
  const focusFirstItem = useRef(false)

  useEffect(() => {
    if (openDropdownId && focusFirstItem.current) {
      focusFirstItem.current = false
      visibleItems(openItemRef.current, "a")[0]?.focus()
    }
  }, [openDropdownId])

  useEffect(() => {
    setOpenDropdownId(null)
  }, [pathname])

  useClickOutside(
    [openItemRef],
    [() => setOpenDropdownId(null)],
    [openDropdownId !== null]
  )

  return (
    <div className={headerStyles.header}>
      <div
        key={`admin-home`}
        className={classnames(
          headerStyles.buttonWrapper,
          activeMenuItem === "admin" && headerStyles.menuButtonActive
        )}
        style={{ backgroundColor: homeItem?.color }}
      >
        <Link className={headerStyles.menuButton} href={"/"} passHref>
          <div className={headerStyles.menuButtonContent}>
            <Image
              src={fpLogo}
              className={headerStyles.logo}
              alt={"female pressure logo"}
              priority
            />
          </div>
        </Link>
      </div>

      {menuItems
        .filter((item) => item.id !== "admin" && item.id !== "login")
        .map((item, idx) => {
          const accessible = canAccess(item, role)
          const isDropdownOpen = openDropdownId === item.id
          const dropdownHeight = item.dropdownItems
            ? `${item.dropdownItems.length * 60}px`
            : undefined

          return (
            <div
              key={`${item.id}-${idx}`}
              className={classnames(
                headerStyles.buttonWrapper,
                activeMenuItem === item.id && headerStyles.menuButtonActive,
                !accessible && adminStyles.adminLocked
              )}
              ref={openDropdownId === item.id ? openItemRef : undefined}
              // keyboard focus moved on; clicks outside are handled above
              onBlur={(ev) => {
                const next = ev.relatedTarget
                if (
                  isDropdownOpen &&
                  next &&
                  !ev.currentTarget.contains(next)
                ) {
                  setOpenDropdownId(null)
                }
              }}
              onKeyDown={(ev) => {
                const tab = ev.currentTarget.querySelector("button")
                if (ev.key === "Escape" && isDropdownOpen) {
                  setOpenDropdownId(null)
                  tab?.focus()
                  return
                }
                if (
                  (ev.key !== "ArrowDown" && ev.key !== "ArrowUp") ||
                  !item.dropdownItems ||
                  !accessible
                ) {
                  return
                }
                ev.preventDefault()
                const links = visibleItems(ev.currentTarget, "a")
                if (ev.target === tab) {
                  if (ev.key !== "ArrowDown") {
                    return
                  }
                  if (isDropdownOpen) {
                    links[0]?.focus()
                  } else {
                    focusFirstItem.current = true
                    setOpenDropdownId(item.id)
                  }
                  return
                }
                const step = ev.key === "ArrowDown" ? 1 : -1
                if (
                  !moveFocus(links, ev.target as Element, step) &&
                  step === -1
                ) {
                  tab?.focus()
                }
              }}
              style={{ backgroundColor: item.color }}
            >
              {item.dropdownItems ? (
                <div style={{ width: "100%", height: "100%" }}>
                  <button
                    type="button"
                    aria-expanded={isDropdownOpen}
                    className={classnames(
                      headerStyles.menuButton,
                      adminStyles.adminMenuButton
                    )}
                    onClick={() =>
                      accessible &&
                      setOpenDropdownId((prev) =>
                        prev === item.id ? null : item.id
                      )
                    }
                    disabled={!accessible}
                  >
                    <div className={headerStyles.menuButtonContent}>
                      <span className={headerStyles.menuContent}>
                        {item.label}
                      </span>
                    </div>
                  </button>

                  {accessible && (
                    <div
                      inert={!isDropdownOpen}
                      className={classnames(
                        memberAreaStyles.dropdownWrapper,
                        memberAreaStyles.loggedIn,
                        openDropdownId === item.id && memberAreaStyles.open,
                        adminStyles.adminDropdownWrapper
                      )}
                      style={{
                        left: 0,
                        right: "auto",
                        maxHeight: isDropdownOpen ? dropdownHeight : 0,
                        minHeight: isDropdownOpen ? dropdownHeight : 0,
                        backgroundColor: item.color,
                      }}
                    >
                      <menu className={adminStyles.adminDropdownMenu}>
                        {item.dropdownItems.map((dropdownItem, dropdownIdx) => (
                          <Link
                            key={`${item.id}-dropdown-${dropdownIdx}`}
                            className={adminStyles.adminDropdownButton}
                            href={dropdownItem.action}
                            onClick={() => setOpenDropdownId(null)}
                          >
                            {dropdownItem.name}
                          </Link>
                        ))}
                      </menu>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  className={classnames(
                    headerStyles.menuButton,
                    adminStyles.adminMenuButton
                  )}
                  href={item.path as Route}
                  passHref
                >
                  <div className={headerStyles.menuButtonContent}>
                    <span className={headerStyles.menuContent}>
                      {item.label}
                    </span>
                  </div>
                </Link>
              )}
            </div>
          )
        })}

      <MemberTab
        isLoggedIn={isLoggedIn && status !== "unauthenticated"}
        isAdmin={isAdmin}
        isLoading={isLoading}
        isActive={activeMenuItem === "member"}
        backgroundColor={loginItem?.color}
      />
    </div>
  )
}
