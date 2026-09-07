"use client"

import { useState } from "react"
import Heart from "../vectors/Heart"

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
  const color = props.isDeceased ? GRAY : (props.color ?? GREEN)

  const handleOnClick = async (ev: React.MouseEvent) => {
    ev.preventDefault()
    await syncToDatabase()
  }

  const syncToDatabase = async () => {
    const url = `/api/member-bookmark/${props.slug}`
    let response
    if (isBookmarked) {
      response = await fetch(url, { method: "DELETE" })
    } else {
      response = await fetch(url, { method: "POST" })
    }
    const { result } = await response.json()
    if (result === 1) {
      setIsBookmarked(!isBookmarked)
    }
  }

  return (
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
  )
}

export default BookmarkIcon
