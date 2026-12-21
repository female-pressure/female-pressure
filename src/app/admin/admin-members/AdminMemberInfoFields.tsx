"use client"

import type { AdminMemberDetail } from "@/interfaces/AdminMemberDetail"
import classnames from "classnames"

import formStyles from "@/components/form/Form.module.scss"
import styles from "./AdminMemberInfoFields.module.scss"

// only what is shown: the profile page sends these to the browser
type AdminMemberInfo = Pick<
  AdminMemberDetail,
  | "created"
  | "approved"
  | "memberSince"
  | "lastUpdated"
  | "invited"
  | "memberStatus"
  | "specialGender"
  | "genderExplain"
  | "joinMotive"
>

interface Props {
  member: AdminMemberInfo
}

const AdminMemberInfoFields = ({ member }: Props) => {
  const isGenderMissing = !member.specialGender
  const isAdminOnly = member.memberStatus === "admin_only"

  return (
    <div className={styles.infoGrid}>
      <div className={styles.dateRow}>
        <div className={styles.dateField}>
          <span className={formStyles.label}>created</span>
          <div className={styles.dateValue}>{member.created ?? "\u2014"}</div>
        </div>
        <div className={styles.dateField}>
          <span className={formStyles.label}>approved</span>
          <div className={styles.dateValue}>{member.approved ?? "\u2014"}</div>
        </div>
      </div>
      <div className={styles.dateRow}>
        <div className={styles.dateField}>
          <span className={formStyles.label}>member since</span>
          <div className={styles.dateValue}>
            {member.memberSince ?? "\u2014"}
          </div>
        </div>
        <div className={styles.dateField}>
          <span className={formStyles.label}>last updated</span>
          <div className={styles.dateValue}>
            {member.lastUpdated ?? "\u2014"}
          </div>
        </div>
      </div>

      {!member.invited && !isAdminOnly && (
        <>
          <div className={styles.stackedField}>
            <span className={formStyles.label}>special gender</span>
            <div className={styles.stackedValue}>
              <div
                className={classnames(
                  formStyles.checkBoxWrapper,
                  styles.checkboxOverride,
                  isGenderMissing && styles.checkboxMissing
                )}
              >
                <input
                  type="checkbox"
                  checked={member.specialGender}
                  readOnly
                  tabIndex={-1}
                  aria-label="special gender yes or no"
                  onClick={(event) => event.preventDefault()}
                  onKeyDown={(event) => {
                    if (event.key === " " || event.key === "Enter") {
                      event.preventDefault()
                    }
                  }}
                />
              </div>
            </div>
          </div>
          <div className={styles.stackedField}>
            <span className={formStyles.label}>gender explanation</span>
            <div className={styles.stackedValue}>
              {member.genderExplain ?? "\u2014"}
            </div>
          </div>
          <div className={styles.stackedField}>
            <span className={formStyles.label}>join motive</span>
            <div className={styles.stackedValue}>
              {member.joinMotive ?? "\u2014"}
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default AdminMemberInfoFields
