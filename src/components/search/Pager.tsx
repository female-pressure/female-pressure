import { range } from "@/lib/lists"

import style from "./search.module.scss"

const WINDOW = 10

interface Props {
  pages: number
  currentPage: number
  setCurrentPage: (currentPage: number) => void
  scrollToTopOnChange?: boolean
}

const Pager = ({
  currentPage,
  pages,
  setCurrentPage,
  scrollToTopOnChange = true,
}: Props) => {
  const firstPage =
    pages > WINDOW && currentPage > WINDOW / 2
      ? Math.min(pages - WINDOW, currentPage - WINDOW / 2)
      : 0

  const lastPage = Math.min(firstPage + WINDOW, pages)

  const clickHandler = (setPage: number) => {
    setCurrentPage(setPage)
    if (scrollToTopOnChange) {
      window.scrollTo({ top: 0 })
    }
  }

  return (
    <div className={style.pager}>
      {currentPage > 0 ? (
        <li key="back" onClick={() => clickHandler(currentPage - 1)}>
          &lt;
        </li>
      ) : (
        <li />
      )}
      {range(firstPage, lastPage).map((n: number) => (
        <li
          key={n}
          onClick={() => clickHandler(n)}
          className={n === currentPage ? style.active : undefined}
        >
          {n + 1}
        </li>
      ))}
      {currentPage < pages - 1 ? (
        <li key="forward" onClick={() => clickHandler(currentPage + 1)}>
          &gt;
        </li>
      ) : (
        <li />
      )}
    </div>
  )
}

export default Pager
