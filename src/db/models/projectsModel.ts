import { runQuery, runUpdateQuery } from "../db"
import type Project from "../../interfaces/models/projects"

export interface ProjectAdminRow {
  year_from: number
  year_to: number | null
  year: string
  project: string
  img: string
  link: string | null
  description: string
  current: boolean | null
}

export interface ProjectKey {
  year_from: number
  project: string
}

// Values written on insert/update. `year` is derived (see computeYear), not
// supplied by the caller.
export interface ProjectInsert {
  year_from: number
  year_to: number | null
  project: string
  img: string
  link: string | null
  description: string
  current: boolean | null
}

// mirrors the table's `year` DEFAULT expression: the column's default only fires
// on INSERT, so we set `year` explicitly on both insert and update to keep it in
// step with year_from / year_to.
const computeYear = (yearFrom: number, yearTo: number | null): string => {
  if (yearTo === null) {
    return `since ${yearFrom}`
  }
  if (yearFrom === yearTo) {
    return `${yearFrom}`
  }
  return `${yearFrom} - ${yearTo}`
}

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

const projectsAdminItems = async (): Promise<ProjectAdminRow[]> => {
  const query = `
    SELECT year_from
         , year_to
         , year
         , project
         , img
         , link
         , description
         , current
      FROM projects
  ORDER BY year_from DESC
         , project
  `
  return await runQuery(query)
}

const projectExists = async (
  yearFrom: number,
  project: string
): Promise<boolean> => {
  const rows = await runQuery<{ exists: boolean }>(
    `SELECT EXISTS (
       SELECT FROM projects WHERE year_from = $1 AND project = $2
     ) AS exists`,
    [yearFrom, project]
  )
  return rows[0]?.exists ?? false
}

const insertProject = async (item: ProjectInsert): Promise<void> => {
  await runUpdateQuery(
    `
INSERT INTO projects
  (year_from, year_to, year, project, img, link, description, current)
VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
    `,
    [
      item.year_from,
      item.year_to,
      computeYear(item.year_from, item.year_to),
      item.project,
      item.img,
      item.link,
      item.description,
      // the table's convention is true or null (not false)
      item.current ? true : null,
    ]
  )
}

const updateProject = async (
  original: ProjectKey,
  item: ProjectInsert
): Promise<boolean> => {
  const rowCount = await runUpdateQuery(
    `
UPDATE projects
   SET year_from = $1
     , year_to = $2
     , year = $3
     , project = $4
     , img = $5
     , link = $6
     , description = $7
     , current = $8
 WHERE year_from = $9 AND project = $10
    `,
    [
      item.year_from,
      item.year_to,
      computeYear(item.year_from, item.year_to),
      item.project,
      item.img,
      item.link,
      item.description,
      item.current ? true : null,
      original.year_from,
      original.project,
    ]
  )
  return rowCount === 1
}

const deleteProject = async (
  yearFrom: number,
  project: string
): Promise<boolean> => {
  const rowCount = await runUpdateQuery(
    `DELETE FROM projects WHERE year_from = $1 AND project = $2`,
    [yearFrom, project]
  )
  return rowCount === 1
}

export {
  getCurrentProjects,
  getProjects,
  projectsAdminItems,
  projectExists,
  insertProject,
  updateProject,
  deleteProject,
}
