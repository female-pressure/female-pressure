"use client"

import type { Member } from "@/interfaces/Member"
import type { Genres, WorkFields } from "@/interfaces/models/search"
import type { MaxCatalogLimits } from "@/interfaces/models/maxCatalog"

import classnames from "classnames"
import Image from "next/image"
import { useState } from "react"

import AdminProfileEditForm from "./AdminProfileEditForm"
import AdminAccountEditForm from "./AdminAccountEditForm"
import LockAgainButton from "@/components/admin/LockAgainButton"
import arrowLeft from "../../../../public/symbols/arrow-left.svg"

import profileStyles from "@/app/member/profile-settings/ProfileSettingsForm.module.scss"
import styles from "./AdminMembers.module.scss"
import type { MediaDomain } from "@/interfaces/models/mediaDomain"

interface Props {
  member: Member
  availableGenres: Genres
  availablePronouns: string[]
  availableWorkFields: WorkFields
  maxCatalogLimits: MaxCatalogLimits
  slugChangeInterval: string
  inviteValidity: string
  adminStatuses: string[]
  initialPanel: SettingsPanel
  onPanelChange: (panel: SettingsPanel) => void
  onBack: () => void
  onDeleted: () => void
  onRevoked: () => void
  // the edit lock ran out: the forms are disabled until "lock again" works
  lockLost: boolean
  // another admin holds the record meanwhile: a note instead of the button
  lockTakenByOther: boolean
  onRelock: () => void
  // media_dom, for the link fields
  mediaDomains: MediaDomain[]
  // an unexpected error, shown in the page's flash
  onError: (message: string) => void
}

export type SettingsPanel = "profile" | "account"

const AdminMemberEditPanel = ({
  member,
  availableGenres,
  availablePronouns,
  availableWorkFields,
  maxCatalogLimits,
  slugChangeInterval,
  inviteValidity,
  adminStatuses,
  initialPanel,
  onPanelChange,
  onBack,
  onDeleted,
  onRevoked,
  lockLost,
  lockTakenByOther,
  onRelock,
  mediaDomains,
  onError,
}: Props) => {
  // the action/model layer keys members by string id (it matches the
  // session-derived adminMemberId). member.memberId is the int PK, so convert
  // once here and feed the string form to the edit forms.
  const memberId = String(member.memberId)
  const [formData, setFormData] = useState<Member>(member)
  const [activePanel, setActivePanel] = useState<SettingsPanel>(initialPanel)
  const isDeceased = member.memberStatus === "deceased_member"

  const showPanel = (panel: SettingsPanel) => {
    setActivePanel(panel)
    onPanelChange(panel)
  }

  const memberName = (
    formData.displayName ||
    formData.greetingName ||
    "member"
  ).toLowerCase()

  return (
    <div className={styles.editPanel}>
      <div className={profileStyles.memberSettings}>
        <h1 className={isDeceased ? styles.deceasedHeading : undefined}>
          edit {memberName}'s {activePanel}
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
            onClick={() => showPanel("profile")}
          >
            profile settings
          </button>
          <button
            type="button"
            className={classnames(
              styles.settingsToggleButton,
              activePanel === "account" && styles.settingsToggleButtonActive
            )}
            onClick={() => showPanel("account")}
          >
            account settings
          </button>
        </div>
      </div>

      {lockLost && (
        <LockAgainButton
          onClick={onRelock}
          takenByOther={lockTakenByOther}
          className={styles.lockAgain}
        />
      )}

      {activePanel === "profile" && (
        <AdminProfileEditForm
          mediaDomains={mediaDomains}
          memberId={memberId}
          profile={formData}
          availableGenres={availableGenres}
          availablePronouns={availablePronouns}
          availableWorkFields={availableWorkFields}
          maxCatalogLimits={maxCatalogLimits}
          onSaved={setFormData}
          lockLost={lockLost}
        />
      )}

      {activePanel === "account" && (
        <AdminAccountEditForm
          memberId={memberId}
          member={formData}
          adminStatuses={adminStatuses}
          slugChangeInterval={slugChangeInterval}
          inviteValidity={inviteValidity}
          onSaved={setFormData}
          onCommentSaved={(comment) =>
            setFormData((prev) => ({ ...prev, comment }))
          }
          onDeleted={onDeleted}
          onRevoked={onRevoked}
          lockLost={lockLost}
          onError={onError}
        />
      )}
    </div>
  )
}

export default AdminMemberEditPanel
