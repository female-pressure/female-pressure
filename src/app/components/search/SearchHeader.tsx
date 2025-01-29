import type { PageSize } from "@/interfaces/models/search"

import FilterTree from "./FilterTree"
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
      <div>
        <FilterTree filter={{}} />
        <FilterTree filter={{}} />
        <FilterTree filter={{}} />
      </div>
    </div>
  )
}

export default SearchHeader
