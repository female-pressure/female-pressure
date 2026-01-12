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

interface Props {
  isLoggedIn: boolean
  isAdmin: boolean
  isSuperadmin: boolean
  isLoading: boolean
}

interface AdminMenuItem {
  id: string
  label: string
  path: string
  color: string
  dropdownItems?: Array<{
    name: string
    action: Route
    hoverColor: string
  }>
}

const menuItems: AdminMenuItem[] = [
  {
    id: "admin",
    label: "",
    path: "member/admin",
    color: "#89C7C6",
  },
  {
    id: "info-area",
    label: "info area",
    path: "member/admin/info-area",
    color: "#0083A5",
  },
  {
    id: "join-request",
    label: "join request",
    path: "member/admin/join-request",
    color: "#05A1B8",
    dropdownItems: [
      {
        name: "pending join requests",
        action: "/member/admin/join-request/pending-join-requests" as Route,
        hoverColor: "#05A1B8",
      },
      {
        name: "pending accounts",
        action: "/member/admin/join-request/pending-accounts" as Route,
        hoverColor: "#0083A5",
      },
    ],
  },
  {
    id: "member-updates",
    label: "member updates",
    path: "member/admin/member-updates",
    color: "#19B8D0",
    dropdownItems: [
      {
        name: "mailing list requests",
        action: "/member/admin/member-updates/mailing-list-requests" as Route,
        hoverColor: "#19B8D0",
      },
      {
        name: "deleted profiles",
        action: "/member/admin/member-updates/deleted-profiles" as Route,
        hoverColor: "#05A1B8",
      },
    ],
  },
  {
    id: "admin-members",
    label: "admin members",
    path: "member/admin/admin-members",
    color: "#00CBEA",
  },
  {
    id: "edit-pages",
    label: "edit pages",
    path: "member/admin/edit-pages",
    color: "#44D6EE",
    dropdownItems: [
      {
        name: "events",
        action: "/member/admin/edit-pages/events" as Route,
        hoverColor: "#44D6EE",
      },
      {
        name: "links",
        action: "/member/admin/edit-pages/links" as Route,
        hoverColor: "#19B8D0",
      },
      {
        name: "press",
        action: "/member/admin/edit-pages/press" as Route,
        hoverColor: "#00CBEA",
      },
      {
        name: "podcast",
        action: "/member/admin/edit-pages/podcast" as Route,
        hoverColor: "#05A1B8",
      },
      {
        name: "projects",
        action: "/member/admin/edit-pages/projects" as Route,
        hoverColor: "#0083A5",
      },
    ],
  },
  {
    id: "edit-catalogs",
    label: "edit catalogs",
    path: "member/admin/edit-catalogs",
    color: "#8EE7F6",
    dropdownItems: [
      {
        name: "work fields",
        action: "/member/admin/edit-catalogs/work-fields" as Route,
        hoverColor: "#8EE7F6",
      },
      {
        name: "music genres",
        action: "/member/admin/edit-catalogs/music-genres" as Route,
        hoverColor: "#44D6EE",
      },
      {
        name: "pronouns",
        action: "/member/admin/edit-catalogs/pronouns" as Route,
        hoverColor: "#19B8D0",
      },
      {
        name: "social media",
        action: "/member/admin/edit-catalogs/social-media" as Route,
        hoverColor: "#00CBEA",
      },
      {
        name: "maximums",
        action: "/member/admin/edit-catalogs/maximums" as Route,
        hoverColor: "#05A1B8",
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
  isAdmin,
  isSuperadmin,
  isLoggedIn,
  isLoading,
}: Props) {
  const pathname = usePathname()
  const lockedBg = "#D9D9D9"
  const lockedText = "#666666"
  const lockedMenuIds = new Set([
    "admin-members",
    "edit-pages",
    "edit-catalogs",
  ])
  const blackTextMenuIds = new Set([
    "admin-members",
    "edit-pages",
    "edit-catalogs",
    "edit-categories",
  ])

  // Admin routes are /member/admin/*, so the "active tab" is the 4th segment.
  // /member/admin         -> admin
  // /member/admin/members -> members
  const activeMenuItem =
    pathname === "/member/admin" ? "admin" : pathname.split("/")[3] || "admin"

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
      {/* "Home" tab with logo (admin root) */}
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

      {menuItems
        .filter((item) => item.id !== "admin" && item.id !== "login")
        .map((item, idx) =>
          (() => {
            const isLocked = !isSuperadmin && lockedMenuIds.has(item.id)
            const buttonBg = isLocked ? lockedBg : item.color
            const buttonTextColor = isLocked
              ? lockedText
              : blackTextMenuIds.has(item.id)
                ? "#000"
                : "#fff"

            return (
              <div
                key={`${item.id}-${idx}`}
                className={`${headerStyles.buttonWrapper} ${
                  activeMenuItem === item.id
                    ? headerStyles.menuButtonActive
                    : ""
                }`}
                style={{ backgroundColor: buttonBg }}
                ref={openDropdownId === item.id ? openItemRef : undefined}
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
                      style={{ color: buttonTextColor }}
                      disabled={isLocked}
                      onClick={() =>
                        isLocked
                          ? undefined
                          : setOpenDropdownId((prev) =>
                              prev === item.id ? null : item.id
                            )
                      }
                    >
                      <div className={headerStyles.menuButtonContent}>
                        <span className={headerStyles.menuContent}>
                          {item.label}
                        </span>
                      </div>
                    </button>

                    <div
                      className={classnames(
                        memberAreaStyles.dropdownWrapper,
                        memberAreaStyles.loggedIn,
                        openDropdownId === item.id && memberAreaStyles.open,
                        adminStyles.adminDropdownWrapper
                      )}
                      style={
                        {
                          left: 0,
                          right: "auto",
                          // Match content height (no 80vh scrolling). 60px == header height.
                          maxHeight:
                            openDropdownId === item.id
                              ? `${item.dropdownItems.length * 60}px`
                              : undefined,
                          "--admin-dropdown-bg": isLocked
                            ? lockedBg
                            : item.color,
                        } as React.CSSProperties
                      }
                    >
                      <menu className={adminStyles.adminDropdownMenu}>
                        {item.dropdownItems.map((dropdownItem, dropdownIdx) => (
                          <div
                            key={`${item.id}-dropdown-${dropdownIdx}`}
                            className={classnames(
                              dropdownStyles.dropdownButtonWrapper,
                              adminStyles.adminDropdownButtonWrapper
                            )}
                            style={
                              {
                                "--hover-color": "#D8F2F6",
                                "--admin-dropdown-bg": isLocked
                                  ? lockedBg
                                  : item.color,
                              } as React.CSSProperties
                            }
                          >
                            {isLocked ? (
                              <span
                                className={classnames(
                                  dropdownStyles.dropdownButton,
                                  adminStyles.adminDropdownButton,
                                  blackTextMenuIds.has(item.id) &&
                                    adminStyles.adminDropdownButtonBlack
                                )}
                                style={{
                                  color: lockedText,
                                  cursor: "not-allowed",
                                }}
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
                              </span>
                            ) : (
                              <Link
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
                            )}
                          </div>
                        ))}
                      </menu>
                    </div>
                  </div>
                ) : isLocked ? (
                  <div
                    className={classnames(
                      headerStyles.menuButton,
                      adminStyles.adminMenuButton,
                      blackTextMenuIds.has(item.id) &&
                        adminStyles.adminMenuButtonBlack
                    )}
                    style={{ color: lockedText, cursor: "not-allowed" }}
                  >
                    <div className={headerStyles.menuButtonContent}>
                      <span className={headerStyles.menuContent}>
                        {item.label}
                      </span>
                    </div>
                  </div>
                ) : (
                  <Link
                    className={classnames(
                      headerStyles.menuButton,
                      adminStyles.adminMenuButton,
                      blackTextMenuIds.has(item.id) &&
                        adminStyles.adminMenuButtonBlack
                    )}
                    style={{ color: buttonTextColor }}
                    href={("/" + item.path) as Route}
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
          })()
        )}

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
