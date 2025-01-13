import { range } from "../../../lib/lists"

import style from "./Pager.module.scss"

const WINDOW = 9

interface Props {
  pages: number
  currentPage: number
  setCurrentPage: (currentPage: number) => void
}

const Pager = (props: Props) => {
  const { currentPage, pages, setCurrentPage } = props
  const firstPage =
    pages > WINDOW ? Math.min(pages - WINDOW, currentPage + WINDOW - 1) : 0
  const lastPage = Math.min(currentPage + WINDOW, pages)
  return (
    <div className={style.pager}>
      {range(firstPage, lastPage).map((n: number) => (
        <li
          key={n}
          onClick={() => setCurrentPage(n)}
          className={n === currentPage ? style.active : undefined}
        >
          {n}
        </li>
      ))}
    </div>
  )
}

export default Pager
