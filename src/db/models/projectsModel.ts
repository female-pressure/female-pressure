import { runQuery, runUpdateQuery } from "../db"
import { rowVersionSql, type SaveOutcome } from "../rowVersion"
import type Project from "@/interfaces/models/projects"
import { webLinkForStorage } from "@/lib/webLinkForStorage"

interface ProjectAdminRow {
  year_from: number
  year_to: number | null
  // nullable in the table, but computed by its default and never written by
  // insertProject, so a row always has one
  year: string
  project: string
  img: string
  link: string | null
  description: string
  current: boolean | null
  // the row's version [see src/db/rowVersion.ts]
  version: string
}

interface ProjectKey {
  year_from: number
  project: string
}

interface ProjectInsert {
  year_from: number
  year_to: number | null
  project: string
  img: string
  link: string | null
  description: string
  current: boolean | null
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
         , ${rowVersionSql("pj")} AS version
      FROM projects pj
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

// projects.link is text, not the link domain: projects_link_check accepts an
// internal path as typed, and only sends a value starting with http through
// check_cast(link, 'link'). so only that half is decoded.
const projectLink = (link: string | null) =>
  link && /^https?:/i.test(link) ? webLinkForStorage(link) : link

const insertProject = async (item: ProjectInsert): Promise<void> => {
  await runUpdateQuery(
    `
INSERT INTO projects
  (year_from, year_to, project, img, link, description, current)
VALUES ($1, $2, $3, $4, $5, $6, $7)
    `,
    [
      item.year_from,
      item.year_to,
      item.project,
      item.img,
      projectLink(item.link),
      item.description,
      // the table's convention is true or null (not false)
      item.current ? true : null,
    ]
  )
}

const updateProject = async (
  original: ProjectKey,
  item: ProjectInsert,
  version: string
): Promise<SaveOutcome> => {
  const rowCount = await runUpdateQuery(
    `
UPDATE projects pj
   SET year_from = $1
     , year_to = $2
     , project = $3
     , img = $4
     , link = $5
     , description = $6
     , current = $7
 WHERE year_from = $8 AND project = $9
   AND ${rowVersionSql("pj")} = $10
    `,
    [
      item.year_from,
      item.year_to,
      item.project,
      item.img,
      projectLink(item.link),
      item.description,
      item.current ? true : null,
      original.year_from,
      original.project,
      version,
    ]
  )
  if (rowCount === 1) {
    return "saved"
  }
  return (await projectExists(original.year_from, original.project))
    ? "changed"
    : "gone"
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

export type { ProjectAdminRow, ProjectKey }
