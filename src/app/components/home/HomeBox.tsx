import React from "react"
import HomeBoxHeader from "./HomeBoxHeader"
import style from "./homeBox.module.scss"

interface Props {
  children: React.ReactNode
}

export default function HomeBox({ children }: Props) {
  return <div className={style.homeBox}>{children}</div>
}
