"use client"

import { useEffect, useRef, useState } from "react"

import { updateMemberCommentAsAdmin } from "./adminAccountActions"
import FlashMessage from "@/components/shared/FlashMessage"

import formStyles from "@/components/form/Form.module.scss"
import layout from "./AdminAccountEditForm.module.scss"

interface Props {
  memberId: string
  comment?: string | null
}

const AdminMemberCommentField = ({ memberId, comment }: Props) => {
  const [value, setValue] = useState(comment ?? "")
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const lastSaved = useRef(comment ?? "")
  const [error, setError] = useState<string | null>(null)

  async function save(next: string) {
    if (next === lastSaved.current) {
      return
    }
    const result = await updateMemberCommentAsAdmin(memberId, next)
    if (result.success) {
      lastSaved.current = next
      setError(null)
      return
    }
    // lastSaved is left alone, so the next keystroke or blur retries
    setError(
      ("error" in result && result.error) || "comment could not be saved"
    )
  }

  function handleChange(event: React.ChangeEvent<HTMLTextAreaElement>) {
    const next = event.target.value
    setValue(next)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => save(next), 600)
  }

  function handleBlur() {
    clearTimeout(timer.current)
    save(value)
  }

  useEffect(() => () => clearTimeout(timer.current), [])

  return (
    <div className={layout.field}>
      <div className={layout.control}>
        <label htmlFor="admin_member_comment" className={formStyles.label}>
          comment
        </label>
        <textarea
          id="admin_member_comment"
          name="comment"
          value={value}
          onChange={handleChange}
          onBlur={handleBlur}
          className={`${formStyles.textarea} ${layout.commentTextarea}`}
        />
        <FlashMessage
          isVisible={error !== null}
          variant="error"
          duration={0}
          callback={() => setError(null)}
        >
          {error ?? ""}
        </FlashMessage>
      </div>
    </div>
  )
}

export default AdminMemberCommentField
