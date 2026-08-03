"use client"

import { useState } from "react"
import Heart from "../vectors/Heart"

interface Props {
  isFollowed: boolean
  isDeceased: boolean
  slug: string
  className?: string
  color?: string
}

const GRAY = "#A9A9A9"
const GREEN = "#4BE18D"

const FollowIcon = (props: Props) => {
  const [isFollowed, setIsFollowed] = useState(props.isFollowed)
  const color = props.isDeceased ? GRAY : (props.color ?? GREEN)

  const handleOnClick = async (ev: React.MouseEvent) => {
    ev.preventDefault()
    await syncToDatabase()
  }

  const syncToDatabase = async () => {
    const url = `/api/member-follow/${props.slug}`
    let response
    if (isFollowed) {
      response = await fetch(url, { method: "DELETE" })
    } else {
      response = await fetch(url, { method: "POST" })
    }
    const { result } = await response.json()
    if (result === 1) {
      setIsFollowed(!isFollowed)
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
      <Heart turnedOn={isFollowed} color={color} className={props.className} />
    </button>
  )
}

export default FollowIcon
