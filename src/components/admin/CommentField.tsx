import { useEffect, useRef, useState } from "react"

import FlashMessage from "@/components/shared/FlashMessage"

type Props = {
  ariaLabel: string
  className: string
  memberId: number
  defaultValue: string
}

const DEBOUNCE_MS = 100

export default function CommentField({
  ariaLabel,
  className,
  memberId,
  defaultValue = "",
}: Props) {
  const [value, setValue] = useState(defaultValue)
  const [error, setError] = useState<string | null>(null)
  const previousController = useRef<AbortController | null>(null)
  const timeoutref = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined
  )
  const hasMounted = useRef(false)

  // the route answers a failure with { error, reference }; the reference is the
  // code the admin can quote, and our own wording says which of the two calls
  // failed - "could not be saved" would be wrong on the load path.
  async function showFailure(response: Response, message: string) {
    const body = await response.json().catch(() => ({}))
    if (body.reference) {
      setError(`${message} [code ${body.reference}]`)
      return
    }
    // a refusal the route can name - the record lock above all - says more than
    // our own wording, so it is appended to it rather than dropped
    setError(body.error ? `${message}: ${body.error}` : message)
  }

  async function getMemberComment() {
    const url = `/api/admin/member/${memberId}/comment`
    try {
      const result = await fetch(url, {
        headers: {
          Accept: "application/json",
        },
      })
      // the value is left as the server rendered it on a failure: setting it
      // from an error body would empty the field, and the effect below would
      // then write that empty value back over the stored comment.
      if (!result.ok) {
        await showFailure(result, "comment could not be loaded")
        return
      }
      const { comment } = await result.json()
      setValue(comment ?? "")
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error(e)
      setError("comment could not be loaded")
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
      setError(null)
    } catch (e: unknown) {
      if (e instanceof Error && e.name === "AbortError") {
        return
      }
      // eslint-disable-next-line no-console
      console.error(e)
      setError("comment could not be saved")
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
        rows={4}
        aria-label={ariaLabel}
      />
      <FlashMessage
        isVisible={error !== null}
        variant="error"
        duration={0}
        callback={() => setError(null)}
      >
        {error ?? ""}
      </FlashMessage>
    </>
  )
}
