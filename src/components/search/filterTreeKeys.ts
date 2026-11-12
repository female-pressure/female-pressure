import type { KeyboardEvent } from "react"
import { visibleItems } from "@/lib/arrowKeys"
import styles from "./search.module.scss"

const rowSelector = `.${styles.parentContainer}, .${styles.childContainer}`

// a row's box, or its arrow when it has no box
const rowTarget = (row: Element) =>
  row.querySelector<HTMLElement>('[role="checkbox"]') ??
  row.querySelector<HTMLElement>("button")

// up / down row by row, right opens a group, left closes it or goes to its row
export const filterTreeKeyDown = (ev: KeyboardEvent<HTMLElement>) => {
  const target = ev.target as HTMLElement
  const panel = ev.currentTarget
  const row = target.closest<HTMLElement>(rowSelector)
  const input = panel.querySelector<HTMLInputElement>("input")

  if (ev.key === "ArrowDown" || ev.key === "ArrowUp") {
    const rows = visibleItems(panel, rowSelector)
    const step = ev.key === "ArrowDown" ? 1 : -1
    if (!row) {
      if (target === input && step === 1 && rows[0]) {
        ev.preventDefault()
        rowTarget(rows[0])?.focus()
      }
      return
    }
    ev.preventDefault()
    const next = rows[rows.indexOf(row) + step]
    if (next) {
      rowTarget(next)?.focus()
    } else if (step === -1) {
      input?.focus()
    }
    return
  }

  if (!row) {
    return
  }
  if (ev.key === "ArrowRight") {
    const arrow = row.querySelector<HTMLElement>('[aria-expanded="false"]')
    if (arrow) {
      ev.preventDefault()
      arrow.click()
    }
  } else if (ev.key === "ArrowLeft") {
    ev.preventDefault()
    const arrow = row.querySelector<HTMLElement>('[aria-expanded="true"]')
    if (arrow) {
      arrow.click()
      return
    }
    const parentRow = row.parentElement?.closest(
      `.${styles.dropdown}`
    )?.previousElementSibling
    if (parentRow?.matches(rowSelector)) {
      rowTarget(parentRow)?.focus()
    }
  }
}
