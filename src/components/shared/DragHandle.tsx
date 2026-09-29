import styles from "./DragHandle.module.scss"
import type { DragHandleProps } from "./SortableFieldList"

interface Props extends DragHandleProps {
  // the "!" replaces the grip and still drags
  marked?: boolean
}

const DragHandle = ({ marked, ...props }: Props) => (
  <button
    type="button"
    {...props}
    aria-label={marked ? "marked entry, drag to reorder" : "drag to reorder"}
    className={styles.handle}
  >
    {marked ? (
      <svg
        className={styles.mark}
        width="18"
        height="18"
        viewBox="0 0 18 18"
        aria-hidden="true"
      >
        <circle cx="9" cy="9" r="9" />
        <rect x="7.9" y="3.8" width="2.2" height="6.8" rx="1" fill="white" />
        <circle cx="9" cy="13.2" r="1.3" fill="white" />
      </svg>
    ) : (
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
    )}
  </button>
)

export default DragHandle
