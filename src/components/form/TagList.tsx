import Image from "next/image"
import classnames from "classnames"

import clearSymbol from "../../../public/symbols/clearSymbol.svg"
import searchStyles from "../search/search.module.scss"
import profileStyles from "../../app/member/profile-settings/ProfileSettingsForm.module.scss"

interface Props {
  items: { key: string; label: string }[]
  tagStyle: string
  onRemove: (index: number) => void
}

export default function TagList({ items, tagStyle, onRemove }: Props) {
  if (items.length === 0) {
    return null
  }
  return (
    <div className={profileStyles.tagContainer}>
      {items.map(({ key, label }, index) => (
        <div key={key} className={classnames(searchStyles.tag, tagStyle)}>
          <span>{label}</span>
          <Image
            src={clearSymbol}
            alt="clear symbol"
            className={searchStyles.removeTagButton}
            width={15}
            height={15}
            onClick={() => onRemove(index)}
          />
        </div>
      ))}
    </div>
  )
}
