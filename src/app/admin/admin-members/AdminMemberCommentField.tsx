"use client"

import { useEffect, useRef, useState } from "react"

import { updateMemberCommentAsAdmin } from "./adminAccountActions"
import { redirectIfSessionEnded } from "@/lib/sessionEnded"
import { useLockRefusal } from "@/hooks/useLockRefusal"
import CharacterCounter from "@/components/form/CharacterCounter"
import InputError from "@/components/form/InputError"
import {
  adminCommentMaxLength,
  adminCommentSchema,
} from "@/lib/validation/schemas"

import formStyles from "@/components/form/Form.module.scss"
import layout from "./AdminAccountEditForm.module.scss"

interface Props {
  memberId: string
  comment?: string | null
  // the saved text, so the panel's copy of the member stays current when the
  // account tab is left and rebuilt
  onSaved?: (comment: string) => void
}

const AdminMemberCommentField = ({ memberId, comment, onSaved }: Props) => {
  const [value, setValue] = useState(comment ?? "")
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const lastSaved = useRef(comment ?? "")
  const [error, setError] = useState<string | null>(null)
  const refuseLock = useLockRefusal()

  async function save(next: string) {
    // back to what is stored: nothing is outstanding, so a message left over
    // from an earlier failure is stale. the field syncs on a debounce rather
    // than on every keystroke, so without this it would stay on screen.
    if (next === lastSaved.current) {
      setError(null)
      return
    }
    const parsed = adminCommentSchema.safeParse(next)
    if (!parsed.success) {
      setError(`comment could not be saved: ${parsed.error.issues[0].message}`)
      return
    }
    const result = await updateMemberCommentAsAdmin(memberId, next)
    if (result.success) {
      lastSaved.current = next
      setError(null)
      onSaved?.(next)
      return
    }
    if ("error" in result && redirectIfSessionEnded(result.error)) {
      return
    }
    // the page marks the lock lost and says so in the flash
    if (result.lockLost && result.error) {
      setError(null)
      refuseLock(result.error)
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
        {/* by the field rather than as a flash: this saves on a debounce and
            on blur, so a flash would be dismissed by the click back into the
            box and return on the next keystroke. */}
        {error && (
          <InputError
            error={error}
            style={{ marginTop: 0, marginBottom: "0.25rem" }}
          />
        )}
        <label htmlFor="admin_member_comment" className={formStyles.label}>
          comment
        </label>
        <textarea
          id="admin_member_comment"
          name="comment"
          value={value}
          onChange={handleChange}
          onBlur={handleBlur}
          maxLength={adminCommentMaxLength}
          className={`${formStyles.textarea} ${layout.commentTextarea}`}
        />
        <CharacterCounter
          currentLength={value.length}
          maxLength={adminCommentMaxLength}
          style={{ marginBottom: "-8px" }}
        />
      </div>
    </div>
  )
}

export default AdminMemberCommentField
