"use client"

import type { Member } from "@/interfaces/models/members"
import type { Genres, WorkFields } from "@/interfaces/models/search"
import type { MaxCatalogLimits } from "@/interfaces/models/maxCatalog"

import { InfoBubbleVisibilityProvider } from "@/components/shared/InfoBubble"

import classnames from "classnames"
import Image from "next/image"
import { useEffect, useState } from "react"

import AdminProfileEditForm from "./AdminProfileEditForm"
import AdminAccountEditForm from "./AdminAccountEditForm"
import { acquireMemberLock, releaseMemberLock } from "./memberLockActions"
import arrowLeft from "../../../../public/symbols/arrow-left.svg"

import profileStyles from "@/app/member/profile-settings/ProfileSettingsForm.module.scss"
import styles from "./AdminMembers.module.scss"

interface Props {
  member: Member
  availableGenres: Genres
  availablePronouns: string[]
  availableWorkFields: WorkFields
  maxCatalogLimits: MaxCatalogLimits
  onBack: () => void
}

type SettingsPanel = "profile" | "account"
type LockState = "loading" | "acquired" | "locked" | "error"

const AdminMemberEditPanel = ({
  member,
  availableGenres,
  availablePronouns,
  availableWorkFields,
  maxCatalogLimits,
  onBack,
}: Props) => {
  // the action/model layer keys members by string id (it matches the
  // session-derived adminMemberId). member.member_id is the int PK, so convert
  // once here and feed the string form to the lock actions and the edit forms.
  const memberId = String(member.member_id)
  const [formData] = useState<Member>(member)
  const [activePanel, setActivePanel] = useState<SettingsPanel>("profile")
  const [lockState, setLockState] = useState<LockState>("loading")

  useEffect(() => {
    let active = true

    acquireMemberLock(memberId).then((result) => {
      if (!active) {
        return
      }
      setLockState(
        result.status === "acquired"
          ? "acquired"
          : result.status === "locked"
            ? "locked"
            : "error"
      )
    })

    return () => {
      active = false
      void releaseMemberLock(memberId)
    }
  }, [memberId])

  const memberName = (
    formData.display_name ||
    formData.greeting_name ||
    "member"
  ).toLowerCase()

  return (
    <div className={styles.editPanel}>
      <div className={profileStyles.memberSettings}>
        <h1>
          edit {memberName}
          {lockState === "acquired" && `'s ${activePanel}`}
        </h1>
        <div className={styles.settingsToggle}>
          <button
            type="button"
            className={styles.settingsBackButton}
            onClick={onBack}
            aria-label="back to admin members table"
          >
            <Image
              src={arrowLeft}
              alt=""
              width={24}
              height={20}
              className={styles.settingsBackIcon}
            />
          </button>
          {lockState === "acquired" && (
            <>
              <button
                type="button"
                className={classnames(
                  styles.settingsToggleButton,
                  activePanel === "profile" && styles.settingsToggleButtonActive
                )}
                onClick={() => setActivePanel("profile")}
              >
                profile settings
              </button>
              <button
                type="button"
                className={classnames(
                  styles.settingsToggleButton,
                  activePanel === "account" && styles.settingsToggleButtonActive
                )}
                onClick={() => setActivePanel("account")}
              >
                account settings
              </button>
            </>
          )}
        </div>

        {lockState === "loading" && <p>opening member record…</p>}

        {lockState === "locked" && (
          <p>
            this member is currently being edited by another admin. please try
            again later.
          </p>
        )}

        {lockState === "error" && (
          <p>could not open this member record for editing.</p>
        )}
      </div>

      {lockState === "acquired" && activePanel === "profile" && (
        <InfoBubbleVisibilityProvider value={false}>
          <AdminProfileEditForm
            memberId={memberId}
            profile={formData}
            availableGenres={availableGenres}
            availablePronouns={availablePronouns}
            availableWorkFields={availableWorkFields}
            maxCatalogLimits={maxCatalogLimits}
          />
        </InfoBubbleVisibilityProvider>
      )}

      {lockState === "acquired" && activePanel === "account" && (
        <AdminAccountEditForm
          memberId={memberId}
          member={formData}
          onDeleted={onBack}
        />
      )}
    </div>
  )
}

export default AdminMemberEditPanel
