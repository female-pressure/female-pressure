import { runQuery, runUpdateQuery } from "../db"
import { rowVersionSql, type SaveOutcome } from "../rowVersion"
import type { Category } from "@/interfaces/models/links"
import { webLinkForStorage } from "@/lib/webLinkForStorage"

interface AdminLink {
  category: string
  cat_title: string
  link_name: string
  link: string
  language: string
  // the row's version [see src/db/rowVersion.ts]
  version: string
}

interface LinkKey {
  category: string
  link_name: string
}

interface LinkInsert {
  category: string
  link_name: string
  link: string
  language: string
}

interface CategoryItem {
  category: string
  cat_title: string
}

interface CategoryWithCount {
  category: string
  cat_title: string
  link_count: number
}

const linkPageItems = async (): Promise<Category[]> => {
  const query = `
SELECT
    c.cat_title AS cat_title,
    json_agg(
      json_build_object(
        'link_name', l.link_name,
        'link', l.link,
        'language', l.language
      )
      ORDER BY l.link_name
    ) AS links
  FROM links l
  JOIN categories c ON l.category = c.category
  GROUP BY c.cat_title
  ORDER BY c.cat_title
    `

  return await runQuery<Category>(query)
}

const linksAdminItems = async (): Promise<AdminLink[]> => {
  const query = `
SELECT l.category, c.cat_title, l.link_name, l.link, l.language,
       ${rowVersionSql("l")} AS version
  FROM links l
  JOIN categories c ON c.category = l.category
  ORDER BY c.cat_title, l.link_name
  `

  return await runQuery<AdminLink>(query)
}

const categoryItems = async (): Promise<CategoryItem[]> => {
  const query = `
SELECT category, cat_title
  FROM categories
  ORDER BY cat_title
  `

  return await runQuery(query)
}

const linkExists = async (
  category: string,
  linkName: string
): Promise<boolean> => {
  const rows = await runQuery<{ exists: boolean }>(
    `SELECT EXISTS (
       SELECT FROM links WHERE category = $1 AND link_name = $2
     ) AS exists`,
    [category, linkName]
  )
  return rows[0]?.exists ?? false
}

const insertLink = async (item: LinkInsert): Promise<void> => {
  await runUpdateQuery(
    `INSERT INTO links (category, link_name, link, language)
     VALUES ($1, $2, $3, $4)`,
    [item.category, item.link_name, webLinkForStorage(item.link), item.language]
  )
}

const updateLink = async (
  original: LinkKey,
  item: LinkInsert,
  version: string
): Promise<SaveOutcome> => {
  const rowCount = await runUpdateQuery(
    `UPDATE links l
     SET category = $1, link_name = $2, link = $3, language = $4
     WHERE category = $5 AND link_name = $6
       AND ${rowVersionSql("l")} = $7`,
    [
      item.category,
      item.link_name,
      webLinkForStorage(item.link),
      item.language,
      original.category,
      original.link_name,
      version,
    ]
  )
  if (rowCount === 1) {
    return "saved"
  }
  return (await linkExists(original.category, original.link_name))
    ? "changed"
    : "gone"
}

const deleteLink = async (
  category: string,
  linkName: string
): Promise<boolean> => {
  const rowCount = await runUpdateQuery(
    `DELETE FROM links WHERE category = $1 AND link_name = $2`,
    [category, linkName]
  )
  return rowCount === 1
}

const categoryExists = async (category: string): Promise<boolean> => {
  const rows = await runQuery<{ exists: boolean }>(
    `SELECT EXISTS (SELECT FROM categories WHERE category = $1) AS exists`,
    [category]
  )
  return rows[0]?.exists ?? false
}

const insertCategory = async (
  category: string,
  catTitle: string
): Promise<void> => {
  await runUpdateQuery(
    `INSERT INTO categories (category, cat_title) VALUES ($1, $2)`,
    [category, catTitle]
  )
}

const updateCategory = async (
  category: string,
  catTitle: string
): Promise<boolean> => {
  const rowCount = await runUpdateQuery(
    `UPDATE categories SET cat_title = $1 WHERE category = $2`,
    [catTitle, category]
  )
  return rowCount === 1
}

const categoryItemsWithCounts = async (): Promise<CategoryWithCount[]> => {
  const query = `
SELECT c.category, c.cat_title, COUNT(l.link_name)::int AS link_count
  FROM categories c
  LEFT JOIN links l ON l.category = c.category
  GROUP BY c.category, c.cat_title
  ORDER BY c.cat_title
  `

  return await runQuery(query)
}

const categoryHasLinks = async (category: string): Promise<boolean> => {
  const rows = await runQuery<{ exists: boolean }>(
    `SELECT EXISTS (SELECT FROM links WHERE category = $1) AS exists`,
    [category]
  )
  return rows[0]?.exists ?? false
}

const deleteCategory = async (category: string): Promise<boolean> => {
  const rowCount = await runUpdateQuery(
    `DELETE FROM categories WHERE category = $1`,
    [category]
  )
  return rowCount === 1
}

export {
  linkPageItems,
  linksAdminItems,
  categoryItems,
  linkExists,
  insertLink,
  updateLink,
  deleteLink,
  categoryExists,
  insertCategory,
  updateCategory,
  categoryItemsWithCounts,
  categoryHasLinks,
  deleteCategory,
}

export type { AdminLink, CategoryWithCount, LinkKey }
