import { runQuery, runUpdateQuery } from "../db"

// Both foreign keys are ON UPDATE CASCADE, so a rename reaches every member's
// selection and any child rows, and a statement trigger refreshes
// `fieldsgenres_v` after the writes below.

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

interface MusicGenre {
  name: string
  member_count: number
}

interface MusicGenreCategory {
  name: string
  genre_count: number
  // members who selected the bare category itself, e.g. plain "techno"
  member_count: number
  // distinct members across the category and all of its genres
  family_member_count: number
  genres: MusicGenre[]
}

type WorkFieldEntryKind = "category" | "field"

type MusicGenreEntryKind = "category" | "genre"

/**
 * The work-field catalog: categories with their fields, each field with its
 * member count, each category with its child count and distinct members.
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
 * The music-genre catalog: categories with their genres, each genre with its
 * member count, each category with its child count, the members who selected
 * the bare category [a work field category cannot be selected] and the distinct
 * members of the whole family.
 *
 * The family count groups on path[2], not parent: path[2] is the category for
 * the category row too, so it and its genres land in one bucket.
 */
const musicGenreCatalog = async (): Promise<MusicGenreCategory[]> => {
  const query = `
WITH entry_counts AS (
  SELECT name, COUNT(*)::int AS member_count
    FROM fieldsgenres_conn
   GROUP BY name
),
genre_rows AS (
  SELECT v.parent AS category,
         v.name   AS name,
         COALESCE(ec.member_count, 0) AS member_count
    FROM fieldsgenres_v v
    LEFT JOIN entry_counts ec ON ec.name = v.name
   WHERE v.path[1] = 'music genre'
     AND v.path[3] IS NOT NULL
),
family_members AS (
  SELECT v.path[2] AS category,
         COUNT(DISTINCT c.member_id)::int AS member_count
    FROM fieldsgenres_v v
    JOIN fieldsgenres_conn c ON c.name = v.name
   WHERE v.path[1] = 'music genre'
     AND v.path[2] IS NOT NULL
   GROUP BY v.path[2]
)
SELECT cat.name,
       COUNT(g.name)::int AS genre_count,
       COALESCE(cc.member_count, 0) AS member_count,
       COALESCE(fm.member_count, 0) AS family_member_count,
       COALESCE(
         json_agg(
           json_build_object('name', g.name, 'member_count', g.member_count)
           ORDER BY g.name
         ) FILTER (WHERE g.name IS NOT NULL),
         '[]'::json
       ) AS genres
  FROM fieldsgenres_v cat
  LEFT JOIN genre_rows g ON g.category = cat.name
  LEFT JOIN entry_counts cc ON cc.name = cat.name
  LEFT JOIN family_members fm ON fm.category = cat.name
 WHERE cat.path[1] = 'music genre'
   AND cat.path[2] IS NOT NULL
   AND cat.path[3] IS NULL
 GROUP BY cat.name, cc.member_count, fm.member_count
 ORDER BY cat.name
  `

  return await runQuery<MusicGenreCategory>(query)
}

/**
 * Does the name exist anywhere in the hierarchy? `name` is a single primary
 * key, so uniqueness is global across fields, genres and roots.
 */
const entryExists = async (name: string): Promise<boolean> => {
  const rows = await runQuery<{ exists: boolean }>(
    `SELECT EXISTS (SELECT FROM fieldsgenres WHERE name = $1) AS exists`,
    [name]
  )
  return rows[0]?.exists ?? false
}

/**
 * "category", "field", or null when the name is unknown, a root, or a music
 * genre — none of which this page may touch.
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

/**
 * "category", "genre", or null when the name is unknown, a root or a work
 * field.
 */
const musicGenreEntryKind = async (
  name: string
): Promise<MusicGenreEntryKind | null> => {
  const rows = await runQuery<{ is_genre: boolean }>(
    `SELECT (path[3] IS NOT NULL) AS is_genre
       FROM fieldsgenres_v
      WHERE name = $1
        AND path[1] = 'music genre'
        AND path[2] IS NOT NULL`,
    [name]
  )
  if (rows.length === 0) {
    return null
  }
  return rows[0].is_genre ? "genre" : "category"
}

/**
 * How many members selected this entry, a music genre category included.
 */
const entryMemberCount = async (name: string): Promise<number> => {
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
 * A music genre category is selectable as a genre of its own, unlike a work
 * field category.
 */
const insertGenreCategory = async (name: string): Promise<void> => {
  await runUpdateQuery(
    `INSERT INTO fieldsgenres (name, parent, connectable)
     VALUES ($1, 'music genre', true)`,
    [name]
  )
}

const insertGenre = async (name: string, parent: string): Promise<void> => {
  await runUpdateQuery(
    `INSERT INTO fieldsgenres (name, parent, connectable)
     VALUES ($1, $2, true)`,
    [name, parent]
  )
}

/**
 * Renames an entry; ON UPDATE CASCADE carries it to connections and children.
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

/** Re-parents an entry, i.e. moves a work field or a music genre to another category. */
const moveEntry = async (name: string, newParent: string): Promise<boolean> => {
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
  musicGenreCatalog,
  entryExists,
  workFieldEntryKind,
  musicGenreEntryKind,
  entryMemberCount,
  categoryChildCount,
  insertCategory,
  insertField,
  insertGenreCategory,
  insertGenre,
  renameEntry,
  moveEntry,
  deleteEntry,
}

export type { WorkFieldCategory, MusicGenreCategory }
