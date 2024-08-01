"use server"

import React from "react"
import { getProjects } from "@/db/models/projectsModel"
import type Project from "../../interfaces/models/projects"

const ProjectsPage = async () => {
  const projects: Project[] = await getProjects()

  console.log("projects",projects);
  

  return (
<div>
        {projects.map((project, index) => (
          <div key={index}>
            <h2>{project.project}</h2>
            <p>{project.year_from} - {project.year_to}</p>
            <p>{project.description}</p>
            <img src={project.img} alt={project.project} />
            <a href={project.link} target="_blank" rel="noopener noreferrer">View Project</a>
            <p>{project.current ? 'Current' : 'Past'}</p>
          </div>
        ))}
      </div>
  )
}

export default ProjectsPage