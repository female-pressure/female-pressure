import classnames from "classnames"
import { lockTakenNote } from "@/lib/validation/errorMessages"

import styles from "./LockAgainButton.module.scss"

interface Props {
  onClick: () => void
  // another admin holds the record now, so locking again is not possible
  takenByOther?: boolean
  // placement in the panel, e.g. a width
  className?: string
}

/*
 * Offered in a detail panel once its edit lock is lost: the panel stays
 * read-only until this takes the record again, which works only while no other
 * admin holds it — while one does, a note takes the button's place.
 */
export default function LockAgainButton({
  onClick,
  takenByOther = false,
  className,
}: Props) {
  if (takenByOther) {
    return (
      <p className={classnames(styles.lockTakenNote, className)}>
        {lockTakenNote}
      </p>
    )
  }
  return (
    <button
      type="button"
      className={classnames(styles.lockAgainButton, className)}
      onClick={onClick}
    >
      lock again
    </button>
  )
}
