#!/usr/bin/env node
/* eslint-disable no-console */

/**
 * Export PostgreSQL database objects from fp_admin schema to individual files.
 * Exports: functions, procedures, triggers, views, materialized views, enums,
 * domains, sequences and tables.
 *
 * The exported files name objects as fp_admin.<name> but leave type references
 * unqualified, so they assume fp_admin is in the search_path (as PGOPTIONS sets
 * it for every connection here). That is why they differ from a pg_dump, which
 * blanks the search_path and therefore has to qualify everything.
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
const TABLES_DIR = path.join(OUTPUT_DIR, "tables")

/**
 * Write content to a file with LF line endings
 */
function writeFile(filename, content, subdir = null) {
  const dir = subdir ? path.join(OUTPUT_DIR, subdir) : OUTPUT_DIR
  const filepath = path.join(dir, filename)
  const normalizedContent = content.replace(/\r\n/g, "\n")
  fs.writeFileSync(filepath, normalizedContent)
  const displayPath = subdir ? `${subdir}/${filename}` : filename
  console.log(`Exported: ${displayPath}`)
}

/**
 * Format a description as SQL comments (handles multi-line)
 */
function formatDescription(description) {
  if (!description) {
    return ""
  }
  return (
    description
      .split("\n")
      .map((line) => `-- ${line}`)
      .join("\n") + "\n"
  )
}

/**
 * Escape a string for use as a SQL literal
 */
function escapeLiteral(str) {
  if (str === null || str === undefined) {
    return "NULL"
  }
  // Escape single quotes by doubling them
  const escaped = str.replace(/'/g, "''")
  return `'${escaped}'`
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

    // Ensure tables subdirectory exists and is empty
    if (fs.existsSync(TABLES_DIR)) {
      for (const file of fs.readdirSync(TABLES_DIR)) {
        if (file.endsWith(".sql")) {
          fs.unlinkSync(path.join(TABLES_DIR, file))
        }
      }
    } else {
      fs.mkdirSync(TABLES_DIR, { recursive: true })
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

    // ===================
    // Domains
    // ===================
    const domainQuery = `
      SELECT
        t.typname AS name,
        pg_catalog.format_type(t.typbasetype, t.typtypmod) AS base_type,
        t.typnotnull AS not_null,
        t.typdefault AS default_value,
        (
          SELECT quote_ident(co.collname)
          FROM pg_collation co
          WHERE co.oid = t.typcollation
            AND co.collname <> 'default'
        ) AS collation,
        (
          SELECT string_agg(
                   '  CONSTRAINT ' || quote_ident(c.conname) || ' ' || pg_get_constraintdef(c.oid),
                   E'\\n' ORDER BY c.conname
                 )
          FROM pg_constraint c
          WHERE c.contypid = t.oid
        ) AS constraints,
        d.description
      FROM pg_type t
      JOIN pg_namespace n ON t.typnamespace = n.oid
      LEFT JOIN pg_description d ON d.objoid = t.oid AND d.classoid = 'pg_type'::regclass
      WHERE n.nspname = 'fp_admin'
        AND t.typtype = 'd'
      ORDER BY t.typname
    `
    const domainResult = await pool.query(domainQuery)

    for (const row of domainResult.rows) {
      const {
        name,
        base_type,
        not_null,
        default_value,
        collation,
        constraints,
        description,
      } = row
      const filename = `d_${name}.sql`
      const descComment = formatDescription(description)

      // each clause is written only when the domain has it, in the order
      // CREATE DOMAIN accepts them, so a domain that later gains a default,
      // a collation or NOT NULL cannot lose it silently in the export
      let ddl = `CREATE DOMAIN fp_admin.${name} AS ${base_type}`
      if (collation) {
        ddl += `\n  COLLATE ${collation}`
      }
      if (default_value !== null) {
        ddl += `\n  DEFAULT ${default_value}`
      }
      if (not_null) {
        ddl += "\n  NOT NULL"
      }
      if (constraints) {
        ddl += `\n${constraints}`
      }
      ddl += ";\n"

      writeFile(filename, `-- Domain: fp_admin.${name}\n${descComment}\n${ddl}`)
      totalExported++
    }

    // ===================
    // Sequences
    // ===================
    // The current value is deliberately not read: last_value moves every time a
    // sequence is used, so exporting it would make db-export produce a diff on
    // every run. Only the definition is written, which changes when somebody
    // alters the sequence.
    const sequenceQuery = `
      SELECT
        c.relname AS name,
        pg_catalog.format_type(s.seqtypid, NULL) AS data_type,
        s.seqstart AS start_value,
        s.seqmin AS min_value,
        s.seqmax AS max_value,
        s.seqincrement AS increment_by,
        s.seqcache AS cache_size,
        s.seqcycle AS cycle,
        (
          SELECT quote_ident(tc.relname) || '.' || quote_ident(ta.attname)
          FROM pg_depend dep
          JOIN pg_class tc ON tc.oid = dep.refobjid
          JOIN pg_attribute ta ON ta.attrelid = tc.oid AND ta.attnum = dep.refobjsubid
          WHERE dep.objid = c.oid
            AND dep.classid = 'pg_class'::regclass
            AND dep.refclassid = 'pg_class'::regclass
            AND dep.deptype IN ('a', 'i')
        ) AS owned_by,
        d.description
      FROM pg_sequence s
      JOIN pg_class c ON c.oid = s.seqrelid
      JOIN pg_namespace n ON n.oid = c.relnamespace
      LEFT JOIN pg_description d ON d.objoid = c.oid AND d.classoid = 'pg_class'::regclass
      WHERE n.nspname = 'fp_admin'
      ORDER BY c.relname
    `
    const sequenceResult = await pool.query(sequenceQuery)

    for (const row of sequenceResult.rows) {
      const {
        name,
        data_type,
        start_value,
        min_value,
        max_value,
        increment_by,
        cache_size,
        cycle,
        owned_by,
        description,
      } = row
      const filename = `s_${name}.sql`
      const descComment = formatDescription(description)

      // MINVALUE and MAXVALUE are always written out. pg_dump prints NO MAXVALUE
      // when the bound equals the type's own limit; spelling the number out says
      // the same thing without having to know the type's limits to read it.
      let ddl = `CREATE SEQUENCE fp_admin.${name}\n`
      ddl += `  AS ${data_type}\n`
      ddl += `  START WITH ${start_value}\n`
      ddl += `  INCREMENT BY ${increment_by}\n`
      ddl += `  MINVALUE ${min_value}\n`
      ddl += `  MAXVALUE ${max_value}\n`
      ddl += `  CACHE ${cache_size}\n`
      ddl += cycle ? "  CYCLE;\n" : "  NO CYCLE;\n"
      if (owned_by) {
        // an owned sequence belongs to a column and is dropped with it; without
        // this line the file would read as a standalone sequence
        ddl += `\nALTER SEQUENCE fp_admin.${name} OWNED BY fp_admin.${owned_by};\n`
      }

      writeFile(
        filename,
        `-- Sequence: fp_admin.${name}\n${descComment}\n${ddl}`
      )
      totalExported++
    }

    // ===================
    // Tables
    // ===================
    const tablesQuery = `
      SELECT
        c.relname AS table_name,
        d.description
      FROM pg_class c
      JOIN pg_namespace n ON c.relnamespace = n.oid
      LEFT JOIN pg_description d ON d.objoid = c.oid AND d.objsubid = 0
      WHERE n.nspname = 'fp_admin'
        AND c.relkind = 'r'
      ORDER BY c.relname
    `
    const tablesResult = await pool.query(tablesQuery)

    for (const tableRow of tablesResult.rows) {
      const { table_name, description } = tableRow
      let ddl = `-- Table: fp_admin.${table_name}\n`
      ddl += formatDescription(description)
      ddl += "\n"

      // Get columns
      const columnsQuery = `
        SELECT
          a.attname AS column_name,
          pg_catalog.format_type(a.atttypid, a.atttypmod) AS data_type,
          a.attnotnull AS not_null,
          pg_get_expr(ad.adbin, ad.adrelid) AS default_value,
          a.attgenerated AS generated,
          col_description(c.oid, a.attnum) AS column_comment
        FROM pg_attribute a
        JOIN pg_class c ON a.attrelid = c.oid
        JOIN pg_namespace n ON c.relnamespace = n.oid
        LEFT JOIN pg_attrdef ad ON a.attrelid = ad.adrelid AND a.attnum = ad.adnum
        WHERE n.nspname = 'fp_admin'
          AND c.relname = $1
          AND a.attnum > 0
          AND NOT a.attisdropped
        ORDER BY a.attnum
      `
      const columnsResult = await pool.query(columnsQuery, [table_name])

      ddl += `CREATE TABLE fp_admin.${table_name} (\n`
      const columnDefs = []
      for (const col of columnsResult.rows) {
        let colDef = `  ${col.column_name} ${col.data_type}`
        // a stored generated column keeps its expression in pg_attrdef, exactly
        // where a default lives, so attgenerated is the only thing telling the
        // two apart. Without this the column is exported as a plain default:
        // still valid SQL, but a writable column that drifts as rows change.
        if (col.generated === "s") {
          colDef += ` GENERATED ALWAYS AS (${col.default_value}) STORED`
        } else if (col.default_value) {
          colDef += ` DEFAULT ${col.default_value}`
        }
        if (col.not_null) {
          colDef += " NOT NULL"
        }
        columnDefs.push(colDef)
      }

      // Get primary key
      const pkQuery = `
        SELECT
          con.conname AS constraint_name,
          string_agg(a.attname, ', ' ORDER BY array_position(con.conkey, a.attnum)) AS columns
        FROM pg_constraint con
        JOIN pg_class c ON con.conrelid = c.oid
        JOIN pg_namespace n ON c.relnamespace = n.oid
        JOIN pg_attribute a ON a.attrelid = c.oid AND a.attnum = ANY(con.conkey)
        WHERE n.nspname = 'fp_admin'
          AND c.relname = $1
          AND con.contype = 'p'
        GROUP BY con.conname
      `
      const pkResult = await pool.query(pkQuery, [table_name])
      for (const pk of pkResult.rows) {
        columnDefs.push(
          `  CONSTRAINT ${pk.constraint_name} PRIMARY KEY (${pk.columns})`
        )
      }

      // Get unique constraints
      const uniqueQuery = `
        SELECT
          con.conname AS constraint_name,
          string_agg(a.attname, ', ' ORDER BY array_position(con.conkey, a.attnum)) AS columns
        FROM pg_constraint con
        JOIN pg_class c ON con.conrelid = c.oid
        JOIN pg_namespace n ON c.relnamespace = n.oid
        JOIN pg_attribute a ON a.attrelid = c.oid AND a.attnum = ANY(con.conkey)
        WHERE n.nspname = 'fp_admin'
          AND c.relname = $1
          AND con.contype = 'u'
        GROUP BY con.conname
        ORDER BY con.conname
      `
      const uniqueResult = await pool.query(uniqueQuery, [table_name])
      for (const uq of uniqueResult.rows) {
        columnDefs.push(
          `  CONSTRAINT ${uq.constraint_name} UNIQUE (${uq.columns})`
        )
      }

      // Get check constraints
      const checkQuery = `
        SELECT
          con.conname AS constraint_name,
          pg_get_constraintdef(con.oid) AS definition
        FROM pg_constraint con
        JOIN pg_class c ON con.conrelid = c.oid
        JOIN pg_namespace n ON c.relnamespace = n.oid
        WHERE n.nspname = 'fp_admin'
          AND c.relname = $1
          AND con.contype = 'c'
        ORDER BY con.conname
      `
      const checkResult = await pool.query(checkQuery, [table_name])
      for (const chk of checkResult.rows) {
        columnDefs.push(`  CONSTRAINT ${chk.constraint_name} ${chk.definition}`)
      }

      ddl += columnDefs.join(",\n")
      ddl += "\n);\n"

      // Get foreign keys (as separate ALTER TABLE statements)
      const fkQuery = `
        SELECT
          con.conname AS constraint_name,
          pg_get_constraintdef(con.oid) AS definition
        FROM pg_constraint con
        JOIN pg_class c ON con.conrelid = c.oid
        JOIN pg_namespace n ON c.relnamespace = n.oid
        WHERE n.nspname = 'fp_admin'
          AND c.relname = $1
          AND con.contype = 'f'
        ORDER BY con.conname
      `
      const fkResult = await pool.query(fkQuery, [table_name])
      for (const fk of fkResult.rows) {
        ddl += `\nALTER TABLE fp_admin.${table_name}\n  ADD CONSTRAINT ${fk.constraint_name} ${fk.definition};\n`
      }

      // Get indexes (excluding those created by constraints)
      const indexQuery = `
        SELECT
          i.relname AS index_name,
          pg_get_indexdef(i.oid) AS definition
        FROM pg_index idx
        JOIN pg_class i ON idx.indexrelid = i.oid
        JOIN pg_class t ON idx.indrelid = t.oid
        JOIN pg_namespace n ON t.relnamespace = n.oid
        WHERE n.nspname = 'fp_admin'
          AND t.relname = $1
          AND NOT idx.indisprimary
          AND NOT idx.indisunique
        ORDER BY i.relname
      `
      const indexResult = await pool.query(indexQuery, [table_name])
      for (const idx of indexResult.rows) {
        ddl += `\n${idx.definition};\n`
      }

      // Get unique indexes that are not constraints
      const uniqueIndexQuery = `
        SELECT
          i.relname AS index_name,
          pg_get_indexdef(i.oid) AS definition
        FROM pg_index idx
        JOIN pg_class i ON idx.indexrelid = i.oid
        JOIN pg_class t ON idx.indrelid = t.oid
        JOIN pg_namespace n ON t.relnamespace = n.oid
        LEFT JOIN pg_constraint con ON con.conindid = i.oid
        WHERE n.nspname = 'fp_admin'
          AND t.relname = $1
          AND idx.indisunique
          AND NOT idx.indisprimary
          AND con.oid IS NULL
        ORDER BY i.relname
      `
      const uniqueIndexResult = await pool.query(uniqueIndexQuery, [table_name])
      for (const idx of uniqueIndexResult.rows) {
        ddl += `\n${idx.definition};\n`
      }

      // Add column comments
      for (const col of columnsResult.rows) {
        if (col.column_comment) {
          ddl += `\nCOMMENT ON COLUMN fp_admin.${table_name}.${col.column_name} IS ${escapeLiteral(col.column_comment)};`
        }
      }

      // Add table comment
      if (description) {
        ddl += `\n\nCOMMENT ON TABLE fp_admin.${table_name} IS ${escapeLiteral(description)};`
      }

      ddl += "\n"

      writeFile(`${table_name}.sql`, ddl, "tables")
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
