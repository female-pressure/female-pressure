"use client"

import { useState } from "react"
import Heart from "../vectors/Heart"

interface Props {
  isFollowed: boolean
  isDeceased: boolean
  slug: string
  className?: string
}

const FollowIcon = (props: Props) => {
  const [isFollowed, setIsFollowed] = useState(props.isFollowed)
  const color = props.isDeceased ? "#666" : undefined

  const handleOnClick = async (ev: React.MouseEvent) => {
    ev.preventDefault()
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
    <a onClick={handleOnClick}>
      <Heart turnedOn={isFollowed} color={color} className={props.className} />
    </a>
  )
}

export default FollowIcon
