import type { PageSize } from "@/interfaces/models/search"
import PageSizeSelector from "@/components/search/PageSizeSelector"
import styles from "./PageSizeControl.module.scss"

interface Props {
  pageSize: PageSize
  setPageSize: (size: PageSize) => void
  className?: string
}

const PageSizeControl = ({ pageSize, setPageSize, className }: Props) => (
  <div
    className={[styles.pageSizeControlRow, className].filter(Boolean).join(" ")}
  >
    <span className={styles.pageSizeControlLabel}>show</span>
    <PageSizeSelector pageSize={pageSize} setPageSize={setPageSize} />
  </div>
)

export default PageSizeControl
