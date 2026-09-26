"use client"

import { useEffect, useMemo, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import type { Route } from "next"

import type Podcast from "@/interfaces/models/podcast"
import EditPodcastForm from "./EditPodcastForm"
import RefetchPanel from "./RefetchPanel"
import ConfirmModal from "@/components/shared/ConfirmModal"
import Flash from "@/components/shared/Flash"
import { useFlash } from "@/hooks/useFlash"
import { useHighlightRow } from "@/hooks/useHighlightRow"
import { useRowDelete } from "@/hooks/useRowDelete"
import { deleteJson } from "@/lib/http"
import SearchInput from "@/components/search/SearchInput"
import tabStyles from "@/styles/catalog-editor.module.scss"
import { buildUrl, ownAssetSrc } from "@/lib/app"
import {
  buildEditionRanges,
  editionRangeFor,
  type EditionRange,
} from "@/lib/podcastEditions"
import {
  buildPodcastSearchEntry,
  matchPodcasts,
  flattenForSearch,
} from "@/lib/search"
import styles from "./page.module.scss"

type Props = {
  podcasts: Podcast[]
  // set from ?term=, so a deep link can open the page already filtered
  initialSearchTerm?: string
}

const podcastKey = (podcast: Pick<Podcast, "number" | "is_special">) =>
  `${podcast.number}-${podcast.is_special}`

const publicEpisodeHref = (episodeNumber: number) =>
  `/projects/podcast?term=${encodeURIComponent(`#${episodeNumber}`)}` as Route

const podcastTitleText = (podcast: Podcast): string => {
  if (podcast.special_title) {
    return podcast.special_title
  }
  const base = `f:p podcast episode ${podcast.number}`
  return podcast.recording_artist
    ? `${base} by ${podcast.recording_artist}`
    : base
}

const EditPodcastManager = ({ podcasts, initialSearchTerm = "" }: Props) => {
  const router = useRouter()
  const { flash, clearFlash, deleteSuccess } = useFlash()
  const [items, setItems] = useState(podcasts)
  const [podcastToEdit, setPodcastToEdit] = useState<Podcast | null>(null)
  const {
    itemToDelete: podcastToDelete,
    deletingKey,
    deleteError,
    clearDeleteError,
    requestDelete,
    cancelDelete,
    confirmDelete,
  } = useRowDelete<Podcast>({
    keyOf: podcastKey,
    request: (item) =>
      deleteJson(`/api/admin/podcast/${item.number}/${item.is_special}`),
    onDeleted: (item) => {
      const key = podcastKey(item)
      setItems((current) => current.filter((row) => podcastKey(row) !== key))
      if (podcastToEdit && podcastKey(podcastToEdit) === key) {
        setPodcastToEdit(null)
      }
      deleteSuccess("podcast deleted")
      router.refresh()
    },
    errorMessage: "failed to delete podcast",
  })
  const [searchTerm, setSearchTerm] = useState(initialSearchTerm)

  const [tab, setTab] = useState<"edit" | "list">(
    initialSearchTerm ? "list" : "edit"
  )
  const [justSavedKey, setJustSavedKey] = useState<string | null>(null)
  const [isFormDirty, setIsFormDirty] = useState(false)
  const [leaveRequested, setLeaveRequested] = useState(false)
  const { highlightKey, setHighlightKey, highlightRowRef } = useHighlightRow()

  const ranges = useMemo(
    () => buildEditionRanges(items.map((item) => item.number)),
    [items]
  )
  const [selectedRange, setSelectedRange] = useState<EditionRange | null>(
    ranges[0] ?? null
  )

  useEffect(() => {
    setItems(podcasts)
  }, [podcasts])

  // keep a valid selection as the data changes; null means the "all" chip and
  // must be preserved (don't snap it back to a range)
  useEffect(() => {
    setSelectedRange((current) => {
      if (current === null) {
        return null
      }
      if (ranges.some((r) => r.min === current.min && r.max === current.max)) {
        return current
      }
      return ranges[0] ?? null
    })
  }, [ranges])

  // a normalized search blob per podcast: number, artist, special title, member
  // display name, tracklist, and the description with its html tags stripped
  const searchIndex = useMemo(
    () =>
      new Map(
        items.map((podcast) => [
          podcastKey(podcast),
          buildPodcastSearchEntry(podcast),
        ])
      ),
    [items]
  )

  const searchNeedle = flattenForSearch(searchTerm.trim())
  const isSearching = searchNeedle !== ""

  // what the step buttons walk. the edition tab narrows the list below but
  // not the walk, so stepping crosses from #151 to #150.
  const stepItems = useMemo(() => {
    const base = isSearching
      ? matchPodcasts(
          items,
          (item) => searchIndex.get(podcastKey(item)),
          searchTerm
        )
      : items
    return [...base].sort((a, b) => b.number - a.number)
  }, [items, isSearching, searchTerm, searchIndex])

  const rangeItems = useMemo(() => {
    // while searching, span every edition range; otherwise honour the selected
    // range tab
    if (isSearching || !selectedRange) {
      return stepItems
    }
    return stepItems.filter(
      (item) =>
        item.number >= selectedRange.min && item.number <= selectedRange.max
    )
  }, [stepItems, selectedRange, isSearching])

  // after a save, highlight the refreshed podcast once it is in the selected
  // range, so it is never lost from view; the highlight scrolls to it
  useEffect(() => {
    if (!justSavedKey) {
      return
    }
    if (!rangeItems.some((podcast) => podcastKey(podcast) === justSavedKey)) {
      return
    }
    setHighlightKey(justSavedKey)
    setJustSavedKey(null)
  }, [rangeItems, justSavedKey])

  const leaveToList = () => {
    // the key first: clearing the edit takes it away
    const key = podcastToEdit ? podcastKey(podcastToEdit) : null
    setLeaveRequested(false)
    setPodcastToEdit(null)
    setTab("list")
    if (key) {
      setHighlightKey(key)
    }
  }

  const loadForEdit = (podcast: Podcast) => {
    clearDeleteError()
    setPodcastToEdit(podcast)
    setTab("edit")
  }

  const handleEdit = (podcast: Podcast) => {
    loadForEdit(podcast)
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: "smooth" })
    })
  }

  // the episodes either side of the one being edited, newest first
  const editIndex = podcastToEdit
    ? stepItems.findIndex(
        (item) => podcastKey(item) === podcastKey(podcastToEdit)
      )
    : -1
  const previousPodcast = editIndex > 0 ? stepItems[editIndex - 1] : null
  const nextPodcast =
    editIndex >= 0 && editIndex < stepItems.length - 1
      ? stepItems[editIndex + 1]
      : null

  const handleStep = (podcast: Podcast) => {
    // move the edition tab along, so the list still holds the episode
    if (
      selectedRange &&
      (podcast.number < selectedRange.min || podcast.number > selectedRange.max)
    ) {
      setSelectedRange(editionRangeFor(podcast.number))
    }
    // no scroll here: the form scrolls to the recording artist once loaded
    loadForEdit(podcast)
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

  const handleSearchChange = (value: string) => {
    setSearchTerm(value)
  }

  return (
    <>
      <div className={tabStyles.tabToggle}>
        <button
          type="button"
          className={`${tabStyles.tabButton} ${
            tab === "edit" ? tabStyles.tabButtonActive : ""
          }`}
          onClick={() => setTab("edit")}
        >
          add or edit
        </button>
        <button
          type="button"
          className={`${tabStyles.tabButton} ${
            tab === "list" ? tabStyles.tabButtonActive : ""
          }`}
          onClick={() => {
            if (tab === "list") {
              return
            }
            if (isFormDirty) {
              setLeaveRequested(true)
              return
            }
            leaveToList()
          }}
        >
          all podcasts
        </button>
      </div>

      {tab === "edit" && (
        <div>
          <EditPodcastForm
            podcastToEdit={podcastToEdit}
            previousPodcast={previousPodcast}
            nextPodcast={nextPodcast}
            onStep={handleStep}
            onCancelEdit={leaveToList}
            onDirtyChange={setIsFormDirty}
            leaveRequested={leaveRequested}
            onLeaveCancel={() => setLeaveRequested(false)}
            onSaved={(saved) => {
              setLeaveRequested(false)
              setPodcastToEdit(null)
              setSearchTerm("")
              setSelectedRange(editionRangeFor(saved.number))
              setJustSavedKey(podcastKey(saved))
              setTab("list")
            }}
          />
          <RefetchPanel
            podcasts={items}
            onFinished={() => router.refresh()}
            onShowEpisode={(episode) => {
              // the link check deep link's route without a reload: list,
              // search for the number, highlight the row
              setTab("list")
              setSearchTerm(`#${episode.number}`)
              setHighlightKey(podcastKey(episode))
            }}
          />
        </div>
      )}

      {tab === "list" && (
        <section className={styles.podcastSection}>
          <Flash flash={flash} onClear={clearFlash} />

          <div className={styles.searchRow}>
            <div className={styles.searchControl}>
              <SearchInput
                type="full-width"
                placeholder="search podcasts by #number, artist, title, member or tracklist…"
                value={searchTerm}
                onChange={handleSearchChange}
              />
            </div>
            {isSearching && (
              <div className={styles.searchCount}>
                showing {rangeItems.length} of {items.length}
              </div>
            )}
          </div>

          {!isSearching && ranges.length > 1 && (
            <div className={styles.editionTabs}>
              <button
                type="button"
                className={`${styles.editionTab} ${
                  selectedRange === null ? styles.editionTabActive : ""
                }`}
                onClick={() => setSelectedRange(null)}
              >
                all
              </button>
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
                    onClick={() => setSelectedRange(r)}
                  >
                    {r.label}
                  </button>
                )
              })}
            </div>
          )}

          <div className={styles.podcastTable}>
            {rangeItems.length === 0 && (
              <div className={styles.emptyRow}>
                {isSearching ? "no matching podcasts…" : "no podcasts yet…"}
              </div>
            )}
            {rangeItems.map((podcast) => {
              const key = podcastKey(podcast)
              const isEditing =
                !!podcastToEdit && podcastKey(podcastToEdit) === key
              const isHighlight = highlightKey === key
              const coverSrc = ownAssetSrc(podcast.cover)
              // note when a match came from a field not shown in the row
              const entry = searchIndex.get(key)
              const inTracklist =
                isSearching && !!entry && entry.tracklist.includes(searchNeedle)
              const inDescription =
                isSearching &&
                !!entry &&
                entry.description.includes(searchNeedle)
              const quotedTerm = `“${searchTerm.trim()}”`
              const foundNote =
                inTracklist && inDescription
                  ? `found ${quotedTerm} in tracklist and description`
                  : inTracklist
                    ? `found ${quotedTerm} in tracklist`
                    : inDescription
                      ? `found ${quotedTerm} in description`
                      : null
              return (
                <div
                  key={key}
                  ref={isHighlight ? highlightRowRef : undefined}
                  className={`${styles.podcastRow} ${
                    isEditing ? styles.podcastRowEditing : ""
                  } ${isHighlight ? styles.podcastRowHighlight : ""}`}
                >
                  <span className={styles.podcastCover}>
                    {coverSrc ? (
                      <Image
                        src={coverSrc}
                        alt={`podcast #${podcast.number} cover`}
                        width={80}
                        height={80}
                        unoptimized
                      />
                    ) : (
                      <span>no cover</span>
                    )}
                  </span>
                  <span className={styles.podcastNumber}>
                    #{podcast.number}
                  </span>
                  <span className={styles.podcastTitle}>
                    {renderTitle(podcast)}
                    <Link
                      className={styles.publicEpisodeLink}
                      href={publicEpisodeHref(podcast.number)}
                      title={buildUrl("projects/podcast", {
                        term: `#${podcast.number}`,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      view public episode
                    </Link>
                    {foundNote && (
                      <span className={styles.foundNote}>{foundNote}</span>
                    )}
                  </span>
                  <span className={styles.podcastActions}>
                    <button type="button" onClick={() => handleEdit(podcast)}>
                      edit
                    </button>
                    <button
                      type="button"
                      onClick={() => requestDelete(podcast)}
                    >
                      delete
                    </button>
                  </span>
                </div>
              )
            })}
          </div>
        </section>
      )}

      {podcastToDelete && (
        <ConfirmModal
          heading="delete podcast?"
          confirmLabel={deletingKey ? "deleting…" : "delete podcast"}
          error={deleteError}
          busy={deletingKey !== null}
          onConfirm={confirmDelete}
          onCancel={cancelDelete}
        >
          this will permanently remove {podcastTitleText(podcastToDelete)}
        </ConfirmModal>
      )}
    </>
  )
}

export default EditPodcastManager
