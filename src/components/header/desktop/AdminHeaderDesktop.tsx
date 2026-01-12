"use client"

import React, { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import type { Route } from "next"
import classnames from "classnames"

import JoinButton from "../JoinButton"
import MemberArea from "../../member/MemberArea"

import fpLogo from "../../../../public/fp-main-logo.svg"
import headerStyles from "./HeaderDesktop.module.scss"
import adminStyles from "./AdminHeaderDesktop.module.scss"
import memberAreaStyles from "../../member/MemberArea.module.scss"
import dropdownStyles from "../../member/MemberAreaMenu.module.scss"

export type AdminStatus = "approval" | "admin" | "superadmin"

interface Props {
  isLoggedIn: boolean
  isLoading: boolean
  isAdmin: boolean
  adminStatus: AdminStatus
}

interface AdminMenuItem {
  id: string
  label: string
  path: string
  color: string
  dropdownItems?: Array<{
    name: string
    action: Route
  }>
  minStatus?: AdminStatus // minimum status required to access
}

const canAccess = (item: AdminMenuItem, status: AdminStatus) => {
  if (!item.minStatus) return true
  const levels: AdminStatus[] = ["approval", "admin", "superadmin"]
  return levels.indexOf(status) >= levels.indexOf(item.minStatus)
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
    minStatus: "approval",
  },
  {
    id: "join-request",
    label: "join request",
    path: "/admin/join-request",
    color: "#05A1B8",
    minStatus: "approval",
    dropdownItems: [
      {
        name: "pending join requests",
        action: "/admin/join-request/pending-join-requests" as Route,
      },
      {
        name: "pending accounts",
        action: "/admin/join-request/pending-accounts" as Route,
      },
    ],
  },
  {
    id: "member-updates",
    label: "member updates",
    path: "/admin/member-updates",
    color: "#19B8D0",
    minStatus: "admin",
    dropdownItems: [
      {
        name: "mailing list requests",
        action: "/admin/member-updates/mailing-list-requests" as Route,
      },
      {
        name: "deleted profiles",
        action: "/admin/member-updates/deleted-profiles" as Route,
      },
    ],
  },
  {
    id: "admin-members",
    label: "admin members",
    path: "/admin/admin-members",
    color: "#00CBEA",
    minStatus: "superadmin",
  },
  {
    id: "edit-pages",
    label: "edit pages",
    path: "/admin/edit-pages",
    color: "#44D6EE",
    minStatus: "admin",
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
        name: "press",
        action: "/admin/edit-pages/press" as Route,
      },
      {
        name: "podcast",
        action: "/admin/edit-pages/podcast" as Route,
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
    color: "#8EE7F6",
    minStatus: "superadmin",
    dropdownItems: [
      {
        name: "work fields",
        action: "/admin/edit-catalogs/work-fields" as Route,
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
        name: "social media",
        action: "/admin/edit-catalogs/social-media" as Route,
      },
      {
        name: "maximums",
        action: "/admin/edit-catalogs/maximums" as Route,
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
  adminStatus,
}: Props) {
  const pathname = usePathname()
  const activeMenuItem =
    pathname === "/admin" ? "admin" : pathname.split("/")[2] || "admin"
  const blackTextMenuIds = new Set([
    "admin-members",
    "edit-pages",
    "edit-catalogs",
    "edit-categories",
  ])

  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null)
  const openItemRef = useRef<HTMLDivElement>(null)

  const [isMemberOpen, setIsMemberOpen] = useState(false)
  const loginTabRef = useRef<HTMLDivElement>(null)
  const [joinButtonPosition, setJoinButtonPosition] = useState<{
    left: number
    width: number
  } | null>(null)

  useEffect(() => {
    function updatePosition() {
      if (loginTabRef.current) {
        const rect = loginTabRef.current.getBoundingClientRect()
        const centerX = rect.left + rect.width / 2
        setJoinButtonPosition({ left: centerX - 40, width: rect.width }) // 40 = radius of JoinButton
      }
    }

    updatePosition()
    window.addEventListener("resize", updatePosition)
    return () => window.removeEventListener("resize", updatePosition)
  }, [])

  useEffect(() => {
    // Close any open admin dropdown when navigating.
    setOpenDropdownId(null)
  }, [pathname])

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (openDropdownId && openItemRef.current) {
        if (!openItemRef.current.contains(e.target as Node)) {
          setOpenDropdownId(null)
        }
      }
    }

    document.addEventListener("mousedown", handleOutsideClick)
    return () => document.removeEventListener("mousedown", handleOutsideClick)
  }, [openDropdownId])

  return (
    <div className={headerStyles.header}>
      <div
        key={`admin-home`}
        className={`${headerStyles.buttonWrapper} ${
          activeMenuItem === "admin" ? headerStyles.menuButtonActive : ""
        }`}
        style={{ backgroundColor: homeItem?.color }}
      >
        <Link className={headerStyles.menuButton} href={"/"} passHref>
          <div className={headerStyles.menuButtonContent}>
            <Image
              src={fpLogo}
              className={headerStyles.logo}
              alt={"female pressure logo"}
            />
          </div>
        </Link>
      </div>

      {/* Admin menu items */}
      {menuItems
        .filter((item) => item.id !== "admin" && item.id !== "login")
        .map((item, idx) => {
          const accessible = canAccess(item, adminStatus)

          return (
            <div
              key={`${item.id}-${idx}`}
              className={classnames(
                headerStyles.buttonWrapper,
                activeMenuItem === item.id && headerStyles.menuButtonActive,
                !accessible && adminStyles.adminLocked // <-- grey out if locked
              )}
              ref={openDropdownId === item.id ? openItemRef : undefined}
              style={{ backgroundColor: item.color }}
            >
              {item.dropdownItems ? (
                <div style={{ width: "100%", height: "100%" }}>
                  <button
                    type="button"
                    className={classnames(
                      headerStyles.menuButton,
                      adminStyles.adminMenuButton,
                      blackTextMenuIds.has(item.id) &&
                        adminStyles.adminMenuButtonBlack
                    )}
                    onClick={() =>
                      accessible &&
                      setOpenDropdownId((prev) =>
                        prev === item.id ? null : item.id
                      )
                    }
                    disabled={!accessible} // optional: disables hover/focus if locked
                  >
                    <div className={headerStyles.menuButtonContent}>
                      <span className={headerStyles.menuContent}>
                        {item.label}
                      </span>
                    </div>
                  </button>

                  {accessible && (
                    <div
                      className={classnames(
                        memberAreaStyles.dropdownWrapper,
                        memberAreaStyles.loggedIn,
                        openDropdownId === item.id && memberAreaStyles.open,
                        adminStyles.adminDropdownWrapper
                      )}
                      style={{
                        left: 0,
                        right: "auto",
                        maxHeight:
                          openDropdownId === item.id
                            ? `${item.dropdownItems.length * 60}px`
                            : undefined,
                        backgroundColor: item.color,
                      }}
                    >
                      <menu className={adminStyles.adminDropdownMenu}>
                        {item.dropdownItems.map((dropdownItem, dropdownIdx) => (
                          <Link
                            key={`${item.id}-dropdown-${dropdownIdx}`}
                            className={classnames(
                              dropdownStyles.dropdownButton,
                              adminStyles.adminDropdownButton,
                              blackTextMenuIds.has(item.id) &&
                                adminStyles.adminDropdownButtonBlack
                            )}
                            href={dropdownItem.action}
                            onClick={() => setOpenDropdownId(null)}
                          >
                            <div
                              className={classnames(
                                dropdownStyles.dropdownTextWrapper,
                                adminStyles.adminDropdownTextWrapper
                              )}
                            >
                              <span
                                className={classnames(
                                  dropdownStyles.dropdownText,
                                  adminStyles.adminDropdownText
                                )}
                              >
                                {dropdownItem.name}
                              </span>
                            </div>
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
                    adminStyles.adminMenuButton,
                    blackTextMenuIds.has(item.id) &&
                      adminStyles.adminMenuButtonBlack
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

      {/* Member area tab (same behavior as normal header) */}
      <div
        key={`login`}
        ref={loginTabRef}
        className={`${headerStyles.buttonWrapper} ${
          activeMenuItem === "member" ? headerStyles.memberAreaButtonActive : ""
        }`}
        style={{
          backgroundColor: loginItem?.color,
          cursor: "pointer",
          position: "relative",
        }}
      >
        {isLoading ? (
          <div className={`${headerStyles.loginPlaceholder}`} />
        ) : (
          <MemberArea
            isLoggedIn={isLoggedIn}
            isAdmin={isAdmin}
            isOpen={isMemberOpen}
            setOpen={setIsMemberOpen}
          />
        )}
      </div>

      {/* Join button below login tab, only if logged out and not loading */}
      {!isLoggedIn && !isLoading && joinButtonPosition && (
        <div
          className={headerStyles.joinButtonWrapper}
          style={{
            left: joinButtonPosition.left,
          }}
        >
          <JoinButton isLoggedIn={false} />
        </div>
      )}
    </div>
  )
}
