import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"

import styles from "./forbidden.module.scss"

export const metadata: Metadata = GenerateMetaData({
  title: "Forbidden",
  description: "",
})

export default function ForbiddenPage() {
  return (
    <>
      <ScrollToTopOnMount />
      <section>
        <h1 className={styles.heading}>access restricted</h1>

        <p>you don't have permission to access this page.</p>
      </section>
    </>
  )
}
