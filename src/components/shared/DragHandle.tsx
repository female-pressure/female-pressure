import styles from "./DragHandle.module.scss"
import type { DragHandleProps } from "./SortableFieldList"

const DragHandle = (props: DragHandleProps) => (
  <button
    type="button"
    {...props}
    aria-label="drag to reorder"
    className={styles.handle}
  >
    <svg
      className={styles.icon}
      width="10"
      height="16"
      viewBox="0 0 10 16"
      aria-hidden="true"
    >
      <circle cx="2" cy="2" r="1.5" />
      <circle cx="8" cy="2" r="1.5" />
      <circle cx="2" cy="8" r="1.5" />
      <circle cx="8" cy="8" r="1.5" />
      <circle cx="2" cy="14" r="1.5" />
      <circle cx="8" cy="14" r="1.5" />
    </svg>
  </button>
)

export default DragHandle
