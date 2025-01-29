import type { Member } from "@/interfaces/models/search"

import Link from "next/link"

import style from "./SearchResultList.module.scss"

interface Props {
  total: number
  term: string
  results: Member[]
}

const SearchResultList = (props: Props) => {
  return (
    <div className={style.searchResultListTable}>
      <p>
        {props.total} for {props.term}
      </p>
      <div className={style.searchResultRow}>
        <div>name</div>
        <div>location</div>
        <div>work field</div>
        <div>genre</div>
      </div>
      {props.results.map((member, i) => (
        <div key={`result-${i}`} className={style.searchResultRow}>
          <div>
            <div>
              <Link href={`/p/${member.slug}`}>{member.name}</Link>
            </div>
            {member.aliases && <div>{member.aliases.join(", ")}</div>}
            {member.bands && <div>{member.bands.join(", ")}</div>}
          </div>
          <div>
            <div>{member.primary_location}</div>
            <div>{member.secondary_location}</div>
          </div>
          {member.workfields && <div>{member.workfields.join(", ")}</div>}
          {member.musicgenres && <div>{member.musicgenres.join(", ")}</div>}
        </div>
      ))}
    </div>
  )
}

export default SearchResultList
