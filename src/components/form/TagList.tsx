import Image from "next/image"
import classnames from "classnames"

import SortableFieldList from "@/components/shared/SortableFieldList"
import ErrorMark from "@/components/form/ErrorMark"
import clearSymbol from "../../../public/symbols/clearSymbol.svg"
import xSymbolError from "../../../public/symbols/xSymbolError.svg"
import searchStyles from "../search/search.module.scss"
import profileStyles from "@/app/member/profile-settings/ProfileSettingsForm.module.scss"

interface TagItem {
  key: string
  label: string
}

interface Props {
  items: TagItem[]
  tagStyle: string
  onRemove: (index: number) => void
  onReorder?: (items: TagItem[]) => void
  // the "!" replaces this pill's grip
  markedIndex?: number
}

export default function TagList({
  items,
  tagStyle,
  onRemove,
  onReorder,
  markedIndex,
}: Props) {
  if (items.length === 0) {
    return null
  }

  const tagClass = (index: number) =>
    classnames(
      searchStyles.tag,
      tagStyle,
      index === markedIndex && searchStyles.tagMarked
    )
  const removeSymbol = (index: number) =>
    index === markedIndex ? xSymbolError : clearSymbol

  if (!onReorder) {
    return (
      <div className={profileStyles.tagContainer}>
        {items.map(({ key, label }, index) => (
          <div key={key} className={tagClass(index)}>
            {index === markedIndex && (
              <ErrorMark className={searchStyles.tagMark} />
            )}
            <span>{label}</span>
            <Image
              src={removeSymbol(index)}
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
            <div className={tagClass(index)}>
              {index === markedIndex ? (
                <ErrorMark className={searchStyles.tagMark} />
              ) : (
                <svg
                  width="7"
                  height="12"
                  viewBox="0 0 10 16"
                  aria-hidden="true"
                  style={{
                    flex: "0 0 auto",
                    marginRight: 4,
                  }}
                >
                  <circle cx="2" cy="2" r="1.5" />
                  <circle cx="8" cy="2" r="1.5" />
                  <circle cx="2" cy="8" r="1.5" />
                  <circle cx="8" cy="8" r="1.5" />
                  <circle cx="2" cy="14" r="1.5" />
                  <circle cx="8" cy="14" r="1.5" />
                </svg>
              )}
              <span>{item.label}</span>
              <Image
                src={removeSymbol(index)}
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
