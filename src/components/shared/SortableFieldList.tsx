import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
} from "@dnd-kit/core"
import {
  SortableContext,
  arrayMove,
  rectSortingStrategy,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { useId, useState } from "react"
import styles from "./SortableFieldList.module.scss"
import type { DragEndEvent, DragStartEvent } from "@dnd-kit/core"
import type { ComponentPropsWithRef, ReactNode } from "react"

export type DragHandleProps = ComponentPropsWithRef<"button">

interface RenderItemArgs<T> {
  item: T
  isDragging: boolean
  handleProps: DragHandleProps
}

interface SortableFieldListProps<T> {
  items: T[]
  getId: (item: T) => string
  onReorder: (items: T[]) => void
  renderItem: (args: RenderItemArgs<T>) => ReactNode
  layout?: "stack" | "wrap"
  className?: string
}

export default function SortableFieldList<T>({
  items,
  getId,
  onReorder,
  renderItem,
  layout = "stack",
  className,
}: SortableFieldListProps<T>) {
  const [activeId, setActiveId] = useState<string | null>(null)
  const dndId = useId()

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  const strategy =
    layout === "wrap" ? rectSortingStrategy : verticalListSortingStrategy

  function handleDragStart(event: DragStartEvent) {
    setActiveId(String(event.active.id))
  }

  function handleDragEnd(event: DragEndEvent) {
    setActiveId(null)
    const { active, over } = event
    if (!over || active.id === over.id) {
      return
    }
    const oldIndex = items.findIndex((item) => getId(item) === active.id)
    const newIndex = items.findIndex((item) => getId(item) === over.id)
    if (oldIndex === -1 || newIndex === -1) {
      return
    }
    onReorder(arrayMove(items, oldIndex, newIndex))
  }

  const activeItem =
    activeId != null ? items.find((item) => getId(item) === activeId) : null

  return (
    <DndContext
      id={dndId}
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={() => setActiveId(null)}
    >
      <SortableContext items={items.map(getId)} strategy={strategy}>
        <div
          className={[styles.list, styles[layout], className]
            .filter(Boolean)
            .join(" ")}
        >
          {items.map((item) => (
            <SortableItem
              key={getId(item)}
              id={getId(item)}
              item={item}
              layout={layout}
              renderItem={renderItem}
            />
          ))}
        </div>
      </SortableContext>
      <DragOverlay>
        {activeItem ? (
          <div
            className={[styles.item, styles[layout], styles.overlay]
              .filter(Boolean)
              .join(" ")}
          >
            {renderItem({
              item: activeItem,
              isDragging: true,
              handleProps: {},
            })}
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  )
}

interface SortableItemProps<T> {
  id: string
  item: T
  layout: "stack" | "wrap"
  renderItem: (args: RenderItemArgs<T>) => ReactNode
}

function SortableItem<T>({
  id,
  item,
  layout,
  renderItem,
}: SortableItemProps<T>) {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id })

  const style = {
    transform: CSS.Translate.toString(transform),
    transition,
  }

  const useHandle = layout === "stack"

  const handleProps: DragHandleProps = useHandle
    ? { ref: setActivatorNodeRef, ...attributes, ...listeners }
    : {}

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={[styles.item, styles[layout], isDragging && styles.dragging]
        .filter(Boolean)
        .join(" ")}
      {...(useHandle ? {} : attributes)}
      {...(useHandle ? {} : listeners)}
    >
      {renderItem({ item, isDragging, handleProps })}
    </div>
  )
}
