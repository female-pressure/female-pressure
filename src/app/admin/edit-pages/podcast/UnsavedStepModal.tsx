"use client"

import classnames from "classnames"

import Modal from "@/components/shared/Modal"
import styles from "./UnsavedStepModal.module.scss"

/*
 * Asked when stepping to another episode with unsaved edits. Three ways on
 * rather than the shared ConfirmModal's two, and none of them alarming.
 */
type Props = {
  episodeNumber: number
  targetNumber: number
  onSave: () => void
  onDiscard: () => void
  onCancel: () => void
  busy?: boolean
}

const UnsavedStepModal = ({
  episodeNumber,
  targetNumber,
  onSave,
  onDiscard,
  onCancel,
  busy = false,
}: Props) => (
  <Modal onClose={onCancel} label="unsaved changes">
    <div className={styles.modal}>
      <h2 className={styles.heading}>unsaved changes</h2>
      <p className={styles.text}>
        your changes to episode #{episodeNumber} are not saved yet
      </p>
      <div className={styles.buttons}>
        <button
          type="button"
          className={classnames(styles.button, styles.save)}
          onClick={onSave}
          disabled={busy}
        >
          {busy ? "saving…" : `save and open #${targetNumber}`}
        </button>
        <button
          type="button"
          className={classnames(styles.button, styles.discard)}
          onClick={onDiscard}
          disabled={busy}
        >
          discard and open #{targetNumber}
        </button>
        <button
          type="button"
          className={classnames(styles.button, styles.cancel)}
          onClick={onCancel}
          disabled={busy}
        >
          cancel
        </button>
      </div>
    </div>
  </Modal>
)

export default UnsavedStepModal
