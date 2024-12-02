"use client"

import type Artist from "../../../interfaces/models/artist"

import { useState } from "react"
import Link from "next/link"
import HomeBoxHeader from "./HomeBoxHeader"

interface Props {
  data: Artist[]
}

const FeaturedArtist = ({ data }: Props) => {
  const [counter, setCounter] = useState(0)

  const incrementCounter = () => {
    setCounter((counter + 1) % data.length)
  }

  return (
    <>
      <HomeBoxHeader
        title="randomly featured artist"
        onRefresh={incrementCounter}
      />
      {data.length > 0 && (
        <Link
          href={data[counter].link}
          target="_blank"
          rel="noopener noreferrer"
        >
          {data[counter].name}
        </Link>
      )}
    </>
  )
}

export default FeaturedArtist
