import { connection } from "next/server"
import React from "react"
import Link from "next/link"
import Image from "next/image"

import { getProjects } from "@/db/models/projectsModel"
import { buildAssetUrl } from "@/lib/app"
import { ANIMATED_EYE_IMAGES, JAPAN_LOGO } from "@/lib/projectImages"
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
              <div>
                {project.img === ANIMATED_EYE_IMAGES.factsDots ? (
                  <AnimatedEye className={styles.image} />
                ) : project.img === ANIMATED_EYE_IMAGES.diversityDots ? (
                  <AnimatedEye mirrored className={styles.image} />
                ) : (
                  <Image
                    src={buildAssetUrl(`images/project-logos/${project.img}`)}
                    alt={project.project}
                    className={`${styles.image} ${
                      project.img === JAPAN_LOGO ? styles.japanImage : ""
                    }`}
                    width={0}
                    height={0}
                    unoptimized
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
