import classnames from "classnames"

import SortableFieldList from "@/components/shared/SortableFieldList"
import ErrorMark from "@/components/form/ErrorMark"
import clearSymbol from "../../../public/symbols/clearSymbol.svg"
import MaskedIcon from "@/components/shared/MaskedIcon"
import IconButton from "@/components/shared/IconButton"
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
  const removeColor = (index: number) =>
    index === markedIndex ? "var(--fp-error)" : "black"

  if (!onReorder) {
    return (
      <div className={profileStyles.tagContainer}>
        {items.map(({ key, label }, index) => (
          <div key={key} className={tagClass(index)}>
            {index === markedIndex && (
              <>
                <ErrorMark className={searchStyles.tagMark} />
                <span className="visuallyHidden">marked entry:</span>
              </>
            )}
            <span>{label}</span>
            <IconButton
              label={`remove ${label}`}
              onClick={() => onRemove(index)}
            >
              <MaskedIcon
                src={clearSymbol}
                className={searchStyles.removeTagButton}
                width={15}
                height={15}
                color={removeColor(index)}
              />
            </IconButton>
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
                <>
                  <ErrorMark className={searchStyles.tagMark} />
                  <span className="visuallyHidden">marked entry:</span>
                </>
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
              <IconButton
                label={`remove ${item.label}`}
                onClick={() => onRemove(index)}
                onPointerDown={(e) => e.stopPropagation()}
                onKeyDown={(e) => e.stopPropagation()}
              >
                <MaskedIcon
                  src={clearSymbol}
                  className={searchStyles.removeTagButton}
                  width={15}
                  height={15}
                  color={removeColor(index)}
                />
              </IconButton>
            </div>
          )
        }}
      />
    </div>
  )
}
