import type { PageSize } from "@/interfaces/models/search"

import PageSizeSelector from "./PageSizeSelector"

interface Props {
  term: string
  setTerm: (term: string) => void
  pageSize: PageSize
  setPageSize: (size: PageSize) => void
}

const SearchHeader = (props: Props) => {
  const { term, setTerm } = props

  return (
    <div>
      <input
        type="text"
        value={term}
        onChange={(ev) => setTerm(ev.currentTarget.value)}
      />
      <PageSizeSelector
        pageSize={props.pageSize}
        setPageSize={props.setPageSize}
      />
      <div></div>
    </div>
  )
}

export default SearchHeader
