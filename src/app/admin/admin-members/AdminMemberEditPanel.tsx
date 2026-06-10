"use client"

import type { Member } from "@/interfaces/models/members"
import type { Genres, WorkFields } from "@/interfaces/models/search"
import type { MaxCatalogLimits } from "@/interfaces/models/maxCatalog"
import { InfoBubbleVisibilityProvider } from "@/components/shared/InfoBubble"

import classnames from "classnames"
import Image from "next/image"
import React, { useEffect, useRef, useState } from "react"
import DeleteAccountForm from "@/app/member/account-settings/DeleteAccountForm"
import DisplayNameForm from "@/app/member/account-settings/DisplayNameForm"
import EmailForm from "@/app/member/account-settings/EmailForm"
import AdminEditProfileForm from "./AdminEditProfileForm"
import { acquireMemberLock, releaseMemberLock } from "./memberLockActions"
import arrowLeft from "../../../../public/symbols/arrow-left.svg"

import formStyles from "@/components/form/Form.module.scss"
import profileStyles from "@/app/member/profile-settings/ProfileSettingsForm.module.scss"
import styles from "./AdminMembersTable.module.scss"
import AdminMemberCommentField from "./AdminMemberCommentField"
import AdminSlugEditForm from "./AdminSlugEditForm"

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

// the account tab still reuses the member's own self-service forms (display
// name, delete account, email), which act on the logged-in session — i.e. the
// admin, not the member being edited. until those are replaced with
// member-id-targeted admin writes, their action controls are force-disabled.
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
  onBack,
}: Props) => {
  const { email = "", greeting_name = "" } = member
  // the action/model layer keys members by string id (it matches the
  // session-derived adminMemberId). member.member_id is the int PK, so convert
  // once here and feed the string form to the lock actions and the edit form.
  const memberId = String(member.member_id)
  const [formData] = useState<Member>(member)
  const [yearDeceased, setYearDeceased] = useState(
    member.year_deceased?.toString() ?? ""
  )
  const [activePanel, setActivePanel] = useState<SettingsPanel>("profile")
  const [lockState, setLockState] = useState<LockState>("loading")
  const accountShellRef = useRef<HTMLDivElement>(null)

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

  useEffect(() => {
    const accountShell = accountShellRef.current
    if (!accountShell) {
      return
    }

    const disableActionControls = () => {
      accountShell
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
    observer.observe(accountShell, {
      attributes: true,
      childList: true,
      subtree: true,
    })

    return () => observer.disconnect()
  }, [activePanel, lockState])

  const blockAdminFormSubmit = (event: React.FormEvent<HTMLDivElement>) => {
    event.preventDefault()
    event.stopPropagation()
  }

  const blockAdminActionClick = (event: React.MouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement
    const actionControl = target.closest(ADMIN_DISABLED_ACTION_SELECTOR)
    if (!actionControl || !accountShellRef.current?.contains(actionControl)) {
      return
    }

    event.preventDefault()
    event.stopPropagation()
  }

  const deceasedYearField = (
    <div className={styles.yearDeceasedField}>
      <label htmlFor="year_deceased" className={formStyles.label}>
        deceased
      </label>
      <input
        id="year_deceased"
        name="year_deceased"
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        maxLength={4}
        placeholder="YYYY"
        value={yearDeceased}
        onChange={(event) =>
          setYearDeceased(event.target.value.replace(/\D/g, "").slice(0, 4))
        }
        className={classnames(formStyles.input, styles.yearInput)}
      />
    </div>
  )

  const memberName = (
    formData.display_name ||
    formData.greeting_name ||
    "member"
  ).toLowerCase()

  return (
    <div className={classnames(styles.editPanel, profileStyles.memberSettings)}>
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

      {lockState === "acquired" &&
        (activePanel === "account" ? (
          <div
            ref={accountShellRef}
            onSubmitCapture={blockAdminFormSubmit}
            onClickCapture={blockAdminActionClick}
          >
            <DisplayNameForm profile={formData} />
            <AdminSlugEditForm
              currentSlug={formData.slug}
              slugRaw={formData.slug_raw}
              slugCount={formData.slug_cnt}
            />
            <AdminMemberCommentField comment={formData.comment} />
            <DeleteAccountForm />
            {email && (
              <EmailForm
                currentEmail={email}
                greetingName={greeting_name || "member"}
              />
            )}
          </div>
        ) : (
          <>
            {deceasedYearField}
            <InfoBubbleVisibilityProvider value={false}>
              <AdminEditProfileForm
                memberId={memberId}
                profile={formData}
                availableGenres={availableGenres}
                availablePronouns={availablePronouns}
                availableWorkFields={availableWorkFields}
                maxCatalogLimits={maxCatalogLimits}
              />
            </InfoBubbleVisibilityProvider>
          </>
        ))}
    </div>
  )
}

export default AdminMemberEditPanel
