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
        END AS kind
      FROM pg_proc p
      JOIN pg_namespace n ON p.pronamespace = n.oid
      WHERE n.nspname = 'fp_admin'
        AND p.prokind IN ('f', 'p')
        AND NOT EXISTS (
          SELECT 1 FROM pg_depend d
          JOIN pg_extension e ON d.refobjid = e.oid
          WHERE d.objid = p.oid AND d.deptype = 'e'
        )
      ORDER BY p.prokind, p.proname
    `
    const funcResult = await pool.query(funcQuery)
    const functionCounts = {}

    for (const row of funcResult.rows) {
      const { name, definition, args, kind } = row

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

      writeFile(filename, `-- ${kindLabel}: fp_admin.${name}(${args})\n\n${definition}\n`)
      totalExported++
    }

    // ===================
    // Triggers
    // ===================
    const triggerQuery = `
      SELECT
        t.tgname AS name,
        c.relname AS table_name,
        pg_get_triggerdef(t.oid, true) AS definition
      FROM pg_trigger t
      JOIN pg_class c ON t.tgrelid = c.oid
      JOIN pg_namespace n ON c.relnamespace = n.oid
      WHERE n.nspname = 'fp_admin'
        AND NOT t.tgisinternal
      ORDER BY t.tgname, c.relname
    `
    const triggerResult = await pool.query(triggerQuery)
    const triggerCounts = {}

    for (const row of triggerResult.rows) {
      const { name, table_name, definition } = row

      // Handle triggers with same name on different tables
      const key = name
      if (triggerCounts[key] === undefined) {
        triggerCounts[key] = 0
      } else {
        triggerCounts[key]++
      }

      const suffix = triggerCounts[key] > 0 ? `_${triggerCounts[key]}` : ""
      const filename = `t_${name}${suffix}.sql`

      writeFile(
        filename,
        `-- Trigger: ${name} on fp_admin.${table_name}\n\n${definition};\n`
      )
      totalExported++
    }

    // ===================
    // Views
    // ===================
    const viewQuery = `
      SELECT
        viewname AS name,
        definition
      FROM pg_views
      WHERE schemaname = 'fp_admin'
      ORDER BY viewname
    `
    const viewResult = await pool.query(viewQuery)

    for (const row of viewResult.rows) {
      const { name, definition } = row
      const filename = `v_${name}.sql`

      writeFile(
        filename,
        `-- View: fp_admin.${name}\n\nCREATE OR REPLACE VIEW fp_admin.${name} AS\n${definition}\n`
      )
      totalExported++
    }

    // ===================
    // Materialized Views
    // ===================
    const matviewQuery = `
      SELECT
        matviewname AS name,
        definition
      FROM pg_matviews
      WHERE schemaname = 'fp_admin'
      ORDER BY matviewname
    `
    const matviewResult = await pool.query(matviewQuery)

    for (const row of matviewResult.rows) {
      const { name, definition } = row
      const filename = `mv_${name}.sql`

      writeFile(
        filename,
        `-- Materialized View: fp_admin.${name}\n\nCREATE MATERIALIZED VIEW fp_admin.${name} AS\n${definition}\n`
      )
      totalExported++
    }

    // ===================
    // Enums
    // ===================
    const enumQuery = `
      SELECT
        t.typname AS name,
        string_agg(quote_literal(e.enumlabel), E',\\n  ' ORDER BY e.enumsortorder) AS values_str
      FROM pg_type t
      JOIN pg_namespace n ON t.typnamespace = n.oid
      JOIN pg_enum e ON t.oid = e.enumtypid
      WHERE n.nspname = 'fp_admin'
        AND t.typtype = 'e'
      GROUP BY t.typname
      ORDER BY t.typname
    `
    const enumResult = await pool.query(enumQuery)

    for (const row of enumResult.rows) {
      const { name, values_str } = row
      const filename = `e_${name}.sql`

      writeFile(
        filename,
        `-- Enum: fp_admin.${name}\n\nCREATE TYPE fp_admin.${name} AS ENUM (\n  ${values_str}\n);\n`
      )
      totalExported++
    }

    console.log(`\nExported ${totalExported} objects to ${OUTPUT_DIR}`)
  } catch (error) {
    console.error("Error exporting:", error.message)
    process.exit(1)
  } finally {
    await pool.end()
  }
}

exportAll()
