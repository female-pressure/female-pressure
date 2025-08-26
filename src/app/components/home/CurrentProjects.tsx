"use client"

import type Project from "../../../interfaces/models/projects"
import type { Route } from "next"
import classnames from "classnames"
import React, { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import HomeBoxHeader from "./HomeBoxHeader"
import cardStyles from "./currentProjects.module.scss"
import homeBoxstyles from "./HomeBox.module.scss"
import arrowRight from "../../../../public/symbols/arrow-right.svg"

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
  const isExternal = !(currentProject.link as string).includes(
    "femalepressure.net"
  )
  const handleWidgetClick = () =>
    isExternal
      ? window.open(currentProject.link, "_blank")
      : router.push(currentProject.link as Route)

  return (
    <>
      <HomeBoxHeader title="current project" onClick={incrementCounter} />
      <div
        className={classnames(
          cardStyles.cardWrapper,
          homeBoxstyles.homeBoxContent
        )}
        onClick={handleWidgetClick}
      >
        <div className={cardStyles.imageColumn}>
          <Image
            src={`/project-logos/${data[counter].img}`}
            alt={data[counter].project}
            className={cardStyles.image}
            width={110}
            height={110}
          />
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
          className={homeBoxstyles.arrowLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          see project <Image src={arrowRight} alt="forward pointing arrow" />
        </Link>
      ) : (
        <Link href={currentProject.link} className={homeBoxstyles.arrowLink}>
          see project <Image src={arrowRight} alt="forward pointing arrow" />
        </Link>
      )}
    </>
  )
}

export default ProjectComponent
