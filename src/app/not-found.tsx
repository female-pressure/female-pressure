import Link from "next/link"
import { Metadata } from "next"

import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import AnimatedEye from "@/components/shared/AnimatedEye"
import styles from "./not-found.module.scss"

export const metadata: Metadata = {
  title: "not found",
}

export default function NotFound() {
  return (
    <section className={styles.notFoundPage}>
      <ScrollToTopOnMount />

      <div className={styles.eyes}>
        <AnimatedEye className={styles.eye} />
        <AnimatedEye className={styles.eye} mirrored />
      </div>

      <div className={styles.center}>
        sorry, we can{"'"}t find the requested page
      </div>
      <div className={styles.center}>
        <Link href="/" className={styles.link}>
          back to home
        </Link>
      </div>
    </section>
  )
}
