import { runQuery } from "../db"
import type Project from "../../interfaces/models/projects"

const getProjects = async (): Promise<Project[]> => {
    const query = `
    SELECT 
      year_from, 
      year_to, 
      project, 
      img, 
      link, 
      description, 
      current
    FROM projects
  `;
  
  return await runQuery(query)
}

export { getProjects }


