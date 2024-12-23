import { runQuery } from "../db"
import type Project from "../../interfaces/models/projects"

const getProjects = async (): Promise<Project[]> => {
  const query = `
select year, project, img, link, description, current::text
from projects
;
  `

  return await runQuery(query)
}

export { getProjects }
