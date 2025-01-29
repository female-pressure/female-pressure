import type { Genres, WorkFields } from "@/interfaces/models/search"

interface Props {
  filter: Genres | WorkFields
}

const FilterTree = (props: Props) => (
  <div>
    {Object.entries(props.filter).map(([key]) => (
      <li>{key}</li>
    ))}
  </div>
)

export default FilterTree
