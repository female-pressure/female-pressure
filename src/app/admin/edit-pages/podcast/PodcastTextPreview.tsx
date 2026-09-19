"use client"

import Image from "next/image"

import { validatePodcastHtml } from "@/lib/validation/podcastHtml"
import publicStyles from "@/app/projects/podcast/podcast.module.scss"
import styles from "./EditPodcastForm.module.scss"

// open is only the starting state; after that the browser folds it, as it does
// the re-fetch panel. a preview that empties and refills starts over from it
type Props = { defaultOpen: boolean } & (
  | { kind: "description"; html: string }
  | { kind: "tracklist"; lines: string[] }
)

// the text as the public podcast page shows it, with the public page's own
// classes. rendered only once the html passes the same check as saving, so a
// half-typed tag never reaches the page as markup
const PodcastTextPreview = (props: Props) => {
  const values = props.kind === "description" ? [props.html] : props.lines
  if (values.every((value) => !value)) {
    return null
  }
  const isValid = values.every(
    (value) => validatePodcastHtml(value).length === 0
  )

  return (
    <details className={styles.previewBlock} open={props.defaultOpen}>
      <summary className={styles.previewSummary}>
        <Image
          className={styles.previewArrow}
          src="/symbols/dropdown-arrow-filled.svg"
          alt=""
          width={6}
          height={12}
        />
        preview {props.kind}
      </summary>
      <div className={styles.preview}>
        {!isValid ? (
          <p className={styles.previewInvalid}>
            fix the html to see the preview
          </p>
        ) : props.kind === "description" ? (
          <div
            className={publicStyles.podcastDescription}
            dangerouslySetInnerHTML={{ __html: props.html }}
          />
        ) : (
          <div className={publicStyles.podcastTracklist}>
            {props.lines.map((line, index) => (
              <div key={index} dangerouslySetInnerHTML={{ __html: line }} />
            ))}
          </div>
        )}
      </div>
    </details>
  )
}

export default PodcastTextPreview
