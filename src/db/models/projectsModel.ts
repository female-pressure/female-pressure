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
            ORDER BY current DESC, year_from DESC
        `;
  
  return await runQuery(query)
}

export { getProjects }


