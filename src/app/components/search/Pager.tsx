import { range } from "../../../lib/lists"

import style from "./search.module.scss"

const WINDOW = 9

interface Props {
  pages: number
  currentPage: number
  setCurrentPage: (currentPage: number) => void
}

const Pager = (props: Props) => {
  const { currentPage, pages, setCurrentPage } = props
  const firstPage =
    pages > WINDOW && currentPage > WINDOW / 2
      ? Math.min(pages - WINDOW, currentPage)
      : 0
  const lastPage = Math.min(currentPage + WINDOW, pages)

  return (
    <div className={style.pager}>
      {currentPage > 0 && (
        <li key="back" onClick={() => setCurrentPage(currentPage - 1)}>
          &lt;
        </li>
      )}
      {range(firstPage, lastPage).map((n: number) => (
        <li
          key={n + 1}
          onClick={() => setCurrentPage(n)}
          className={n === currentPage ? style.active : undefined}
        >
          {n}
        </li>
      ))}
      {currentPage < lastPage && (
        <li key="forward" onClick={() => setCurrentPage(currentPage + 1)}>
          &gt;
        </li>
      )}
    </div>
  )
}

export default Pager
