import { useEffect, useRef, useState } from "react"
import { redirectAfterSessionEnded } from "@/lib/sessionEnded"
import { useLockRefusal } from "@/hooks/useLockRefusal"
import { lockNotHeldError, withReference } from "@/lib/validation/errorMessages"
import CharacterCounter from "@/components/form/CharacterCounter"
import formStyles from "@/components/form/Form.module.scss"
import {
  adminCommentMaxLength,
  adminCommentSchema,
} from "@/lib/validation/schemas"

type Props = {
  ariaLabel: string
  className: string
  memberId: number
  defaultValue: string
  // the label sits in the parent, above this component, so the message goes up
  // to be rendered there rather than between the label and the box
  onError: (message: string | null) => void
  // the edit lock is lost: the text stays selectable, nothing can be typed, so
  // nothing is saved
  readOnly?: boolean
}

const DEBOUNCE_MS = 100

export default function CommentField({
  ariaLabel,
  className,
  memberId,
  defaultValue = "",
  onError,
  readOnly = false,
}: Props) {
  const [value, setValue] = useState(defaultValue)
  const previousController = useRef<AbortController | null>(null)
  const timeoutref = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined
  )
  const hasMounted = useRef(false)
  const refuseLock = useLockRefusal()

  // the route answers with { error, reference, databaseText }: the reference is
  // the code to quote, and our own wording says which of the two calls failed
  async function showFailure(response: Response, message: string) {
    // the session has ended: the login page says so
    if (response.status === 401) {
      redirectAfterSessionEnded()
      return
    }
    const body = await response.json().catch(() => ({}))
    // the lock is gone: the page marks it lost and says so in the flash
    if (response.status === 423) {
      onError(null)
      refuseLock(body.error ?? lockNotHeldError)
      return
    }
    if (body.reference) {
      onError(withReference(message, body))
      return
    }
    // a refusal the route can name says more than our own wording, so it is
    // appended to it rather than dropped
    onError(body.error ? `${message}: ${body.error}` : message)
  }

  async function getMemberComment() {
    const url = `/api/admin/member/${memberId}/comment`
    try {
      const result = await fetch(url, {
        headers: {
          Accept: "application/json",
        },
      })
      // on a failure the value stays as rendered: taking it from an error body
      // would empty the field, and the autosave below would store that
      if (!result.ok) {
        await showFailure(result, "comment could not be loaded")
        return
      }
      const { comment } = await result.json()
      setValue(comment ?? "")
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error(e)
      onError("comment could not be loaded")
    }
  }

  async function sync(currentValue: string) {
    if (previousController.current) {
      try {
        previousController.current.abort()
      } catch (e) {
        // eslint-disable-next-line no-console
        console.error(e)
      }
    }

    const parsed = adminCommentSchema.safeParse(currentValue)
    if (!parsed.success) {
      onError(`comment could not be saved: ${parsed.error.issues[0].message}`)
      return
    }

    const url = `/api/admin/member/${memberId}/comment`
    const controller = new AbortController()
    const signal = controller.signal
    previousController.current = controller
    try {
      const response = await fetch(url, {
        method: "POST",
        signal,
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ comment: currentValue }),
      })
      if (!response.ok) {
        await showFailure(response, "comment could not be saved")
        return
      }
      onError(null)
    } catch (e: unknown) {
      if (e instanceof Error && e.name === "AbortError") {
        return
      }
      // eslint-disable-next-line no-console
      console.error(e)
      onError("comment could not be saved")
    }
  }

  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true
      getMemberComment()
      return
    }
    if (timeoutref.current) {
      clearTimeout(timeoutref.current)
    }
    timeoutref.current = setTimeout(async () => {
      await sync(value)
    }, DEBOUNCE_MS)

    return () => {
      if (timeoutref.current) {
        clearTimeout(timeoutref.current)
      }
    }
  }, [value])

  return (
    <>
      <textarea
        className={className}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        maxLength={adminCommentMaxLength}
        rows={4}
        aria-label={ariaLabel}
        readOnly={readOnly}
      />
      <CharacterCounter
        currentLength={value.length}
        maxLength={adminCommentMaxLength}
        className={formStyles.delete}
        style={{ marginTop: -2, marginBottom: 0, fontSize: 12, lineHeight: 1 }}
      />
    </>
  )
}
