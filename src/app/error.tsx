"use client"

import Link from "next/link"
import classnames from "classnames"

import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import styles from "./error.module.scss"

/*
 * Replaces next's default error screen for every page under app/. Until this
 * existed, a server component that threw - a failing query, most likely - left
 * the member on an unstyled 500 with nothing on it.
 *
 * It cannot log anything: this runs in the browser, and logError writes to the
 * node log. Next has already logged the error server-side, and error.digest is
 * the handle that joins the two, which is why the code is shown and the message
 * is not. The message would be no use anyway - next replaces it in production
 * builds so a stack trace cannot leak to a page.
 *
 * notFound(), forbidden() and unauthorized() do not arrive here. Next filters
 * its own control-flow errors out before the boundary
 * (getDigestForWellKnownError, in create-error-handler.js), so not-found.tsx
 * and forbidden.tsx keep working.
 *
 * The two eyes are the spinner's figure at the size of the not-found page's,
 * turning against each other. See the spinner-eye mixin.
 */
export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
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
