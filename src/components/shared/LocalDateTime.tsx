"use client"

import { useEffect, useState } from "react"

const pad = (n: number) => String(n).padStart(2, "0")

const format = (d: Date, withTime: boolean) => {
  const date = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
  return withTime ? `${date} ${pad(d.getHours())}:${pad(d.getMinutes())}` : date
}

interface Props {
  date: Date | string | null
  withTime?: boolean
  // text before the date; pastLabel replaces it once the date has passed
  label?: string
  pastLabel?: string
}

// in the viewer's time zone, which only the browser knows: renders nothing on
// the server
const LocalDateTime = ({ date, withTime = false, label, pastLabel }: Props) => {
  const [now, setNow] = useState<Date | null>(null)

  useEffect(() => {
    setNow(new Date())
  }, [])

  if (!date) {
    return <>-</>
  }
  if (!now) {
    return null
  }
  const d = new Date(date)
  const past = pastLabel !== undefined && d < now
  const text = past ? pastLabel : label
  return (
    <>
      {text && `${text} `}
      <time dateTime={d.toISOString()}>{format(d, withTime)}</time>
    </>
  )
}

export default LocalDateTime
