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
  const incrementCounter = () => {}

  const [newRandomMember, setNewRandomMember] = useState(data)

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
      console.log("api response", randomMember)
      setNewRandomMember(randomMember)
    } else {
      console.error(await response.json())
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
      <div>
        <div className={cardStyles.artistInfo}>
          <h3 className={cardStyles.title}>{newRandomMember.display_name}</h3>
          <p>{newRandomMember.location}</p>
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
          {newRandomMember.aliases === null ? null : (
            <p className={cardStyles.akaTag}>
              <span style={{ fontWeight: 400 }}>aka: </span>
              <span style={{ fontWeight: 800, color: "#1CD0CF" }}>
                {renderTags(newRandomMember.aliases, cardStyles.akaTag, "")}
              </span>
            </p>
          )}
        </div>
      </div>
      <Link href={newRandomMember.slug} className={cardStyles.seeProfile}>
        see profile <Image src={arrowRight} alt={"forward pointing arrow"} />
      </Link>
    </>
  )
}

export default FeaturedArtist
