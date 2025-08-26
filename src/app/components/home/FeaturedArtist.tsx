"use client"

import type Artist from "../../../interfaces/models/artist"
import type { Route } from "next"
import classnames from "classnames"
import React, { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import HomeBoxHeader from "./HomeBoxHeader"

import cardStyles from "./FeaturedArtist.module.scss"
import homeBoxstyles from "./HomeBox.module.scss"
import arrowRight from "../../../../public/symbols/arrow-right.svg"
import "../../global.scss"

interface Props {
  data: Artist
}

const FeaturedArtist = ({ data }: Props) => {
  const [randomMember, setRandomMember] = useState(data)
  const router = useRouter()
  const artistUrl = `/p/${randomMember.slug}`
  const deceased = randomMember.year_deceased != null

  if (!data) {
    return <p>no featured artists available.</p>
  }

  async function handleClick() {
    const response = await fetch("/api/member/random", {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    })

    if (response.ok) {
      const { randomMember } = await response.json()
      setRandomMember(randomMember)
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
      <div
        className={classnames(
          homeBoxstyles.homeBoxContent,
          deceased && cardStyles.deceased
        )}
        onClick={() => router.push(artistUrl as Route)}
        title={`see ${randomMember.display_name}'s profile`}
      >
        <div className={cardStyles.artistInfo}>
          <h3 className={cardStyles.title}>{randomMember.display_name}</h3>
          <p style={{ fontStyle: "normal" }}>
            {randomMember.location.toLowerCase()}
          </p>
        </div>
        <div style={{ marginBottom: "20px" }}>
          <p className={cardStyles.artistName} style={{ marginTop: "-30px" }}>
            {renderTags(
              randomMember.workfields,
              cardStyles.fieldTag,
              "rgba(0, 255, 197, 0.5)"
            )}
          </p>
          <p className={cardStyles.artistName}>
            {renderTags(
              randomMember.musicgenres,
              cardStyles.genreTag,
              "rgba(0, 255, 253, 0.5)"
            )}
          </p>
        </div>
      </div>
      <Link href={artistUrl as Route} className={homeBoxstyles.arrowLink}>
        see profile <Image src={arrowRight} alt={"forward pointing arrow"} />
      </Link>
    </>
  )
}

export default FeaturedArtist
