"use client"

import { useState } from "react"

import formStyles from "@/components/form/Form.module.scss"
import styles from "./AdminMemberCommentField.module.scss"

interface Props {
  comment?: string | null
}

const AdminMemberCommentField = ({ comment }: Props) => {
  const [value, setValue] = useState(comment ?? "")

  return (
    <div className={formStyles.formWrapper}>
      <div className={formStyles.formGroup}>
        <label htmlFor="admin_member_comment" className={formStyles.label}>
          comment
        </label>
        <textarea
          id="admin_member_comment"
          name="comment"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          className={`${formStyles.textarea} ${styles.commentTextarea}`}
        />
      </div>
    </div>
  )
}

export default AdminMemberCommentField
