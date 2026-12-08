"use client"

import { Fragment } from "react"
import TableTooltip from "@/components/admin/TableTooltip"
import type { StatusNote } from "@/db/models/linkChecksModel"

// status code → what it means for the link check, from httpcodes.admin_msg
type StatusNoteMap = Map<number, string>

export const noteMap = (notes: StatusNote[]): StatusNoteMap =>
  new Map(notes.map((note) => [note.status, note.admin_msg]))

// a code or its words, explained on hover where the code has an admin_msg
export const StatusCode = ({
  code,
  notes,
  className,
  children,
}: {
  code: number
  notes: StatusNoteMap
  className?: string
  children?: React.ReactNode
}) => {
  const text = notes.get(code)
  const shown = <span className={className}>{children ?? code}</span>
  return text ? <TableTooltip text={text}>{shown}</TableTooltip> : shown
}

// "301 302", each code explained on its own
export const RedirectCodes = ({
  redir,
  notes,
}: {
  redir: string
  notes: StatusNoteMap
}) => (
  <span>
    redirects:{" "}
    {redir.split(" ").map((code, i) => (
      <Fragment key={i}>
        {i > 0 && " "}
        <StatusCode code={Number(code)} notes={notes} />
      </Fragment>
    ))}
  </span>
)

// a three-digit number standing alone, not part of an address or a longer word
const codeInText = /(?<![\w./:-])(\d{3})(?![\w./-])/

// host-default's answer, "200 strict elsewhere: …", shown with its parts separated
const hostAnswer =
  /\b(\d{3}) (strict|soft404|redirect|no host verdict)(?: (target|homepage|elsewhere:))?/g

const separated = (text: string) =>
  text.replace(hostAnswer, (_, code, verdict, extra) =>
    [code, verdict, extra].filter(Boolean).join(" · ")
  )

// a rule's evidence, e.g. "host-default: 503 strict", with its codes explained
export const EvidenceText = ({
  text,
  notes,
}: {
  text: string
  notes: StatusNoteMap
}) => (
  <span>
    {separated(text)
      .split(codeInText)
      .map((part, i) =>
        i % 2 === 1 && notes.has(Number(part)) ? (
          <StatusCode key={i} code={Number(part)} notes={notes} />
        ) : (
          <Fragment key={i}>{part}</Fragment>
        )
      )}
  </span>
)
