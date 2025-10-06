"use client"

import React, { useState, useEffect } from "react"
import dynamic from "next/dynamic"
import styles from "./Globe.module.scss"

// Import the Props type from GlobeHome or define it here:
interface Props {
  data: Array<{ id: string; value: number }>
  height?: string
  initialZoomLevel?: number
  graticuleTransparency?: number
}

const GlobeHome = dynamic(() => import("./GlobeHome"), { ssr: false })

export default function GlobeHomeWrapper(props: Props) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setVisible(true)
  }, [])

  return (
    <div className={`${styles.container} ${visible ? styles.visible : ""}`}>
      <GlobeHome {...props} />
    </div>
  )
}
