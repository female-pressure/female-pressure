import classnames from "classnames"
import { lockTakenNote } from "@/lib/validation/errorMessages"

import styles from "./LockAgainButton.module.scss"

interface Props {
  onClick: () => void
  // another admin holds the record now, so locking again is not possible
  takenByOther?: boolean
  className?: string
}

// the panel stays read-only until this takes the record again; while another
// admin holds it, a note takes the button's place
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
