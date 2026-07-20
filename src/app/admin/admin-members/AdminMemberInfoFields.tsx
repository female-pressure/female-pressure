import type { Member } from "@/interfaces/models/members"
import classnames from "classnames"

import formStyles from "@/components/form/Form.module.scss"
import styles from "./AdminMemberInfoFields.module.scss"

interface Props {
  member: Member
}

const AdminMemberInfoFields = ({ member }: Props) => {
  const isGenderMissing = !member.special_gender

  return (
    <div className={styles.infoGrid}>
      <div className={styles.dateRow}>
        <div className={styles.dateField}>
          <span className={formStyles.label}>member id</span>
          <div className={styles.dateValue}>{member.member_id}</div>
        </div>
        <div className={styles.dateField}>
          <span className={formStyles.label}>member status</span>
          <div className={styles.dateValue}>
            {member.member_status.replace(/_/g, " ")}
          </div>
        </div>
      </div>
      <div className={styles.dateRow}>
        <div className={styles.dateField}>
          <span className={formStyles.label}>created</span>
          <div className={styles.dateValue}>{member.created ?? "—"}</div>
        </div>
        <div className={styles.dateField}>
          <span className={formStyles.label}>approved</span>
          <div className={styles.dateValue}>{member.approved ?? "—"}</div>
        </div>
      </div>
      <div className={styles.dateRow}>
        <div className={styles.dateField}>
          <span className={formStyles.label}>member since</span>
          <div className={styles.dateValue}>{member.member_since ?? "—"}</div>
        </div>
        <div className={styles.dateField}>
          <span className={formStyles.label}>last updated</span>
          <div className={styles.dateValue}>{member.last_updated ?? "—"}</div>
        </div>
      </div>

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
              checked={member.special_gender}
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
          {member.gender_explain ?? "—"}
        </div>
      </div>
      <div className={styles.stackedField}>
        <span className={formStyles.label}>join motive</span>
        <div className={styles.stackedValue}>{member.join_motive ?? "—"}</div>
      </div>
    </div>
  )
}

export default AdminMemberInfoFields
