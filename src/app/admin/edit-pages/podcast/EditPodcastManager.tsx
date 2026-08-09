"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import type { Route } from "next"

import type Podcast from "@/interfaces/models/podcast"
import EditPodcastForm from "./EditPodcastForm"
import ConfirmModal from "@/components/shared/ConfirmModal"
import Pager from "@/components/search/Pager"
import { buildUrl } from "@/lib/app"
import styles from "./page.module.scss"

type Props = {
  podcasts: Podcast[]
}

type EditionRange = { label: string; min: number; max: number }

const RANGE_SIZE = 50
const PAGE_SIZE = 10

const podcastKey = (podcast: Pick<Podcast, "number" | "is_special">) =>
  `${podcast.number}-${podcast.is_special}`

// newest range first, e.g. 151–200, 101–150, ... only for ranges that hold
// at least one podcast.
const buildRanges = (numbers: number[]): EditionRange[] => {
  if (numbers.length === 0) {
    return []
  }
  const min = Math.min(...numbers)
  const max = Math.max(...numbers)
  const ranges: EditionRange[] = []
  for (
    let top = Math.ceil(max / RANGE_SIZE) * RANGE_SIZE;
    top > min - RANGE_SIZE;
    top -= RANGE_SIZE
  ) {
    const lo = top - RANGE_SIZE + 1
    const hi = top
    if (numbers.some((n) => n >= lo && n <= hi)) {
      ranges.push({ label: `${lo}–${hi}`, min: lo, max: hi })
    }
  }
  return ranges
}

const rangeForNumber = (n: number): EditionRange => {
  const hi = Math.ceil(n / RANGE_SIZE) * RANGE_SIZE
  const lo = hi - RANGE_SIZE + 1
  return { label: `${lo}–${hi}`, min: lo, max: hi }
}

const podcastTitleText = (podcast: Podcast): string => {
  if (podcast.special_title) {
    return podcast.special_title
  }
  const base = `f:p podcast episode ${podcast.number}`
  return podcast.recording_artist
    ? `${base} by ${podcast.recording_artist}`
    : base
}

const EditPodcastManager = ({ podcasts }: Props) => {
  const router = useRouter()
  const [items, setItems] = useState(podcasts)
  const [podcastToEdit, setPodcastToEdit] = useState<Podcast | null>(null)
  const [deletingKey, setDeletingKey] = useState<string | null>(null)
  const [deleteError, setDeleteError] = useState<string | null>(null)
  const [podcastToDelete, setPodcastToDelete] = useState<Podcast | null>(null)
  const [justSavedKey, setJustSavedKey] = useState<string | null>(null)
  const [highlightKey, setHighlightKey] = useState<string | null>(null)
  const highlightRowRef = useRef<HTMLDivElement>(null)
  const podcastSectionRef = useRef<HTMLElement>(null)

  const ranges = useMemo(
    () => buildRanges(items.map((item) => item.number)),
    [items]
  )
  const [selectedRange, setSelectedRange] = useState<EditionRange | null>(
    ranges[0] ?? null
  )
  const [currentPage, setCurrentPage] = useState(0)

  useEffect(() => {
    setItems(podcasts)
  }, [podcasts])

  // keep a valid range selected as the data changes
  useEffect(() => {
    if (ranges.length === 0) {
      setSelectedRange(null)
      return
    }
    setSelectedRange((current) => {
      if (
        current &&
        ranges.some((r) => r.min === current.min && r.max === current.max)
      ) {
        return current
      }
      return ranges[0]
    })
  }, [ranges])

  const rangeItems = useMemo(() => {
    const inRange = selectedRange
      ? items.filter(
          (item) =>
            item.number >= selectedRange.min && item.number <= selectedRange.max
        )
      : items
    return [...inRange].sort((a, b) => b.number - a.number)
  }, [items, selectedRange])

  const pages = Math.ceil(rangeItems.length / PAGE_SIZE)
  const pagedItems = rangeItems.slice(
    currentPage * PAGE_SIZE,
    currentPage * PAGE_SIZE + PAGE_SIZE
  )

  useEffect(() => {
    if (pages > 0 && currentPage > pages - 1) {
      setCurrentPage(pages - 1)
    }
  }, [currentPage, pages])

  // after a save, once the refreshed podcast is in the selected range, page to
  // it and highlight it so a just-saved podcast is never lost from view
  useEffect(() => {
    if (!justSavedKey) {
      return
    }
    const index = rangeItems.findIndex(
      (podcast) => podcastKey(podcast) === justSavedKey
    )
    if (index === -1) {
      return
    }
    setCurrentPage(Math.floor(index / PAGE_SIZE))
    setHighlightKey(justSavedKey)
    setJustSavedKey(null)
  }, [rangeItems, justSavedKey])

  useEffect(() => {
    if (!highlightKey) {
      return
    }
    const frame = requestAnimationFrame(() => {
      highlightRowRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      })
    })
    const timer = setTimeout(() => setHighlightKey(null), 3000)
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(timer)
    }
  }, [highlightKey])

  const handleEdit = (podcast: Podcast) => {
    setDeleteError(null)
    setPodcastToEdit(podcast)
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: "smooth" })
    })
  }

  const requestDelete = (podcast: Podcast) => {
    setDeleteError(null)
    setPodcastToDelete(podcast)
  }

  const confirmDelete = async () => {
    if (!podcastToDelete) {
      return
    }

    const key = podcastKey(podcastToDelete)
    setDeletingKey(key)
    setDeleteError(null)

    try {
      const response = await fetch(
        `/api/admin/podcast/${podcastToDelete.number}/${podcastToDelete.is_special}`,
        { method: "DELETE" }
      )
      const data = (await response.json()) as { error?: string }
      if (!response.ok) {
        setDeleteError(data.error ?? "failed to delete podcast")
        return
      }

      setItems((current) => current.filter((item) => podcastKey(item) !== key))
      if (podcastToEdit && podcastKey(podcastToEdit) === key) {
        setPodcastToEdit(null)
      }
      setPodcastToDelete(null)
      router.refresh()
    } catch (error) {
      setDeleteError(
        error instanceof Error ? error.message : "failed to delete podcast"
      )
    } finally {
      setDeletingKey(null)
    }
  }

  const renderTitle = (podcast: Podcast) => {
    if (podcast.special_title) {
      return podcast.special_title
    }
    const base = `f:p podcast episode ${podcast.number}`
    if (!podcast.recording_artist) {
      return base
    }
    return (
      <>
        {base} by{" "}
        {podcast.slug ? (
          <Link
            className="clickLink"
            href={`/p/${podcast.slug}` as Route}
            title={buildUrl(`p/${podcast.slug}`)}
          >
            {podcast.recording_artist}
          </Link>
        ) : (
          podcast.recording_artist
        )}
      </>
    )
  }

  const handlePagerChange = (page: number) => {
    setCurrentPage(page)
    requestAnimationFrame(() => {
      podcastSectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    })
  }

  return (
    <>
      <div>
        <EditPodcastForm
          podcastToEdit={podcastToEdit}
          onCancelEdit={() => setPodcastToEdit(null)}
          onSaved={(saved) => {
            setPodcastToEdit(null)
            setSelectedRange(rangeForNumber(saved.number))
            setCurrentPage(0)
            setJustSavedKey(podcastKey(saved))
          }}
        />
      </div>

      <section ref={podcastSectionRef} className={styles.podcastSection}>
        <h2>podcasts</h2>

        {ranges.length > 1 && (
          <div className={styles.editionTabs}>
            {ranges.map((r) => {
              const isActive =
                !!selectedRange &&
                selectedRange.min === r.min &&
                selectedRange.max === r.max
              return (
                <button
                  key={r.label}
                  type="button"
                  className={`${styles.editionTab} ${
                    isActive ? styles.editionTabActive : ""
                  }`}
                  onClick={() => {
                    setSelectedRange(r)
                    setCurrentPage(0)
                  }}
                >
                  {r.label}
                </button>
              )
            })}
          </div>
        )}

        <div className={styles.podcastTable}>
          {pagedItems.map((podcast) => {
            const key = podcastKey(podcast)
            const isEditing =
              !!podcastToEdit && podcastKey(podcastToEdit) === key
            const isHighlight = highlightKey === key
            return (
              <div
                key={key}
                ref={isHighlight ? highlightRowRef : undefined}
                className={`${styles.podcastRow} ${
                  isEditing ? styles.podcastRowEditing : ""
                } ${isHighlight ? styles.podcastRowHighlight : ""}`}
              >
                <span className={styles.podcastNumber}>#{podcast.number}</span>
                <span className={styles.podcastTitle}>
                  {renderTitle(podcast)}
                </span>
                <span className={styles.podcastActions}>
                  <button type="button" onClick={() => handleEdit(podcast)}>
                    edit
                  </button>
                  <button type="button" onClick={() => requestDelete(podcast)}>
                    delete
                  </button>
                </span>
              </div>
            )
          })}
        </div>

        {pages > 1 && (
          <Pager
            pages={pages}
            currentPage={currentPage}
            setCurrentPage={handlePagerChange}
            scrollToTopOnChange={false}
          />
        )}
      </section>

      {podcastToDelete && (
        <ConfirmModal
          heading="delete podcast?"
          confirmLabel={deletingKey ? "deleting…" : "delete podcast"}
          error={deleteError}
          busy={deletingKey !== null}
          onConfirm={confirmDelete}
          onCancel={() => {
            setPodcastToDelete(null)
            setDeleteError(null)
          }}
        >
          this will permanently remove {podcastTitleText(podcastToDelete)}.
        </ConfirmModal>
      )}
    </>
  )
}

export default EditPodcastManager
