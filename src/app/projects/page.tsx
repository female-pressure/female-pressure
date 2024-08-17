import React from "react"
import Link from "next/link"
import Image from "next/image"
import { getProjects } from "@/db/models/projectsModel"
import type Project from "../../interfaces/models/projects"
import styles from "./projects.module.scss"

export const dynamic = "force-dynamic"

const ProjectsPage = async () => {
  const projects: Project[] = await getProjects()

  return (
    <section>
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
            <Image
              src={`/projects-logos/${project.img}`}
              alt={project.project}
              width={110}
              height={110}
            />
            <div>
              <h4>{project.project}</h4>
              <p className={styles.years}>{project.year}</p>
              <p className={styles.projectDescription}>{project.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default ProjectsPage
