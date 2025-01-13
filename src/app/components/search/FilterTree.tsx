import type { Genre, WorkField } from "@/interfaces/models/search"

interface Props {
  filter: Genre[] | WorkField[]
}

const FilterTree = (props: Props) => (
  <div>
    {props.filter.map((f) => (
      <li>{f.label}</li>
    ))}
  </div>
)

export default FilterTree
