import { runQuery, runUpdateQuery } from "../db"

// Work fields and music genres share the single hierarchy table `fieldsgenres`
// (PK: name). The work-field subtree lives under the `work field` root, so every
// read here filters on `path[1] = 'work field'` via the materialized view
// `fieldsgenres_v`. Levels: path[1] = 'work field' (root), path[2] = category,
// path[3] = individual work field (leaf). `connectable` is false for the root
// and categories, true for leaves; we set it accordingly on insert but never
// expose it. Both foreign keys (fieldsgenres_conn.name and the self-referencing
// parent) are ON UPDATE CASCADE, so renaming a name propagates automatically to
// every member's saved selection and to any child rows.

interface WorkField {
  name: string
  member_count: number
}

interface WorkFieldCategory {
  name: string
  field_count: number
  member_count: number
  fields: WorkField[]
}

type WorkFieldEntryKind = "category" | "field"

/**
 * The full work-field catalog: every category with its leaf fields. Each field
 * carries the number of members who selected it; each category carries its
 * child-field count and the number of distinct members across all its fields.
 */
const workFieldCatalog = async (): Promise<WorkFieldCategory[]> => {
  const query = `
WITH field_counts AS (
  SELECT name, COUNT(*)::int AS member_count
    FROM fieldsgenres_conn
   GROUP BY name
),
fields AS (
  SELECT v.parent AS category,
         v.name   AS name,
         COALESCE(fc.member_count, 0) AS member_count
    FROM fieldsgenres_v v
    LEFT JOIN field_counts fc ON fc.name = v.name
   WHERE v.path[1] = 'work field'
     AND v.path[3] IS NOT NULL
),
category_members AS (
  SELECT v.parent AS category,
         COUNT(DISTINCT c.member_id)::int AS member_count
    FROM fieldsgenres_v v
    JOIN fieldsgenres_conn c ON c.name = v.name
   WHERE v.path[1] = 'work field'
     AND v.path[3] IS NOT NULL
   GROUP BY v.parent
)
SELECT cat.name,
       COUNT(f.name)::int AS field_count,
       COALESCE(cm.member_count, 0) AS member_count,
       COALESCE(
         json_agg(
           json_build_object('name', f.name, 'member_count', f.member_count)
           ORDER BY f.name
         ) FILTER (WHERE f.name IS NOT NULL),
         '[]'::json
       ) AS fields
  FROM fieldsgenres_v cat
  LEFT JOIN fields f ON f.category = cat.name
  LEFT JOIN category_members cm ON cm.category = cat.name
 WHERE cat.path[1] = 'work field'
   AND cat.path[2] IS NOT NULL
   AND cat.path[3] IS NULL
 GROUP BY cat.name, cm.member_count
 ORDER BY cat.name
  `

  return await runQuery<WorkFieldCategory>(query)
}

/**
 * Does a name already exist anywhere in the shared hierarchy? Uniqueness is
 * global across work fields, music genres and their roots because `name` is a
 * single primary key.
 */
const entryExists = async (name: string): Promise<boolean> => {
  const rows = await runQuery<{ exists: boolean }>(
    `SELECT EXISTS (SELECT FROM fieldsgenres WHERE name = $1) AS exists`,
    [name]
  )
  return rows[0]?.exists ?? false
}

/**
 * Classifies a name within the work-field subtree: "category", "field", or null
 * if the name is unknown, a root, or belongs to the music-genre subtree (i.e.
 * not something this page is allowed to touch).
 */
const workFieldEntryKind = async (
  name: string
): Promise<WorkFieldEntryKind | null> => {
  const rows = await runQuery<{ is_field: boolean }>(
    `SELECT (path[3] IS NOT NULL) AS is_field
       FROM fieldsgenres_v
      WHERE name = $1
        AND path[1] = 'work field'
        AND path[2] IS NOT NULL`,
    [name]
  )
  if (rows.length === 0) {
    return null
  }
  return rows[0].is_field ? "field" : "category"
}

const fieldMemberCount = async (name: string): Promise<number> => {
  const rows = await runQuery<{ count: number }>(
    `SELECT COUNT(*)::int AS count FROM fieldsgenres_conn WHERE name = $1`,
    [name]
  )
  return rows[0]?.count ?? 0
}

const categoryChildCount = async (name: string): Promise<number> => {
  const rows = await runQuery<{ count: number }>(
    `SELECT COUNT(*)::int AS count FROM fieldsgenres WHERE parent = $1`,
    [name]
  )
  return rows[0]?.count ?? 0
}

const insertCategory = async (name: string): Promise<void> => {
  await runUpdateQuery(
    `INSERT INTO fieldsgenres (name, parent, connectable)
     VALUES ($1, 'work field', false)`,
    [name]
  )
}

const insertField = async (name: string, parent: string): Promise<void> => {
  await runUpdateQuery(
    `INSERT INTO fieldsgenres (name, parent, connectable)
     VALUES ($1, $2, true)`,
    [name, parent]
  )
}

/**
 * Renames an entry. The ON UPDATE CASCADE foreign keys carry the new name
 * through to every member connection and to any child rows automatically.
 */
const renameEntry = async (
  oldName: string,
  newName: string
): Promise<boolean> => {
  const rowCount = await runUpdateQuery(
    `UPDATE fieldsgenres SET name = $1 WHERE name = $2`,
    [newName, oldName]
  )
  return rowCount === 1
}

const moveField = async (name: string, newParent: string): Promise<boolean> => {
  const rowCount = await runUpdateQuery(
    `UPDATE fieldsgenres SET parent = $1 WHERE name = $2`,
    [newParent, name]
  )
  return rowCount === 1
}

const deleteEntry = async (name: string): Promise<boolean> => {
  const rowCount = await runUpdateQuery(
    `DELETE FROM fieldsgenres WHERE name = $1`,
    [name]
  )
  return rowCount === 1
}

export {
  workFieldCatalog,
  entryExists,
  workFieldEntryKind,
  fieldMemberCount,
  categoryChildCount,
  insertCategory,
  insertField,
  renameEntry,
  moveField,
  deleteEntry,
}

export type { WorkField, WorkFieldCategory, WorkFieldEntryKind }
