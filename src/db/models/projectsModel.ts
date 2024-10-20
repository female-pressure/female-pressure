import { runQuery } from "../db"
import type Project from "../../interfaces/models/projects"

const getProjects = async (): Promise<Project[]> => {
  const query = `
      SELECT CASE COALESCE(year_to::text, '')
             WHEN '' THEN 'since ' || year_from
             WHEN year_from::text THEN year_from::text
             ELSE year_from || '-' || year_to END AS year
           , project
           , img
           , link
           , description
           , current
        FROM projects
    ORDER BY current ASC, year_from DESC
  `

  return await runQuery(query)
}

export { getProjects }
