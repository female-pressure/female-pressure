import { connection } from "next/server"
import React from "react"
import Link from "next/link"
import Image from "next/image"

import { getProjects } from "@/db/models/projectsModel"
import type Project from "../../interfaces/models/projects"
import AnimatedEye from "@/components/shared/AnimatedEye"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"

import styles from "./projects.module.scss"

export const metadata: Metadata = GenerateMetaData({
  title: "projects",
  description:
    "the female:pressure network's special projects over the years, starting in 2005.",
})

const AnimatedEyeImages = {
  FactsDots: "2013-FACTS-dots.gif",
  DiversityDots: "2013-FACTS-press_release-dots.gif",
}

const isExternalLink = (url: string): boolean =>
  url.startsWith("http://") || url.startsWith("https://")

const ProjectsPage = async () => {
  await connection()
  const projects: Project[] = await getProjects()

  return (
    <>
      <ScrollToTopOnMount />
      <h1>projects</h1>

      <div className={styles.cardStack}>
        {projects.map((project, index) => {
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
                {project.img === AnimatedEyeImages.FactsDots ? (
                  <AnimatedEye className={styles.image} />
                ) : project.img === AnimatedEyeImages.DiversityDots ? (
                  <AnimatedEye mirrored className={styles.image} />
                ) : (
                  <Image
                    src={`/project-logos/${project.img}`}
                    alt={project.project}
                    className={`${styles.image} ${
                      project.img === "2009-japan.svg" ? styles.japanImage : ""
                    }`}
                    width={0}
                    height={0}
                    priority={index === 0}
                  />
                )}
              </div>

              <div className={styles.textColumn}>
                <div className={styles.info}>
                  <h3
                    className={`${styles.title} ${
                      project.project
                        .toLowerCase()
                        .includes("die vorspielservice")
                        ? styles.hyphenate
                        : ""
                    }`}
                  >
                    {project.project.toLowerCase() === "die vorspielservice"
                      ? "die vorspiel\u00ADservice"
                      : project.project}
                  </h3>
                  <p className={styles.years}>{project.year}</p>
                </div>
              </div>
              <div
                className={`${styles.description} ${
                  project.project === "japan tour" ? styles.extraPull : ""
                }`}
              >
                <p>{project.description}</p>
              </div>
            </Link>
          )
        })}
      </div>
    </>
  )
}

// MIGRATED: Was export const dynamic = 'force-dynamic' (incompatible with Cache Components)
// Now using await connection() to opt into dynamic rendering
export default ProjectsPage
