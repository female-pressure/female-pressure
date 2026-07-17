import Image from "next/image"
import classnames from "classnames"

import SortableFieldList from "@/components/shared/SortableFieldList"
import clearSymbol from "../../../public/symbols/clearSymbol.svg"
import searchStyles from "../search/search.module.scss"
import profileStyles from "../../app/member/profile-settings/ProfileSettingsForm.module.scss"

interface TagItem {
  key: string
  label: string
}

interface Props {
  items: TagItem[]
  tagStyle: string
  onRemove: (index: number) => void
  onReorder?: (items: TagItem[]) => void
}

export default function TagList({
  items,
  tagStyle,
  onRemove,
  onReorder,
}: Props) {
  if (items.length === 0) {
    return null
  }

  if (!onReorder) {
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

  return (
    <div className={profileStyles.tagContainer}>
      <SortableFieldList
        items={items}
        getId={(item) => item.key}
        onReorder={onReorder}
        layout="wrap"
        renderItem={({ item }) => {
          const index = items.findIndex((it) => it.key === item.key)
          return (
            <div className={classnames(searchStyles.tag, tagStyle)}>
              <span>{item.label}</span>
              <Image
                src={clearSymbol}
                alt="clear symbol"
                className={searchStyles.removeTagButton}
                width={15}
                height={15}
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => onRemove(index)}
              />
            </div>
          )
        }}
      />
    </div>
  )
}
