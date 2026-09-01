"use client"

import classnames from "classnames"
import { useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"

import type { MaxCatalogEntry } from "@/interfaces/models/maxCatalog"
import formStyles from "@/components/form/Form.module.scss"
import Flash from "@/components/shared/Flash"
import InfoBubble from "@/components/shared/InfoBubble"
import { useFlash } from "@/hooks/useFlash"
import styles from "./Maximums.module.scss"

type Props = {
  entries: MaxCatalogEntry[]
}

type TableGroup = {
  tableName: string
  entries: MaxCatalogEntry[]
}

const entryKey = (entry: Pick<MaxCatalogEntry, "table_name" | "type">) =>
  `${entry.table_name}::${entry.type}`

const isMaximumEntry = (entry: MaxCatalogEntry) => entry.maximum !== null

const valueFromEntry = (entry: MaxCatalogEntry) =>
  isMaximumEntry(entry) ? String(entry.maximum) : (entry.interval ?? "")

const valuesFromProps = (entries: MaxCatalogEntry[]): Record<string, string> =>
  Object.fromEntries(
    entries.map((entry) => [entryKey(entry), valueFromEntry(entry)])
  )

const groupsFromEntries = (entries: MaxCatalogEntry[]): TableGroup[] => {
  const groups: TableGroup[] = []
  entries.forEach((entry) => {
    const last = groups[groups.length - 1]
    if (last?.tableName === entry.table_name) {
      last.entries.push(entry)
    } else {
      groups.push({ tableName: entry.table_name, entries: [entry] })
    }
  })
  return groups
}

const MaximumsManager = ({ entries }: Props) => {
  const router = useRouter()
  const [values, setValues] = useState<Record<string, string>>(() =>
    valuesFromProps(entries)
  )
  const [savingKey, setSavingKey] = useState<string | null>(null)
  const { flash, clearFlash, showSuccess, showError } = useFlash()

  useEffect(() => {
    setValues(valuesFromProps(entries))
  }, [entries])

  const groups = useMemo(() => groupsFromEntries(entries), [entries])

  const handleSave = async (entry: MaxCatalogEntry) => {
    const key = entryKey(entry)
    const nextValue = (values[key] ?? "").trim()
    clearFlash()
    if (!nextValue) {
      showError(
        isMaximumEntry(entry)
          ? "a maximum can't be empty"
          : "an interval can't be empty"
      )
      return
    }

    if (isMaximumEntry(entry)) {
      const maximum = Number(nextValue)
      if (!Number.isInteger(maximum) || maximum < 1) {
        showError("the maximum must be a whole number of at least 1")
        return
      }
    }

    setSavingKey(key)
    try {
      const response = await fetch("/api/admin/maximums", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          isMaximumEntry(entry)
            ? {
                kind: "maximum",
                table_name: entry.table_name,
                type: entry.type,
                maximum: Number(nextValue),
              }
            : {
                kind: "interval",
                table_name: entry.table_name,
                type: entry.type,
                interval: nextValue,
              }
        ),
      })
      const data = (await response.json()) as { error?: string }
      if (!response.ok) {
        showError(data.error ?? "failed to update maximums")
        return
      }
      showSuccess("maximums updated")
      router.refresh()
    } catch (updateError) {
      showError(
        updateError instanceof Error
          ? updateError.message
          : "failed to update maximums"
      )
    } finally {
      setSavingKey(null)
    }
  }

  return (
    <section>
      <Flash flash={flash} onClear={clearFlash} />

      <div className={classnames(formStyles.labelGroup, styles.hint)}>
        <span className={formStyles.label}>interval format</span>
        <InfoBubble>
          postgres duration syntax. write a number and a unit, or combine them
          [1 day 12 hours].
          <br />
          <br />
          after saving, postgres may rewrite the same duration into its own form
          [15 minutes becomes 00:15:00, 6 months becomes 6 mons].
        </InfoBubble>
      </div>
      <p className={styles.examples}>
        examples: 6 months, 1 day, 12 hours, 15 minutes, 1 second
      </p>

      <div className={styles.catalog}>
        {groups.map((group) => (
          <div key={group.tableName} className={styles.tableGroup}>
            <div className={styles.tableHeader}>
              <h2>{group.tableName}</h2>
            </div>
            <div className={styles.entryList}>
              {group.entries.map((entry) => {
                const key = entryKey(entry)
                const value = values[key] ?? ""
                const original = valueFromEntry(entry)
                const dirty = value.trim() !== "" && value.trim() !== original
                const maximumRow = isMaximumEntry(entry)
                return (
                  <div key={key} className={styles.entryRow}>
                    <span className={styles.entryType}>{entry.type}</span>
                    <span className={styles.entryKind}>
                      {maximumRow ? "maximum" : "interval"}
                    </span>
                    <input
                      type={maximumRow ? "number" : "text"}
                      min={maximumRow ? 1 : undefined}
                      max={maximumRow ? 32767 : undefined}
                      step={maximumRow ? 1 : undefined}
                      value={value}
                      onChange={(event) =>
                        setValues((prev) => ({
                          ...prev,
                          [key]: event.target.value,
                        }))
                      }
                      title={
                        maximumRow
                          ? undefined
                          : "postgres duration, e.g. 6 months, 1 day, 12 hours, 15 minutes, 1 second"
                      }
                      className={classnames(
                        formStyles.input,
                        styles.valueInput,
                        maximumRow && styles.noSpinner
                      )}
                    />
                    <button
                      type="button"
                      className={styles.save}
                      onClick={() => handleSave(entry)}
                      disabled={!dirty || savingKey === key}
                    >
                      {savingKey === key ? "saving…" : "save"}
                    </button>
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default MaximumsManager
