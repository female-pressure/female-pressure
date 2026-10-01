"use client"

import { useState } from "react"
import Heart from "../vectors/Heart"
import FlashMessage from "./FlashMessage"

interface Props {
  isBookmarked: boolean
  isDeceased: boolean
  slug: string
  className?: string
  color?: string
}

const GRAY = "#A9A9A9"
const GREEN = "#4BE18D"

const BookmarkIcon = (props: Props) => {
  const [isBookmarked, setIsBookmarked] = useState(props.isBookmarked)
  const [error, setError] = useState<string | null>(null)
  const color = props.isDeceased ? GRAY : (props.color ?? GREEN)

  const handleOnClick = async (ev: React.MouseEvent) => {
    ev.preventDefault()
    await syncToDatabase()
  }

  // the heart turns only once the row is written; a failure has to say so, or
  // the click just looks unregistered
  const failed = (reference?: string) => {
    const message = isBookmarked
      ? "bookmark could not be removed"
      : "bookmark could not be saved"
    setError(reference ? `${message} [code ${reference}]` : message)
  }

  const syncToDatabase = async () => {
    const url = `/api/member-bookmark/${props.slug}`
    try {
      const response = await fetch(url, {
        method: isBookmarked ? "DELETE" : "POST",
      })
      const body = (await response.json().catch(() => null)) as {
        result?: number
        reference?: string
      } | null

      if (!response.ok || body?.result !== 1) {
        failed(body?.reference)
        return
      }

      setError(null)
      setIsBookmarked(!isBookmarked)
    } catch {
      failed()
    }
  }

  return (
    <>
      <button
        onClick={handleOnClick}
        style={{
          background: "none",
          border: "none",
          padding: 0,
          cursor: "pointer",
        }}
      >
        <Heart
          turnedOn={isBookmarked}
          color={color}
          className={props.className}
        />
      </button>
      <FlashMessage
        isVisible={error !== null}
        variant="error"
        callback={() => setError(null)}
      >
        {error ?? ""}
      </FlashMessage>
    </>
  )
}

export default BookmarkIcon
