"use server"

import React from "react"
import Link from "next/link"
import { getProjects } from "@/db/models/projectsModel"
import type Project from "../../interfaces/models/projects"
import styles from "./projects.module.scss"

const ProjectsPage = async () => {
  const projects: Project[] = await getProjects()

  console.log("projects", projects)

  return (
    <>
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
            <img src={`/projects-logos/${project.img}`} alt={project.project} />
            <div>
              <h3>{project.project}</h3>
              <p className={styles.years}>
                {project.year_from} - {project.year_to}
              </p>
              <p className={styles.projectDescription}>{project.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </>
  )
}

export default ProjectsPage
