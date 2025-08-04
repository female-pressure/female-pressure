import React from "react"
import Link from "next/link"
import Image from "next/image"
import { Metadata } from "next"
import { getProjects } from "@/db/models/projectsModel"
import type Project from "../../interfaces/models/projects"
import styles from "./projects.module.scss"
import ScrollToTopOnMount from "../components/shared/ScrollToTopOnMount"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "projects",
}

const ProjectsPage = async () => {
  const projects: Project[] = await getProjects()

  return (
    <>
      <ScrollToTopOnMount />
      <h1>projects</h1>

      <div className={styles.cardStack}>
        {projects.map((project, index) => (
          <Link
            key={index}
            href={project.link}
            className={styles.cardWrapper}
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className={styles.imageColumn}>
              <Image
                src={`/projects-logos/${project.img}`}
                alt={project.project}
                className={styles.image}
                width={110}
                height={110}
              />
            </div>
            <div className={styles.textColumn}>
              <div className={styles.info}>
                <h3 className={styles.title}>{project.project}</h3>
                <p className={styles.years}>{project.year}</p>
              </div>

              <p className={styles.description}>{project.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </>
  )
}

export default ProjectsPage
