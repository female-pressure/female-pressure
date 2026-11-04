import type { Metadata } from "next"
import classnames from "classnames"

import GenerateMetaData from "@/components/shared/GenerateMetaData"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"

import PerspectivesClient from "./PerspectivesClient"
import styles from "./perspectives.module.scss"

export const metadata: Metadata = GenerateMetaData({
  title: "PERSPECTIVES festival",
  description:
    "female:pressure PERSPECTIVES, berlin 2013: two days of concerts, djs, vjs, workshops, and talks answering the first FACTS study, plus the 2015 edition.",
})

export default () => {
  return (
    <div className={classnames(styles.perspectives, "contentTextWidth")}>
      <ScrollToTopOnMount />
      <h1>PERSPECTIVES festival</h1>
      <PerspectivesClient />
    </div>
  )
}
