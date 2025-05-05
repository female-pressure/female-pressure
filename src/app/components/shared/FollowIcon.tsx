"use client"

import { useState } from "react"
import Heart from "../vectors/Heart"

interface Props {
  isFollowed: boolean
  slug: string
  className: string
}

const FollowIcon = (props: Props) => {
  const [isFollowed, setIsFollowed] = useState(props.isFollowed)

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
      <Heart turnedOn={isFollowed} className={props.className} />
    </a>
  )
}

export default FollowIcon
