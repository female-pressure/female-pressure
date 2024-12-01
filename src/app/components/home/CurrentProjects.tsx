"use client"

import type Project from "../../../interfaces/models/projects"

import React from "react"
import { useState, FC } from "react"
import Link from "next/link"
import Image from "next/image"
import styles from "./home.module.scss"
import cardStyles from "./currentProjects.module.scss"
import HomeBoxHeader from "./HomeBoxHeader"

interface Props {
  data: Project[]
}

const ProjectComponent: FC<Props> = ({ data }) => {
  const [counter, setCounter] = useState(() =>
    Math.floor(Math.random() * data.length)
  )

  const incrementCounter = () => {
    setCounter((counter + 1) % data.length)
  }

  return (
    <>
      <HomeBoxHeader title="current project" onRefresh={incrementCounter} />
      <Link
        href={data[counter].link}
        target="_blank"
        rel="noopener noreferrer"
        className={cardStyles.cardWrapper}
      >
        <div className={cardStyles.imageColumn}>
          <Image
            src={`/projects-logos/${data[counter].img}`}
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
      </Link>
    </>
  )
}

export default ProjectComponent
