"use client"

import React, { useState } from "react"

import JoinButton from "../JoinButton"
import MemberArea from "../../member/MemberArea"

import headerStyles from "./HeaderDesktop.module.scss"
import { useJoinButtonPosition } from "@/hooks/useJoinButtonPosition"

interface Props {
  isLoggedIn: boolean
  isAdmin: boolean
  isLoading: boolean
  isActive: boolean
  backgroundColor?: string
}

export function MemberTab({
  isLoggedIn,
  isAdmin,
  isLoading,
  isActive,
  backgroundColor,
}: Props) {
  const { ref, joinButtonPosition } = useJoinButtonPosition()
  const [isMemberOpen, setIsMemberOpen] = useState(false)
  const memberDropdownMinHeightPx = isLoggedIn
    ? (isAdmin ? 6 : 5) * 60
    : undefined

  return (
    <>
      <div
        ref={ref}
        className={`${headerStyles.buttonWrapper} ${
          isActive ? headerStyles.memberAreaButtonActive : ""
        }`}
        style={{
          backgroundColor,
          cursor: "pointer",
          position: "relative",
        }}
      >
        {isLoading ? (
          <div className={headerStyles.loginPlaceholder} />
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

      {!isLoggedIn && !isLoading && joinButtonPosition && (
        <div
          className={headerStyles.joinButtonWrapper}
          style={{ left: joinButtonPosition.left }}
        >
          <JoinButton isLoggedIn={false} />
        </div>
      )}
    </>
  )
}
