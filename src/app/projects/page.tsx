import React from "react"
import Link from "next/link"
import Image from "next/image"

import { getProjects } from "@/db/models/projectsModel"
import type Project from "../../interfaces/models/projects"
import styles from "./projects.module.scss"
import ScrollToTopOnMount from "../components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/app/components/shared/GenerateMetaData"

export const metadata: Metadata = GenerateMetaData({
  title: "projects",
  description:
    "the female:pressure network's special projects over the years, starting in 2005.",
})
export const dynamic = "force-dynamic"

// Utility function to detect external links
const isExternalLink = (url: string): boolean =>
  url.startsWith("http://") || url.startsWith("https://")

const ProjectsPage = async () => {
  const projects: Project[] = await getProjects()

  return (
    <>
      <ScrollToTopOnMount />
      <h1>projects</h1>

      <div className={styles.cardStack}>
        {projects.map((project, index) => {
          // Make sure link is treated as a string
          const link = String(project.link)
          const isExternal = isExternalLink(link)

          return (
            <Link
              key={index}
              href={project.link}
              className={styles.cardWrapper}
              {...(isExternal
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              <div className={styles.imageColumn}>
                <Image
                  src={`/project-logos/${project.img}`}
                  alt={project.project}
                  className={styles.image}
                  width={0}
                  height={0}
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
          )
        })}
      </div>
    </>
  )
}

export default ProjectsPage
