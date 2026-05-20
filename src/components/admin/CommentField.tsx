import { useEffect, useRef, useState } from "react"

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
  const previousController = useRef<AbortController | null>(null)
  const timeoutref = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined
  )
  const hasMounted = useRef(false)

  async function getMemberComment() {
    const url = `/api/admin/member/${memberId}/comment`
    const result = await fetch(url, {
      headers: {
        Accept: "application/json",
      },
    })
    const { comment } = await result.json()
    setValue(comment ?? "")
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
      await fetch(url, {
        method: "POST",
        signal,
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ comment: currentValue }),
      })
    } catch (e: unknown) {
      if (e instanceof Error && e.name === "AbortError") {
        return
      }
      // eslint-disable-next-line no-console
      console.error(e)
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
    <textarea
      className={className}
      value={value}
      onChange={(e) => setValue(e.target.value)}
      rows={4}
      aria-label={ariaLabel}
    />
  )
}
