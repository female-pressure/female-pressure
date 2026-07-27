"use client"

import classnames from "classnames"
import { useLayoutEffect } from "react"
import styles from "./FlowNode.module.scss"

interface Props {
  title?: string
  children: React.ReactNode
  status?: "error"
  className?: string
}

const FlowNode = ({ children, className, status, title }: Props) => {
  useLayoutEffect(() => {
    window.scrollTo({ top: 0 })
  }, [])
  return (
    <div
      className={classnames(
        styles.container,
        className,
        status === "error" ? styles.error : undefined
      )}
    >
      {title && <h1>{title}</h1>}
      {children}
    </div>
  )
}

export default FlowNode
