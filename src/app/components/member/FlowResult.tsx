"use client"

import { useLayoutEffect } from "react"
import styles from "./FlowResult.module.scss"

interface Props {
  title?: string
  children: React.ReactNode
  status: "error" | "success"
}

const FlowResult = ({ title, children, status }: Props) => {
  useLayoutEffect(() => window.scrollTo({ top: 0 }), [])
  return (
    <div className={status === "error" ? styles.error : undefined}>
      {title && <h1>{title}</h1>}
      <p>{children}</p>
    </div>
  )
}

export default FlowResult
