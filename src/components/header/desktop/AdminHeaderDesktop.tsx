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
import memberAreaStyles from "../../member/MemberArea.module.scss"
import dropdownStyles from "../../member/MemberAreaMenu.module.scss"

interface Props {
  isLoggedIn: boolean
  isAdmin: boolean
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

// NOTE: Stub items (you’ll define these later). Keep them minimal for now.
const menuItems: AdminMenuItem[] = [
  {
    id: "admin",
    label: "",
    path: "member/admin",
    color: "#6AB4BF",
  },
  {
    id: "dashboard",
    label: "dashboard",
    path: "member/admin",
    color: "#88C6CF",
  },
  {
    id: "members",
    label: "members",
    path: "member/admin/members",
    color: "#A0D4DC",
    dropdownItems: [
      {
        name: "all members",
        action: "/member/admin/members" as Route,
        hoverColor: "#A0D4DC",
      },
      {
        name: "add member",
        action: "/member/admin/members/add" as Route,
        hoverColor: "#88C6CF",
      },
    ],
  },
  {
    id: "content",
    label: "content",
    path: "member/admin/content",
    color: "#B8E2E8",
    dropdownItems: [
      {
        name: "reports",
        action: "/member/admin/content/reports" as Route,
        hoverColor: "#B8E2E8",
      },
      {
        name: "broken links",
        action: "/member/admin/content/broken-links" as Route,
        hoverColor: "#A0D4DC",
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
  isLoggedIn,
  isLoading,
}: Props) {
  const pathname = usePathname()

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
        <Link
          className={headerStyles.menuButton}
          href={("/" + homeItem?.path) as Route}
          passHref
        >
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
        .map((item, idx) => (
          <div
            key={`${item.id}-${idx}`}
            className={`${headerStyles.buttonWrapper} ${
              activeMenuItem === item.id ? headerStyles.menuButtonActive : ""
            }`}
            style={{ backgroundColor: item.color }}
            ref={openDropdownId === item.id ? openItemRef : undefined}
          >
            {item.dropdownItems ? (
              <>
                <button
                  type="button"
                  className={headerStyles.menuButton}
                  onClick={() =>
                    setOpenDropdownId((prev) =>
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
                    openDropdownId === item.id && memberAreaStyles.open
                  )}
                  style={{ left: 0, right: "auto" }}
                >
                  <menu>
                    {item.dropdownItems.map((dropdownItem, dropdownIdx) => (
                      <div
                        key={`${item.id}-dropdown-${dropdownIdx}`}
                        className={dropdownStyles.dropdownButtonWrapper}
                        style={
                          {
                            backgroundColor: "#D8F2F6",
                            "--hover-color": dropdownItem.hoverColor,
                          } as React.CSSProperties
                        }
                      >
                        <Link
                          className={dropdownStyles.dropdownButton}
                          href={dropdownItem.action}
                          onClick={() => setOpenDropdownId(null)}
                        >
                          <div className={dropdownStyles.dropdownTextWrapper}>
                            <span className={dropdownStyles.dropdownText}>
                              {dropdownItem.name}
                            </span>
                          </div>
                        </Link>
                      </div>
                    ))}
                  </menu>
                </div>
              </>
            ) : (
              <Link
                className={headerStyles.menuButton}
                href={("/" + item.path) as Route}
                passHref
              >
                <div className={headerStyles.menuButtonContent}>
                  <span className={headerStyles.menuContent}>{item.label}</span>
                </div>
              </Link>
            )}
          </div>
        ))}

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
