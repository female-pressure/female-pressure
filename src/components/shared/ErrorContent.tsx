// no "use client" here: only the error.tsx files import this, and they are
// client components already. with the directive, next's typescript plugin
// treats this file as an entry and flags reset, which is only exempt in files
// named error.tsx.

import Link from "next/link"
import { unstable_isUnrecognizedActionError } from "next/navigation"
import classnames from "classnames"

import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import styles from "./ErrorContent.module.scss"

export default function ErrorContent({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  // a form opened before a deploy calls a server action the new build no
  // longer has. nothing was saved, and a reload loads the current build
  // `as unknown`: the check is a type guard, and narrowing `error` itself would
  // leave it `never` below
  if (unstable_isUnrecognizedActionError(error as unknown)) {
    return (
      <section className={styles.errorPage}>
        <ScrollToTopOnMount />
        <div className={styles.center}>
          the site was just updated. please reload the page, your last changes
          were not saved
        </div>
        <div className={classnames(styles.center, styles.actions)}>
          <button
            type="button"
            className={classnames(styles.buttonReset, "clickLink")}
            onClick={() => window.location.reload()}
          >
            reload
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className={styles.errorPage}>
      <ScrollToTopOnMount />

      <div className={styles.eyes}>
        <div className={styles.mirrored}>
          <div className={styles.eye} />
        </div>
        <div className={styles.eye} />
      </div>

      <div className={styles.center}>
        sorry, something went wrong at our end
      </div>

      {error.digest && (
        <div className={styles.center}>error code: {error.digest}</div>
      )}

      <div className={classnames(styles.center, styles.actions)}>
        <button
          type="button"
          className={classnames(styles.buttonReset, "clickLink")}
          onClick={() => reset()}
        >
          try again
        </button>
        <Link href="/" className="clickLink">
          back to home
        </Link>
      </div>
    </section>
  )
}
