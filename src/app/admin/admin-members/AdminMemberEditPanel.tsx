"use client"

import type { Member } from "@/interfaces/models/members"
import type { Genres, WorkFields } from "@/interfaces/models/search"
import type { MaxCatalogLimits } from "@/interfaces/models/maxCatalog"

import classnames from "classnames"
import Image from "next/image"
import React, { useEffect, useRef, useState } from "react"
import DeleteAccountForm from "@/app/member/account-settings/DeleteAccountForm"
import DisplayNameForm from "@/app/member/account-settings/DisplayNameForm"
import EmailForm from "@/app/member/account-settings/EmailForm"
import MailingListForm from "@/app/member/account-settings/MailingListForm"
import PasswordChangeForm from "@/app/member/account-settings/PasswordChangeForm"
import ProfileSettingsForm from "@/app/member/profile-settings/ProfileSettingsForm"
import arrowLeft from "../../../../public/symbols/arrow-left.svg"

import formStyles from "@/components/form/Form.module.scss"
import InfoBubble from "@/components/shared/InfoBubble"
import profileStyles from "@/app/member/profile-settings/ProfileSettingsForm.module.scss"
import styles from "./AdminMembersTable.module.scss"

interface Props {
  member: Member
  availableGenres: Genres
  availablePronouns: string[]
  availableWorkFields: WorkFields
  maxCatalogLimits: MaxCatalogLimits
  onBack: () => void
}

type SettingsPanel = "profile" | "account"
const ADMIN_DISABLED_ACTION_SELECTOR = [
  'input[type="submit"]',
  'button[class*="submitButton"]',
  'button[class*="privacyButton"]',
].join(", ")

function getFallbackSlugParts(slug: string) {
  const match = slug.match(/^(.*?)(\d+)$/)
  return {
    slugRaw: match?.[1] || slug,
    slugCount: match?.[2] || "",
  }
}

const AdminMemberEditPanel = ({
  member,
  availableGenres,
  availablePronouns,
  availableWorkFields,
  maxCatalogLimits,
  onBack,
}: Props) => {
  const { email = "", greeting_name = "" } = member
  const [formData] = useState<Member>(member)
  const [yearDeceased, setYearDeceased] = useState(
    member.year_deceased?.toString() ?? ""
  )
  const fallbackSlug = getFallbackSlugParts(member.slug)
  const slugRawPlaceholder = member.slug_raw ?? fallbackSlug.slugRaw
  const slugCountPlaceholder =
    member.slug_cnt === null || member.slug_cnt === undefined
      ? fallbackSlug.slugCount
      : member.slug_cnt.toString()
  const [slugRaw, setSlugRaw] = useState("")
  const [slugCount, setSlugCount] = useState("")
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

  const deceasedYearField = (
    <div className={formStyles.formGroup}>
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

  const slugEditFields = (
    <div className={formStyles.formWrapper}>
      <div className={formStyles.formGroup}>
        <div className={formStyles.labelGroup}>
          <label htmlFor="slug_raw" className={formStyles.label}>
            slug_raw
          </label>
          <InfoBubble>
            slug_raw is generated from the display name and editable here if
            needed. allowed characters are lowercase letters [a-z], digits [0-9]
            and dashes [-]. a dash can&apos;t be at the start or end, and two or
            more dashes can&apos;t appear in a row.
          </InfoBubble>
        </div>
        <input
          id="slug_raw"
          name="slug_raw"
          type="text"
          placeholder={slugRawPlaceholder}
          value={slugRaw}
          onChange={(event) =>
            setSlugRaw(event.target.value.replace(/[^a-z0-9-]/g, ""))
          }
          className={formStyles.input}
        />
      </div>

      <div className={formStyles.formGroup}>
        <div className={formStyles.labelGroup}>
          <label htmlFor="slug_count" className={formStyles.label}>
            slug_count
          </label>
          <InfoBubble>
            the profile url is built from slug_raw and slug_count. when two or
            more members share the same slug_raw, a number, slug_count, is
            appended to keep them unique. leave the field empty or enter [null]
            if not needed.
          </InfoBubble>
        </div>
        <input
          id="slug_count"
          name="slug_cnt"
          type="text"
          placeholder={slugCountPlaceholder}
          value={slugCount}
          onChange={(event) => {
            const value = event.target.value.toLowerCase()
            setSlugCount(
              "null".startsWith(value) ? value : value.replace(/\D/g, "")
            )
          }}
          className={formStyles.input}
        />
      </div>

      <button
        type="button"
        className={classnames(
          formStyles.submitButton,
          formStyles.accountSettings
        )}
      >
        change slug
      </button>
    </div>
  )

  return (
    <div className={classnames(styles.editPanel, profileStyles.memberSettings)}>
      <h1>
        edit{" "}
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
          <>
            <DisplayNameForm profile={formData} />
            {slugEditFields}
            {email && (
              <EmailForm
                currentEmail={email}
                greetingName={greeting_name || "member"}
              />
            )}
          </>
        ) : (
          <>
            {deceasedYearField}
            <ProfileSettingsForm
              profile={formData}
              availableGenres={availableGenres}
              availablePronouns={availablePronouns}
              availableWorkFields={availableWorkFields}
              maxCatalogLimits={maxCatalogLimits}
            />
          </>
        )}
      </div>
    </div>
  )
}

export default AdminMemberEditPanel
