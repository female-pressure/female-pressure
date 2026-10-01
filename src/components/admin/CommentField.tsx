import { useEffect, useId, useRef, useState } from "react"
import classnames from "classnames"
import { useLockRefusal } from "@/hooks/useLockRefusal"
import CharacterCounter from "@/components/form/CharacterCounter"
import InputError, { invalidAria } from "@/components/form/InputError"
import {
  adminCommentMaxLength,
  adminCommentSchema,
} from "@/lib/validation/schemas"

import formStyles from "@/components/form/Form.module.scss"
import styles from "./CommentField.module.scss"

// no error: the session ended and the save function went to the login page
export type CommentSaveResult =
  | { ok: true }
  | { ok: false; error?: string; lockLost?: boolean }

type Props = {
  comment: string
  // route, or server action with the consent bypass (admin members)
  save: (comment: string) => Promise<CommentSaveResult>
  onSaved?: (comment: string) => void
  id?: string
  ariaLabel?: string
  className?: string
  // lock lost or comment still loading
  readOnly?: boolean
  // the page's flash
  onError: (message: string) => void
  // the page could not load the comment: marked like a failed save
  loadFailed?: boolean
}

const SAVE_DELAY_MS = 600

export default function CommentField({
  comment,
  save,
  onSaved,
  id,
  ariaLabel,
  className,
  readOnly = false,
  onError,
  loadFailed = false,
}: Props) {
  const [value, setValue] = useState(comment)
  const [error, setError] = useState<string | null>(null)
  // a failed save: the message is in the flash, the box is only marked
  const [saveFailed, setSaveFailed] = useState(false)
  const lastSaved = useRef(comment)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const refuseLock = useLockRefusal()
  const errorId = useId()

  async function saveNow(next: string) {
    // back to what is stored: an old message is stale
    if (next === lastSaved.current) {
      setError(null)
      setSaveFailed(false)
      return
    }
    const parsed = adminCommentSchema.safeParse(next)
    if (!parsed.success) {
      setError(parsed.error.issues[0].message)
      return
    }
    setError(null)
    const result = await save(next)
    if (result.ok) {
      lastSaved.current = next
      setSaveFailed(false)
      onSaved?.(next)
      return
    }
    if (!result.error) {
      return
    }
    // the page marks the lock lost and shows the flash
    if (result.lockLost) {
      refuseLock(result.error)
      return
    }
    // lastSaved unchanged, so the next keystroke or blur retries
    setSaveFailed(true)
    onError(result.error)
  }

  function handleChange(event: React.ChangeEvent<HTMLTextAreaElement>) {
    const next = event.target.value
    setValue(next)
    setError(null)
    setSaveFailed(false)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => saveNow(next), SAVE_DELAY_MS)
  }

  function handleBlur() {
    clearTimeout(timer.current)
    saveNow(value)
  }

  useEffect(() => () => clearTimeout(timer.current), [])

  const marked = !!error || saveFailed || loadFailed

  return (
    <>
      <textarea
        id={id}
        aria-label={ariaLabel}
        className={classnames(
          styles.textarea,
          marked && [formStyles.inputError, styles.error],
          className
        )}
        value={value}
        onChange={handleChange}
        onBlur={handleBlur}
        maxLength={adminCommentMaxLength}
        rows={4}
        readOnly={readOnly}
        {...invalidAria(marked, error ? errorId : undefined)}
      />
      <CharacterCounter
        currentLength={value.length}
        maxLength={adminCommentMaxLength}
        error={marked}
        className={classnames(formStyles.delete, styles.counter)}
      />
      {error && <InputError id={errorId} error={error} />}
    </>
  )
}
