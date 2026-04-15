"use client"
import type AdminLevel from "@/interfaces/AdminLevel"
import type AdminMenuItem from "@/interfaces/AdminMenuItem"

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
import { canAccess } from "./access"

interface Props {
  isLoggedIn: boolean
  isLoading: boolean
  isAdmin: boolean
  adminLevel: AdminLevel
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
    minimumRequiredAdminLevel: "approval",
    dropdownItems: [
      {
        name: "info area",
        action: "/admin/info-area" as Route,
      },
      {
        name: "admins",
        action: "/admin/info-area/admins" as Route,
      },
    ],
  },
  {
    id: "join-requests",
    label: "join requests",
    path: "/admin/join-requests",
    color: "#05A1B8",
    minimumRequiredAdminLevel: "approval",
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
    ],
  },

  {
    id: "member-updates",
    label: "member updates",
    path: "/admin/member-updates",
    color: "#19B8D0",
    minimumRequiredAdminLevel: "admin",
    dropdownItems: [
      {
        name: "subscription requests",
        action: "/admin/member-updates/subscription-requests" as Route,
      },
      {
        name: "completed subscriptions",
        action: "/admin/member-updates/completed-subscriptions" as Route,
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
    minimumRequiredAdminLevel: "admin",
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
    color: "#44D6EE",
    minimumRequiredAdminLevel: "superadmin",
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
    id: "admin-members",
    label: "admin members",
    path: "/admin/admin-members",
    color: "#8EE7F6",
    minimumRequiredAdminLevel: "superadmin",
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
  adminLevel,
}: Props) {
  const pathname = usePathname()
  const activeMenuItem =
    pathname === "/admin" ? "admin" : pathname.split("/")[2] || "admin"
  const memberDropdownMinHeightPx = isLoggedIn
    ? (isAdmin ? 6 : 5) * 60
    : undefined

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
              priority
            />
          </div>
        </Link>
      </div>

      {/* Admin menu items */}
      {menuItems
        .filter((item) => item.id !== "admin" && item.id !== "login")
        .map((item, idx) => {
          const accessible = canAccess(item, adminLevel)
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
                      adminStyles.adminMenuButton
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
            dropdownMinHeightPx={memberDropdownMinHeightPx}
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
