"use client"

import type { Member } from "@/interfaces/models/members"
import type { Genres, WorkFields } from "@/interfaces/models/search"
import type { MaxCatalogLimits } from "@/interfaces/models/maxCatalog"

import classnames from "classnames"
import React, { useEffect, useRef, useState } from "react"
import AccountSettingsForm from "@/app/member/account-settings/AccountSettingsForm"
import ProfileSettingsForm from "@/app/member/profile-settings/ProfileSettingsForm"

import profileStyles from "@/app/member/profile-settings/ProfileSettingsForm.module.scss"
import styles from "./AdminMembersTable.module.scss"

interface Props {
  member: Member
  availableGenres: Genres
  availablePronouns: string[]
  availableWorkFields: WorkFields
  maxCatalogLimits: MaxCatalogLimits
}

type SettingsPanel = "profile" | "account"
const ADMIN_DISABLED_ACTION_SELECTOR = [
  'input[type="submit"]',
  'button[class*="submitButton"]',
  'button[class*="privacyButton"]',
].join(", ")

const AdminMemberEditPanel = ({
  member,
  availableGenres,
  availablePronouns,
  availableWorkFields,
  maxCatalogLimits,
}: Props) => {
  const [formData] = useState<Member>(member)
  const [activePanel, setActivePanel] = useState<SettingsPanel>("profile")
  const formShellRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const formShell = formShellRef.current
    if (!formShell) {
      return
    }

    const disableActionControls = () => {
      formShell
        .querySelectorAll<
          HTMLButtonElement | HTMLInputElement
        >(ADMIN_DISABLED_ACTION_SELECTOR)
        .forEach((control) => {
          if (!control.disabled) {
            control.disabled = true
          }
        })
    }

    disableActionControls()

    const observer = new MutationObserver(disableActionControls)
    observer.observe(formShell, {
      attributes: true,
      childList: true,
      subtree: true,
    })

    return () => observer.disconnect()
  }, [activePanel])

  const blockAdminFormSubmit = (event: React.FormEvent<HTMLDivElement>) => {
    event.preventDefault()
    event.stopPropagation()
  }

  const blockAdminActionClick = (event: React.MouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement
    const actionControl = target.closest(ADMIN_DISABLED_ACTION_SELECTOR)
    if (!actionControl || !formShellRef.current?.contains(actionControl)) {
      return
    }

    event.preventDefault()
    event.stopPropagation()
  }

  return (
    <div className={classnames(styles.editPanel, profileStyles.memberSettings)}>
      <h1>
        editing{" "}
        {(
          formData.display_name ||
          formData.greeting_name ||
          "member"
        ).toLowerCase()}
        's {activePanel}
      </h1>
      <div className={styles.settingsToggle}>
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
      </div>

      <div
        ref={formShellRef}
        onSubmitCapture={blockAdminFormSubmit}
        onClickCapture={blockAdminActionClick}
      >
        {activePanel === "account" ? (
          <AccountSettingsForm profile={formData} />
        ) : (
          <ProfileSettingsForm
            profile={formData}
            availableGenres={availableGenres}
            availablePronouns={availablePronouns}
            availableWorkFields={availableWorkFields}
            maxCatalogLimits={maxCatalogLimits}
          />
        )}
      </div>
    </div>
  )
}

export default AdminMemberEditPanel
