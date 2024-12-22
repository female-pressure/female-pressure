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
  data: Artist[]
}

const FeaturedArtist = ({ data }: Props) => {
  const [counter, setCounter] = useState(0)

  const incrementCounter = () => {
    setCounter((counter + 1) % data.length)
  }

  if (!data.length) {
    return <p>No featured artists available.</p>
  }

  const currentArtist = data[counter] ?? {
    link: "",
    name: "",
    city: "",
    country: "",
    genres: [],
    field: [],
    aka: [],
  }

  const renderTags = (items: string[], className: string, bgColor: string) =>
    items.map((item, index) => (
      <React.Fragment key={index}>
        <span className={className} style={{ backgroundColor: bgColor }}>
          {item}
        </span>
        {index < items.length - 1 && <span>, </span>}
      </React.Fragment>
    ))

  return (
    <>
      <HomeBoxHeader
        title="randomly featured artist"
        onRefresh={incrementCounter}
      />
      <Link href={currentArtist.link} target="_blank" rel="noopener noreferrer">
        <div>
          <div className={cardStyles.artistInfo}>
            <h3 className={cardStyles.title}>{currentArtist.name}</h3>
            <p>
              {currentArtist.city} – {currentArtist.country}
            </p>
          </div>
          <div>
            <p className={cardStyles.artistName} style={{ marginTop: "-30px" }}>
              {renderTags(
                currentArtist.genres,
                cardStyles.genreTag,
                "rgba(0, 255, 253, 0.5);"
              )}{" "}
            </p>
            <p className={cardStyles.artistName}>
              {renderTags(
                currentArtist.field,
                cardStyles.fieldTag,
                "rgba(0, 255, 197,0.5)"
              )}{" "}
            </p>
            <p className={cardStyles.akaTag}>
              aka:{" "}
              <span style={{ color: "#1CD0CF" }}>
                {renderTags(currentArtist.aka, cardStyles.akaTag, "")}
              </span>
            </p>
          </div>
        </div>
        <Link href={currentArtist.link} className={cardStyles.seeProfile}>
          see profile <Image src={arrowRight} alt={"forward pointing arrow"} />
        </Link>
      </Link>
    </>
  )
}

export default FeaturedArtist
