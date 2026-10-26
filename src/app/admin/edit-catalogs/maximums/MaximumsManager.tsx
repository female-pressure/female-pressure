"use client"

import classnames from "classnames"
import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

import type { Route } from "next"
import type {
  IntervalParts,
  MaxCatalogEntry,
  MaxCatalogUsage,
} from "@/interfaces/models/maxCatalog"
import formStyles from "@/components/form/Form.module.scss"
import { invalidAria } from "@/components/form/InputError"
import ConfirmModal from "@/components/shared/ConfirmModal"
import Flash from "@/components/shared/Flash"
import { useFlash } from "@/hooks/useFlash"
import { useUndoLastChange } from "@/hooks/useUndoLastChange"
import { deleteKey } from "@/lib/object"
import { intervalSchema, maximumSchema } from "@/lib/validation/schemas"
import tabStyles from "@/styles/catalog-editor.module.scss"
import {
  entryInfo,
  entryKey,
  entryLabel,
  entryNote,
  formatIntervalParts,
  isMaximumEntry,
  membersOver,
  sortEntries,
} from "./maxCatalogLabels"
import styles from "./Maximums.module.scss"
import { responseError } from "@/lib/http"

type Props = {
  entries: MaxCatalogEntry[]
  usage: MaxCatalogUsage[]
}

// intervals are edited in words, "3 hours" rather than postgres's "03:00:00";
// every spelling postgres accepts round-trips, so the field can be saved back
const valueFromEntry = (entry: MaxCatalogEntry) =>
  isMaximumEntry(entry)
    ? String(entry.maximum)
    : formatIntervalParts(entry.interval_parts) || (entry.interval ?? "")

const valuesFromProps = (entries: MaxCatalogEntry[]): Record<string, string> =>
  Object.fromEntries(
    entries.map((entry) => [entryKey(entry), valueFromEntry(entry)])
  )

const MaximumsManager = ({ entries, usage }: Props) => {
  const router = useRouter()
  const [values, setValues] = useState<Record<string, string>>(() =>
    valuesFromProps(entries)
  )
  const [savingKey, setSavingKey] = useState<string | null>(null)
  const [tab, setTab] = useState<"intervals" | "maximums">("intervals")
  // the row awaiting confirmation, with the value as the database reads it:
  // "1" typed into an interval is one second, and the modal should say so
  const [pending, setPending] = useState<{
    entry: MaxCatalogEntry
    reading: string
  } | null>(null)
  const [checkingKey, setCheckingKey] = useState<string | null>(null)
  const [rowErrors, setRowErrors] = useState<Record<string, string>>({})
  const setRowError = (key: string, message: string) => {
    setRowErrors((prev) => ({ ...prev, [key]: message }))
    showError(message)
  }
  const { flash, clearFlash, showSuccess, showError } = useFlash()

  // kept so it can be put back: a wrong interval shows nowhere on screen, so a
  // mistake would otherwise go unnoticed
  const {
    lastChange,
    remember: rememberUndo,
    clearUndo,
    undo,
    isUndoing,
  } = useUndoLastChange<{ key: string; value: string }>({
    endpoint: "/api/admin/maximums",
    errorMessage: "failed to put the value back",
    onError: showError,
    onUndone: (change) => {
      showSuccess(change.undoneMessage)
      // the input still shows what was saved, so put the old value back in it
      if (change.meta) {
        setValues((current) => ({
          ...current,
          [change.meta!.key]: change.meta!.value,
        }))
      }
      router.refresh()
    },
  })

  useEffect(() => {
    setValues(valuesFromProps(entries))
  }, [entries])

  const usageByKey = useMemo(
    () => new Map(usage.map((row) => [entryKey(row), row])),
    [usage]
  )

  // what a maximum costs, or would cost as typed; nothing without usage data
  const usageNote = (entry: MaxCatalogEntry, typed: string) => {
    const row = usageByKey.get(entryKey(entry))
    if (!row) {
      return null
    }

    // while a different number is being typed, say what saving it would cost -
    // in both directions, so raising a maximum back clears the count at once
    const maximum = Number(typed)
    const stored = entry.maximum ?? 0
    if (maximum !== stored && Number.isInteger(maximum) && maximum > 0) {
      const over = membersOver(row, maximum)
      return over > 0
        ? {
            text: `${over} member${over === 1 ? "" : "s"} would be over`,
            warning: true,
            href: null,
          }
        : { text: "no members would be over", warning: false, href: null }
    }

    // members already over the saved maximum cannot save their profile
    // settings, so the number leads to the list of who they are
    const over = membersOver(row, stored)
    if (over > 0) {
      return {
        text: `${over} member${over === 1 ? "" : "s"} over the maximum`,
        warning: true,
        href: `/admin/admin-members?over=${encodeURIComponent(
          `${entry.table_name}:${entry.type}`
        )}` as Route,
      }
    }
    return { text: `most in use: ${row.highest}`, warning: false, href: null }
  }

  const maximums = useMemo(
    () => sortEntries(entries.filter(isMaximumEntry)),
    [entries]
  )
  const intervals = useMemo(
    () => sortEntries(entries.filter((entry) => !isMaximumEntry(entry))),
    [entries]
  )

  const bodyFor = (entry: MaxCatalogEntry, value: string) =>
    isMaximumEntry(entry)
      ? {
          kind: "maximum",
          table_name: entry.table_name,
          type: entry.type,
          maximum: Number(value),
        }
      : {
          kind: "interval",
          table_name: entry.table_name,
          type: entry.type,
          interval: value,
        }

  const saveEntry = async (
    entry: MaxCatalogEntry,
    nextValue: string,
    previousValue: string
  ) => {
    const key = entryKey(entry)
    setSavingKey(key)

    try {
      const response = await fetch("/api/admin/maximums", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bodyFor(entry, nextValue)),
      })
      const data = (await response.json()) as { error?: string }
      if (!response.ok) {
        if (response.status === 400 && data.error) {
          setRowError(key, data.error)
        } else {
          showError(responseError(response, data, "failed to update maximums"))
        }
        return
      }

      showSuccess(`${entryLabel(entry)}: ${previousValue} → ${nextValue}`)
      rememberUndo({
        label: `undo set ${entryLabel(entry)} to ${nextValue}`,
        undoneMessage: `${entryLabel(entry)} put back to ${previousValue}`,
        // which of the two sections the button belongs above
        anchor: isMaximumEntry(entry) ? "maximums" : "intervals",
        meta: { key: entryKey(entry), value: previousValue },
        method: "PUT",
        body: bodyFor(entry, previousValue),
      })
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

  // validate first, then ask - the confirmation names both values, because a
  // wrong number here is invisible everywhere else
  const requestSave = async (entry: MaxCatalogEntry) => {
    const key = entryKey(entry)
    const nextValue = (values[key] ?? "").trim()
    clearFlash()
    clearUndo()

    const parsed = isMaximumEntry(entry)
      ? maximumSchema.shape.maximum.safeParse(nextValue)
      : intervalSchema.shape.interval.safeParse(nextValue)
    if (!parsed.success) {
      setRowError(key, parsed.error.issues[0].message)
      return
    }
    if (isMaximumEntry(entry)) {
      setPending({ entry, reading: nextValue })
      return
    }

    setCheckingKey(key)
    try {
      const response = await fetch(
        `/api/admin/maximums?interval=${encodeURIComponent(nextValue)}`
      )
      const data = (await response.json()) as {
        error?: string
        positive?: boolean
        parts?: IntervalParts
      }
      if (!response.ok) {
        if (response.status === 400 && data.error) {
          setRowError(key, data.error)
        } else {
          showError(
            responseError(response, data, "failed to read the interval")
          )
        }
        return
      }
      if (!data.positive) {
        setRowError(key, "the interval must be longer than zero")
        return
      }
      setPending({
        entry,
        reading: formatIntervalParts(data.parts ?? null) || nextValue,
      })
    } catch (readError) {
      showError(
        readError instanceof Error
          ? readError.message
          : "failed to read the interval"
      )
    } finally {
      setCheckingKey(null)
    }
  }

  const confirmSave = async () => {
    if (!pending) {
      return
    }
    const entry = pending.entry
    const nextValue = (values[entryKey(entry)] ?? "").trim()
    await saveEntry(entry, nextValue, valueFromEntry(entry))
    setPending(null)
  }

  // shown directly above the rows of the section the change belongs to, so the
  // button sits next to the field it would put back
  const renderUndo = (forMaximums: boolean) => {
    const section = forMaximums ? "maximums" : "intervals"
    if (!lastChange || lastChange.anchor !== section) {
      return null
    }
    return (
      <div className={styles.undoRow}>
        <button
          type="button"
          className={styles.undo}
          onClick={undo}
          disabled={savingKey !== null || isUndoing}
        >
          {lastChange.label}
        </button>
      </div>
    )
  }

  // how many members a pending change would put over the new maximum
  const pendingCost = (() => {
    if (!pending || !isMaximumEntry(pending.entry)) {
      return null
    }
    const row = usageByKey.get(entryKey(pending.entry))
    const maximum = Number((values[entryKey(pending.entry)] ?? "").trim())
    if (!row || !Number.isInteger(maximum) || maximum >= row.highest) {
      return null
    }
    return membersOver(row, maximum)
  })()

  const renderRow = (entry: MaxCatalogEntry) => {
    const key = entryKey(entry)
    const value = values[key] ?? ""
    const dirty = value.trim() !== "" && value.trim() !== valueFromEntry(entry)
    const maximumRow = isMaximumEntry(entry)
    // what postgres actually holds, under every interval box so the rows read
    // the same whether or not the stored form differs from the plain reading
    const stored = maximumRow ? "" : (entry.interval ?? "")
    const note = maximumRow ? usageNote(entry, value.trim()) : null
    const caution = entryNote(entry)

    return (
      <div key={key} className={styles.entryRow}>
        <div className={styles.entryName}>
          <span className={styles.entryLabel}>{entryLabel(entry)}</span>
          <span className={styles.entryIdent}>
            {entry.table_name} / {entry.type}
          </span>
        </div>
        <div className={styles.entryValue}>
          <input
            type={maximumRow ? "number" : "text"}
            min={maximumRow ? 1 : undefined}
            max={maximumRow ? 100 : undefined}
            step={maximumRow ? 1 : undefined}
            value={value}
            onChange={(event) => {
              setValues((prev) => ({ ...prev, [key]: event.target.value }))
              setRowErrors((prev) => deleteKey(prev, key))
            }}
            title={
              maximumRow
                ? undefined
                : "postgres duration, e.g. 6 months, 1 day, 12 hours, 15 minutes, 1 second"
            }
            className={classnames(
              formStyles.input,
              styles.valueInput,
              maximumRow && styles.noSpinner,
              { [formStyles.inputError]: rowErrors[key] }
            )}
            {...invalidAria(!!rowErrors[key])}
          />
          {!maximumRow && (
            <span className={styles.human}>stored as {stored}</span>
          )}
        </div>
        <button
          type="button"
          className={styles.save}
          onClick={() => requestSave(entry)}
          disabled={!dirty || savingKey === key || checkingKey === key}
        >
          {savingKey === key
            ? "saving…"
            : checkingKey === key
              ? "checking…"
              : "save"}
        </button>
        <div className={styles.rowAside}>
          {note &&
            (note.href ? (
              <Link
                href={note.href}
                className={classnames(styles.usage, styles.overLink)}
              >
                {note.text}
              </Link>
            ) : (
              <span
                className={classnames(
                  styles.usage,
                  note.warning && styles.overWarning
                )}
              >
                {note.text}
              </span>
            ))}
          {entryInfo(entry) && (
            <span className={styles.entryCaution}>{entryInfo(entry)}</span>
          )}
          {caution && (
            <span className={styles.entryCaution}>
              {caution.before}
              <Link
                href={caution.href}
                target="_blank"
                rel="noreferrer"
                className={styles.cautionLink}
              >
                {caution.linkText}
              </Link>
              {caution.after}
            </span>
          )}
        </div>
      </div>
    )
  }

  return (
    <section>
      {/* the flash times out, the undo must not: it goes on the next save,
          when used, or when the page is left */}
      <Flash flash={flash} onClear={clearFlash} />

      <div className={tabStyles.tabToggle}>
        <button
          type="button"
          className={classnames(
            tabStyles.tabButton,
            tab === "intervals" && tabStyles.tabButtonActive
          )}
          onClick={() => setTab("intervals")}
        >
          time intervals
        </button>
        <button
          type="button"
          className={classnames(
            tabStyles.tabButton,
            tab === "maximums" && tabStyles.tabButtonActive
          )}
          onClick={() => setTab("maximums")}
        >
          maximum numbers
        </button>
      </div>

      {tab === "intervals" ? (
        <div className={styles.section}>
          <p className={styles.sectionNote}>
            write it however you like: 3 h, 3 hrs, 3 hours and 3h all work, and
            so do 15 m, 15 min and 15 minutes. note that a bare m is minutes;
            months need at least mon. a number on its own is seconds.
          </p>
          {renderUndo(false)}
          <div className={styles.entryList}>{intervals.map(renderRow)}</div>
        </div>
      ) : (
        <div className={classnames(styles.section, styles.narrow)}>
          <p className={styles.sectionNote}>
            the database enforces the maximum numbers. lowering one does not
            remove what members already have, but a member who is over the new
            maximum cannot save their profile settings until they remove the
            extras.
          </p>
          {renderUndo(true)}
          <div className={styles.entryList}>{maximums.map(renderRow)}</div>
        </div>
      )}

      {pending && (
        <ConfirmModal
          heading="save this change?"
          confirmLabel={savingKey ? "saving…" : "save"}
          busy={savingKey !== null}
          onConfirm={confirmSave}
          onCancel={() => setPending(null)}
        >
          change “{entryLabel(pending.entry)}” from{" "}
          {valueFromEntry(pending.entry)} to {pending.reading}
          {pendingCost !== null && (
            <>
              <br />
              <br />
              {pendingCost} member{pendingCost === 1 ? "" : "s"} currently
              {pendingCost === 1 ? " has" : " have"} more than that, and cannot
              save their profile settings until they remove the extras.
            </>
          )}
        </ConfirmModal>
      )}
    </section>
  )
}

export default MaximumsManager
