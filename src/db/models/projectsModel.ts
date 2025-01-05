import { runQuery } from "../db"
import type Project from "../../interfaces/models/projects"

const getCurrentProjects = async (): Promise<Project[]> => {
  const query = `
    SELECT year
         , project
         , img
         , link
         , description
      FROM projects
     WHERE current = true
  `

  return await runQuery(query)
}

const getProjects = async (): Promise<Project[]> => {
  const query = `
    SELECT year
         , project
         , img
         , link
         , description
      FROM projects
  `

  return await runQuery(query)
}

export { getCurrentProjects, getProjects }
