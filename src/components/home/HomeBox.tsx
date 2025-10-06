import React from "react"
import style from "./HomeBox.module.scss"

interface Props {
  children: React.ReactNode
}

export default function HomeBox({ children }: Props) {
  return <div className={style.homeBox}>{children}</div>
}
