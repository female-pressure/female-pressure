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
  console.log("randomMember", data)

  const incrementCounter = () => {
    console.log("button pressed")
  }

  if (!data) {
    return <p>No featured artists available.</p>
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
      <HomeBoxHeader
        title="randomly featured artist"
        onRefresh={incrementCounter}
      />
      <div>
        <div className={cardStyles.artistInfo}>
          <h3 className={cardStyles.title}>{data.display_name}</h3>
          <p>{data.location}</p>
        </div>
        <div>
          <p className={cardStyles.artistName} style={{ marginTop: "-30px" }}>
            {renderTags(
              data.musicgenres,
              cardStyles.genreTag,
              "rgba(0, 255, 253, 0.5)"
            )}
          </p>
          <p className={cardStyles.artistName}>
            {renderTags(
              data.workfields,
              cardStyles.fieldTag,
              "rgba(0, 255, 197, 0.5)"
            )}
          </p>
          {data.aliases === null ? null : (
            <p className={cardStyles.akaTag}>
              <span style={{ fontWeight: 400 }}>aka: </span>
              <span style={{ fontWeight: 800, color: "#1CD0CF" }}>
                {renderTags(data.aliases, cardStyles.akaTag, "")}
              </span>
            </p>
          )}
        </div>
      </div>
      <Link href={data.slug} className={cardStyles.seeProfile}>
        see profile <Image src={arrowRight} alt={"forward pointing arrow"} />
      </Link>
    </>
  )
}

export default FeaturedArtist
