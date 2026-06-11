"use client"

import { useEffect, useRef, useState } from "react"

import { updateMemberCommentAsAdmin } from "./adminAccountActions"

import formStyles from "@/components/form/Form.module.scss"
import layout from "./AdminAccountEditForm.module.scss"
import styles from "./AdminMemberCommentField.module.scss"

interface Props {
  memberId: string
  comment?: string | null
}

type SaveState = "idle" | "saving" | "saved" | "error"

const AdminMemberCommentField = ({ memberId, comment }: Props) => {
  const [value, setValue] = useState(comment ?? "")
  const [saveState, setSaveState] = useState<SaveState>("idle")
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const lastSaved = useRef(comment ?? "")

  async function save(next: string) {
    if (next === lastSaved.current) {
      return
    }
    setSaveState("saving")
    const result = await updateMemberCommentAsAdmin(memberId, next)
    if (result.success) {
      lastSaved.current = next
      setSaveState("saved")
    } else {
      setSaveState("error")
    }
  }

  function handleChange(event: React.ChangeEvent<HTMLTextAreaElement>) {
    const next = event.target.value
    setValue(next)
    setSaveState("idle")
    clearTimeout(timer.current)
    timer.current = setTimeout(() => save(next), 600)
  }

  function handleBlur() {
    clearTimeout(timer.current)
    save(value)
  }

  useEffect(() => () => clearTimeout(timer.current), [])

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
          onChange={handleChange}
          onBlur={handleBlur}
          className={`${formStyles.textarea} ${styles.commentTextarea}`}
        />
        <span className={layout.saveState}>
          {saveState === "saving" && "saving…"}
          {saveState === "saved" && "saved"}
          {saveState === "error" && "could not save"}
        </span>
      </div>
    </div>
  )
}

export default AdminMemberCommentField
