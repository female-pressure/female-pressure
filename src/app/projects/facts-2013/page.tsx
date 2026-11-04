import type { Metadata } from "next"
import classnames from "classnames"

import AnimatedEye from "@/components/shared/AnimatedEye"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"

import Facts2013Client from "./Facts2013Client"
import styles from "./facts-2013.module.scss"

export const metadata: Metadata = GenerateMetaData({
  title: "FACTS 2013",
  description:
    "the first female:pressure FACTS survey, published in march 2013: infographics and the collected counts of women, mixed, and men acts in festival line-ups and label rosters.",
})

export default () => {
  return (
    <div className={classnames(styles.facts2013, "contentTextWidth")}>
      <ScrollToTopOnMount />
      <div className="titleWrapper">
        <h1>FACTS 2013</h1>
        <div className={styles.titleEye}>
          <AnimatedEye />
        </div>
      </div>
      <Facts2013Client />
    </div>
  )
}
