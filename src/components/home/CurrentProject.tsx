"use client"

import type Project from "@/interfaces/models/projects"
import type { Route } from "next"
import classnames from "classnames"
import React, { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import HomeBoxHeader from "./HomeBoxHeader"
import AnimatedEye from "@/components/shared/AnimatedEye"
import { buildAssetUrl } from "@/lib/app"
import { ANIMATED_EYE_IMAGES } from "@/lib/projectImages"
import cardStyles from "./CurrentProject.module.scss"
import homeBoxStyles from "./HomeBox.module.scss"
import arrowRight from "../../../public/symbols/arrow-right.svg"

interface Props {
  data: Project[]
  initialIndex: number
}

const ProjectComponent = ({ data, initialIndex }: Props) => {
  const [counter, setCounter] = useState(initialIndex)
  const router = useRouter()

  const incrementCounter = () => {
    setCounter((counter + 1) % data.length)
  }

  const currentProject = data[counter]
  const isExternal = !(currentProject.link as string).startsWith("/")
  const handleWidgetClick = () =>
    isExternal
      ? window.open(currentProject.link, "_blank", "noopener,noreferrer")
      : router.push(currentProject.link as Route)

  return (
    <>
      <HomeBoxHeader title="current project" onClick={incrementCounter} />
      <div
        className={classnames(
          cardStyles.cardWrapper,
          homeBoxStyles.homeBoxContent
        )}
        onClick={handleWidgetClick}
        title={isExternal ? (currentProject.link as string) : undefined}
      >
        <div>
          {currentProject.img === ANIMATED_EYE_IMAGES.factsDots ? (
            <AnimatedEye className={cardStyles.image} />
          ) : currentProject.img === ANIMATED_EYE_IMAGES.diversityDots ? (
            <AnimatedEye mirrored className={cardStyles.image} />
          ) : (
            <Image
              src={buildAssetUrl(`images/project-logos/${currentProject.img}`)}
              alt={currentProject.project}
              className={cardStyles.image}
              width={110}
              height={110}
              unoptimized
              priority
            />
          )}
        </div>
        <div className={cardStyles.textColumn}>
          <div className={cardStyles.info}>
            <h3 className={cardStyles.title}>{data[counter].project}</h3>
            <p className={cardStyles.years}>{data[counter].year}</p>
          </div>
        </div>
        <div className={cardStyles.description}>
          <p>{data[counter].description}</p>
        </div>
      </div>
      {isExternal ? (
        <Link
          href={currentProject.link}
          className={homeBoxStyles.arrowLink}
          target="_blank"
          rel="noopener noreferrer"
          title={currentProject.link as string}
        >
          see project <Image src={arrowRight} alt="forward pointing arrow" />
        </Link>
      ) : (
        <Link href={currentProject.link} className={homeBoxStyles.arrowLink}>
          see project <Image src={arrowRight} alt="forward pointing arrow" />
        </Link>
      )}
    </>
  )
}

export default ProjectComponent
