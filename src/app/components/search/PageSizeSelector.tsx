import type { PageSize } from "@/interfaces/models/search"

import styles from "./search.module.scss"

interface Props {
  pageSize: PageSize
  setPageSize: (size: PageSize) => void
}

const PageSizeSelector = (props: Props) => {
  const handlePageSizeChange = (ev: React.FormEvent<HTMLSelectElement>) => {
    const { value } = ev.currentTarget
    props.setPageSize(parseInt(value, 10) as PageSize)
  }

  return (
    <select
      onChange={handlePageSizeChange}
      value={props.pageSize}
      className={styles.pageSizeSelector}
    >
      <option value={10}>10</option>
      <option value={25}>25</option>
      <option value={50}>50</option>
      <option value={0}>all</option>
    </select>
  )
}

export default PageSizeSelector
