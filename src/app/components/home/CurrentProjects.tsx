"use client"

import React from "react"
import { useState, FC } from "react"
import Link from "next/link"
import Image from "next/image"
import styles from "../../home.module.scss"
import cardStyles from "../../projects/projects.module.scss"
import type Project from "../../../interfaces/models/projects"

interface ProjectComponentProps {
  data: Project[]
}

const ProjectComponent: FC<ProjectComponentProps> = ({ data }) => {
  const [counter, setCounter] = useState(0)

  console.log(data)

  const incrementCounter = () => {
    setCounter((prevCounter) => (prevCounter + 1) % data.length)
  }

  return (
    <div>
      <h3>
        current female:pressure project{" "}
        <span
          onClick={incrementCounter}
          style={{ float: "right", cursor: "pointer" }}
        >
          ↻
        </span>
      </h3>
      <div>
        <Link
          href={data[counter].link}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.cardWrapper}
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

            <p className={cardStyles.description}>
              {data[counter].description}
            </p>
          </div>
        </Link>
      </div>
    </div>
  )
}

export default ProjectComponent
