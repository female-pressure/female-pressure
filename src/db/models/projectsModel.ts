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
  ORDER BY current ASC
         , year_from DESC
  `
  return await runQuery(query)
}

export { getCurrentProjects, getProjects }
