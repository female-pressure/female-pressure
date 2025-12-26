#!/usr/bin/env node
/* eslint-disable no-console */

/**
 * Export PostgreSQL database objects from fp_admin schema to individual files.
 * Exports: functions, procedures, triggers, views, materialized views, and enums.
 *
 * Uses environment variables for database connection (PGHOST, PGUSER, PGDATABASE, PGOPTIONS)
 * and .pgpass for password authentication.
 *
 * Usage: node scripts/export-db-functions.js
 */

import pg from "pg"
import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"

const { Pool } = pg
const __dirname = path.dirname(fileURLToPath(import.meta.url))

const OUTPUT_DIR = path.join(__dirname, "..", "db-source")

/**
 * Write content to a file with LF line endings
 */
function writeFile(filename, content) {
  const filepath = path.join(OUTPUT_DIR, filename)
  const normalizedContent = content.replace(/\r\n/g, "\n")
  fs.writeFileSync(filepath, normalizedContent)
  console.log(`Exported: ${filename}`)
}

/**
 * Format a description as SQL comments (handles multi-line)
 */
function formatDescription(description) {
  if (!description) return ""
  return (
    description
      .split("\n")
      .map((line) => `-- ${line}`)
      .join("\n") + "\n"
  )
}

async function exportAll() {
  const pool = new Pool()
  let totalExported = 0

  try {
    // Ensure output directory exists and is empty
    if (fs.existsSync(OUTPUT_DIR)) {
      for (const file of fs.readdirSync(OUTPUT_DIR)) {
        if (file.endsWith(".sql")) {
          fs.unlinkSync(path.join(OUTPUT_DIR, file))
        }
      }
    } else {
      fs.mkdirSync(OUTPUT_DIR, { recursive: true })
    }

    // ===================
    // Functions & Procedures
    // ===================
    const funcQuery = `
      SELECT
        p.proname AS name,
        pg_get_functiondef(p.oid) AS definition,
        pg_get_function_identity_arguments(p.oid) AS args,
        CASE p.prokind
          WHEN 'f' THEN 'function'
          WHEN 'p' THEN 'procedure'
        END AS kind,
        d.description
      FROM pg_proc p
      JOIN pg_namespace n ON p.pronamespace = n.oid
      LEFT JOIN pg_description d ON d.objoid = p.oid AND d.classoid = 'pg_proc'::regclass
      WHERE n.nspname = 'fp_admin'
        AND p.prokind IN ('f', 'p')
        AND NOT EXISTS (
          SELECT 1 FROM pg_depend dep
          JOIN pg_extension e ON dep.refobjid = e.oid
          WHERE dep.objid = p.oid AND dep.deptype = 'e'
        )
      ORDER BY p.prokind, p.proname
    `
    const funcResult = await pool.query(funcQuery)
    const functionCounts = {}

    for (const row of funcResult.rows) {
      const { name, definition, args, kind, description } = row

      // Handle overloaded functions
      if (functionCounts[name] === undefined) {
        functionCounts[name] = 0
      } else {
        functionCounts[name]++
      }

      const prefix = kind === "function" ? "f_" : "p_"
      const suffix = functionCounts[name] > 0 ? `_${functionCounts[name]}` : ""
      const filename = `${prefix}${name}${suffix}.sql`
      const kindLabel = kind.charAt(0).toUpperCase() + kind.slice(1)
      const descComment = formatDescription(description)

      writeFile(
        filename,
        `-- ${kindLabel}: fp_admin.${name}(${args})\n${descComment}\n${definition}\n`
      )
      totalExported++
    }

    // ===================
    // Triggers
    // ===================
    const triggerQuery = `
      SELECT
        t.tgname AS name,
        c.relname AS table_name,
        pg_get_triggerdef(t.oid, true) AS definition,
        d.description
      FROM pg_trigger t
      JOIN pg_class c ON t.tgrelid = c.oid
      JOIN pg_namespace n ON c.relnamespace = n.oid
      LEFT JOIN pg_description d ON d.objoid = t.oid AND d.classoid = 'pg_trigger'::regclass
      WHERE n.nspname = 'fp_admin'
        AND NOT t.tgisinternal
      ORDER BY t.tgname, c.relname
    `
    const triggerResult = await pool.query(triggerQuery)
    const triggerCounts = {}

    for (const row of triggerResult.rows) {
      const { name, table_name, definition, description } = row

      // Handle triggers with same name on different tables
      const key = name
      if (triggerCounts[key] === undefined) {
        triggerCounts[key] = 0
      } else {
        triggerCounts[key]++
      }

      const suffix = triggerCounts[key] > 0 ? `_${triggerCounts[key]}` : ""
      const filename = `t_${name}${suffix}.sql`
      const descComment = formatDescription(description)

      writeFile(
        filename,
        `-- Trigger: ${name} on fp_admin.${table_name}\n${descComment}\n${definition};\n`
      )
      totalExported++
    }

    // ===================
    // Views
    // ===================
    const viewQuery = `
      SELECT
        c.relname AS name,
        pg_get_viewdef(c.oid, true) AS definition,
        d.description
      FROM pg_class c
      JOIN pg_namespace n ON c.relnamespace = n.oid
      LEFT JOIN pg_description d ON d.objoid = c.oid AND d.objsubid = 0
      WHERE n.nspname = 'fp_admin'
        AND c.relkind = 'v'
      ORDER BY c.relname
    `
    const viewResult = await pool.query(viewQuery)

    for (const row of viewResult.rows) {
      const { name, definition, description } = row
      const filename = `v_${name}.sql`
      const descComment = formatDescription(description)

      writeFile(
        filename,
        `-- View: fp_admin.${name}\n${descComment}\nCREATE OR REPLACE VIEW fp_admin.${name} AS\n${definition}\n`
      )
      totalExported++
    }

    // ===================
    // Materialized Views
    // ===================
    const matviewQuery = `
      SELECT
        c.relname AS name,
        pg_get_viewdef(c.oid, true) AS definition,
        d.description
      FROM pg_class c
      JOIN pg_namespace n ON c.relnamespace = n.oid
      LEFT JOIN pg_description d ON d.objoid = c.oid AND d.objsubid = 0
      WHERE n.nspname = 'fp_admin'
        AND c.relkind = 'm'
      ORDER BY c.relname
    `
    const matviewResult = await pool.query(matviewQuery)

    for (const row of matviewResult.rows) {
      const { name, definition, description } = row
      const filename = `mv_${name}.sql`
      const descComment = formatDescription(description)

      writeFile(
        filename,
        `-- Materialized View: fp_admin.${name}\n${descComment}\nCREATE MATERIALIZED VIEW fp_admin.${name} AS\n${definition}\n`
      )
      totalExported++
    }

    // ===================
    // Enums
    // ===================
    const enumQuery = `
      SELECT
        t.typname AS name,
        string_agg(quote_literal(e.enumlabel), E',\\n  ' ORDER BY e.enumsortorder) AS values_str,
        d.description
      FROM pg_type t
      JOIN pg_namespace n ON t.typnamespace = n.oid
      JOIN pg_enum e ON t.oid = e.enumtypid
      LEFT JOIN pg_description d ON d.objoid = t.oid AND d.classoid = 'pg_type'::regclass
      WHERE n.nspname = 'fp_admin'
        AND t.typtype = 'e'
      GROUP BY t.typname, d.description
      ORDER BY t.typname
    `
    const enumResult = await pool.query(enumQuery)

    for (const row of enumResult.rows) {
      const { name, values_str, description } = row
      const filename = `e_${name}.sql`
      const descComment = formatDescription(description)

      writeFile(
        filename,
        `-- Enum: fp_admin.${name}\n${descComment}\nCREATE TYPE fp_admin.${name} AS ENUM (\n  ${values_str}\n);\n`
      )
      totalExported++
    }

    console.log(`\nExported ${totalExported} objects to ${OUTPUT_DIR}`)
  } catch (error) {
    console.error("Error exporting:", error.message)
    process.exitCode = 1
  } finally {
    await pool.end()
  }
}

exportAll()
