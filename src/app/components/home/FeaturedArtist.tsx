"use client"

import type Artist from "../../../interfaces/models/artist"

import { useState } from "react"
import React from "react"
import Link from "next/link"
import Image from "next/image"
import HomeBoxHeader from "./HomeBoxHeader"
import cardStyles from "./FeaturedArtist.module.scss"
import arrowRight from "../../../../public/symbols/arrow-right.svg"
import "../../globals.scss"

interface Props {
  data: Artist
}

const FeaturedArtist = ({ data }: Props) => {
  const [newRandomMember, setNewRandomMember] = useState(data)

  const deceased = newRandomMember.year_deceased != null
  console.log("deceased", deceased)

  if (!data) {
    return <p>No featured artists available.</p>
  }

  async function handleClick() {
    const response = await fetch("/api/member/random", {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    })

    if (response.ok) {
      const { randomMember } = await response.json()
      setNewRandomMember(randomMember)
    }
  }

  const renderTags = (
    items: string | null,
    className: string,
    bgColor: string
  ) => {
    const normalizedItems = (items ?? "").split(",")
    return normalizedItems.map((item, index) => (
      <React.Fragment key={index}>
        <span className={className} style={{ backgroundColor: bgColor }}>
          {item.trim()}
        </span>
        {index < normalizedItems.length - 1 && <span>, </span>}
      </React.Fragment>
    ))
  }

  return (
    <>
      <HomeBoxHeader title="randomly featured artist" onClick={handleClick} />
      <div className={`${deceased ? cardStyles.deceased : ""}`}>
        <div className={cardStyles.artistInfo}>
          <h3 className={cardStyles.title}>{newRandomMember.display_name}</h3>
          <p style={{ fontStyle: "normal" }}>
            {newRandomMember.location.toLowerCase()}
          </p>
        </div>
        <div style={{ marginBottom: "20px" }}>
          <p className={cardStyles.artistName} style={{ marginTop: "-30px" }}>
            {renderTags(
              newRandomMember.musicgenres,
              cardStyles.genreTag,
              "rgba(0, 255, 253, 0.5)"
            )}
          </p>
          <p className={cardStyles.artistName}>
            {renderTags(
              newRandomMember.workfields,
              cardStyles.fieldTag,
              "rgba(0, 255, 197, 0.5)"
            )}
          </p>
        </div>
      </div>
      <Link
        href={`/p/${newRandomMember.slug}`}
        className={cardStyles.seeProfile}
      >
        see profile <Image src={arrowRight} alt={"forward pointing arrow"} />
      </Link>
    </>
  )
}

export default FeaturedArtist
