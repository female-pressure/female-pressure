"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import Link from "next/link"
import type { Route } from "next"

import ClampedContent from "@/components/shared/ClampedContent"
import EmbedConsentPlayer from "@/components/shared/EmbedConsentPlayer"
import SearchInput from "@/components/search/SearchInput"
import {
  buildPodcastSearchEntry,
  matchPodcasts,
  normalizeForSearch,
} from "@/lib/search"
import type Podcast from "@/interfaces/models/podcast"
import { buildPodcastCoverUrl } from "@/lib/app"
import { getPodcastEmbedSrc, isPodcastEmbed } from "@/lib/podcastSoundcloud"
import { range } from "@/lib/lists"

import styles from "./podcast.module.scss"

type PodcastClientProps = {
  items: Podcast[]
}

type EditionRange = {
  label: string
  min: number
  max: number
}

const RANGE_SIZE = 50
const PAGE_SIZE = 5
const PAGER_WINDOW = 10
const HEADER_OFFSET = 200

const podcastKey = (podcast: Pick<Podcast, "number" | "is_special">) =>
  `${podcast.number}-${podcast.is_special}`

// Build newest-first filter tabs such as 151–200 and omit empty ranges.
const buildEditionRanges = (numbers: number[]): EditionRange[] => {
  if (numbers.length === 0) {
    return []
  }

  const lowestNumber = Math.min(...numbers)
  const highestNumber = Math.max(...numbers)
  const editionRanges: EditionRange[] = []

  for (
    let upperBound = Math.ceil(highestNumber / RANGE_SIZE) * RANGE_SIZE;
    upperBound > lowestNumber - RANGE_SIZE;
    upperBound -= RANGE_SIZE
  ) {
    const lowerBound = upperBound - RANGE_SIZE + 1
    const hasPodcasts = numbers.some(
      (number) => number >= lowerBound && number <= upperBound
    )

    if (hasPodcasts) {
      editionRanges.push({
        label: `${lowerBound}–${upperBound}`,
        min: lowerBound,
        max: upperBound,
      })
    }
  }

  return editionRanges
}

export default function PodcastClient({ items }: PodcastClientProps) {
  const listRef = useRef<HTMLDivElement>(null)

  const podcastNumbers = useMemo(
    () => Array.from(new Set(items.map((item) => item.number))),
    [items]
  )
  const editionRanges = useMemo(
    () => buildEditionRanges(podcastNumbers),
    [podcastNumbers]
  )

  const [selectedRange, setSelectedRange] = useState<EditionRange | null>(
    editionRanges[0] ?? null
  )
  const [currentPage, setCurrentPage] = useState(0)
  const [shouldScroll, setShouldScroll] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")

  // a normalized haystack per episode: number, artist, special title, member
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

  const searchNeedle = normalizeForSearch(searchTerm.trim())
  const isSearching = searchNeedle !== ""

  // a search spans every edition — the range chips hide while it is active and
  // come back with the selection intact
  const visiblePodcasts = isSearching
    ? matchPodcasts(
        items,
        (item) => searchIndex.get(podcastKey(item)),
        searchTerm
      )
    : selectedRange
      ? items.filter(
          (item) =>
            item.number >= selectedRange.min && item.number <= selectedRange.max
        )
      : items

  const totalPages = Math.ceil(visiblePodcasts.length / PAGE_SIZE)
  const paginatedPodcasts = visiblePodcasts.slice(
    currentPage * PAGE_SIZE,
    (currentPage + 1) * PAGE_SIZE
  )

  useEffect(() => {
    if (!shouldScroll) {
      return
    }
    const top =
      (listRef.current?.getBoundingClientRect().top ?? 0) +
      window.scrollY -
      HEADER_OFFSET
    window.scrollTo({ top, behavior: "smooth" })
    setShouldScroll(false)
  }, [shouldScroll])

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    setShouldScroll(true)
  }

  const handleRangeSelect = (editionRange: EditionRange | null) => {
    setSelectedRange(editionRange)
    setCurrentPage(0)
  }

  const handleSearchChange = (value: string) => {
    setSearchTerm(value)
    setCurrentPage(0)
  }

  const firstPage =
    totalPages > PAGER_WINDOW && currentPage > PAGER_WINDOW / 2
      ? Math.min(totalPages - PAGER_WINDOW, currentPage - PAGER_WINDOW / 2)
      : 0
  const lastPage = Math.min(firstPage + PAGER_WINDOW, totalPages)

  return (
    <>
      <div className={styles.searchRow}>
        <div className={styles.searchBox}>
          <SearchInput
            placeholder="search by #number, artist, title or tracklist…"
            value={searchTerm}
            onChange={handleSearchChange}
            type="full-width"
          />
        </div>
        {isSearching && (
          <div className={styles.searchCount}>
            showing {visiblePodcasts.length} of {items.length}
          </div>
        )}
      </div>

      {!isSearching && (
        <div className={styles.podcastFilter}>
          <button
            onClick={() => handleRangeSelect(null)}
            className={selectedRange === null ? styles.active : ""}
          >
            all
          </button>
          {editionRanges.map((editionRange) => (
            <button
              key={editionRange.label}
              onClick={() => handleRangeSelect(editionRange)}
              className={
                selectedRange?.min === editionRange.min &&
                selectedRange?.max === editionRange.max
                  ? styles.active
                  : ""
              }
            >
              {editionRange.label}
            </button>
          ))}
        </div>
      )}

      {isSearching && visiblePodcasts.length === 0 && (
        <p className={styles.searchEmpty}>no matching podcasts…</p>
      )}

      <div className={styles.podcastList} ref={listRef}>
        {paginatedPodcasts.map((podcast) => {
          const podcastTitle =
            podcast.is_special && podcast.special_title
              ? podcast.special_title
              : null
          // note when a match came from content the row keeps clamped
          const entry = searchIndex.get(podcastKey(podcast))
          const inTracklist =
            isSearching && !!entry && entry.tracklist.includes(searchNeedle)
          const inDescription =
            isSearching && !!entry && entry.description.includes(searchNeedle)
          const quotedTerm = `“${searchTerm.trim()}”`
          const foundNote =
            inTracklist && inDescription
              ? `found ${quotedTerm} in tracklist and description`
              : inTracklist
                ? `found ${quotedTerm} in tracklist`
                : inDescription
                  ? `found ${quotedTerm} in description`
                  : null
          const artist = podcast.recording_artist ? (
            podcast.slug ? (
              <Link
                href={`/p/${podcast.slug}`}
                className={styles.podcastArtistLink}
              >
                {podcast.recording_artist}
              </Link>
            ) : (
              <span>{podcast.recording_artist}</span>
            )
          ) : null

          return (
            <div key={podcastKey(podcast)} className={styles.podcastItem}>
              <div className={styles.podcastHeader}>
                <div className={styles.podcastHeaderMain}>
                  <span className={styles.podcastNumber}>
                    podcast #{podcast.number}
                  </span>
                  {podcastTitle && (
                    <span className={styles.podcastTitle}>{podcastTitle}</span>
                  )}
                  {artist && (
                    <span className={styles.podcastArtistDesktop}>
                      by {artist}
                    </span>
                  )}
                </div>
                {artist && (
                  <div className={styles.podcastArtistMobile}>by {artist}</div>
                )}
                {foundNote && (
                  <span className={styles.foundNote}>{foundNote}</span>
                )}
              </div>

              {podcast.podcast_link && isPodcastEmbed(podcast.podcast_link) ? (
                <EmbedConsentPlayer
                  provider="soundcloud"
                  src={getPodcastEmbedSrc(podcast.podcast_link)}
                  className={styles.consentPlayer}
                  externalHref="https://soundcloud.com/femalepressure/sets/podcast"
                  allow="autoplay"
                  title={`podcast #${podcast.number}${podcastTitle ? ` – ${podcastTitle}` : ""}${podcast.recording_artist ? ` by ${podcast.recording_artist}` : ""}`}
                  cover={
                    podcast.cover ? buildPodcastCoverUrl(podcast.cover) : null
                  }
                />
              ) : podcast.podcast_link ? (
                <div className={styles.podcastLinkFallback}>
                  <Link
                    href={podcast.podcast_link as Route}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={podcast.podcast_link}
                  >
                    listen →
                  </Link>
                </div>
              ) : (
                <div className={styles.podcastUnavailable}>
                  no longer available
                </div>
              )}

              <ClampedContent
                className={styles.podcastDescription}
                toggleClassName={styles.clampToggle}
                inlineMore
                lines={4}
                moreLabel="read more"
                lessLabel="read less"
                html={podcast.description_html}
              />

              {podcast.tracklist.length > 0 && (
                <div className={styles.podcastTracklistWrapper}>
                  <span className={styles.podcastTracklistLabel}>
                    tracklist:
                  </span>
                  <ClampedContent
                    className={styles.podcastTracklist}
                    toggleClassName={styles.clampToggle}
                    lines={8}
                    moreLabel="show more"
                    lessLabel="show less"
                  >
                    {podcast.tracklist.map((track, index) => (
                      <div
                        key={index}
                        dangerouslySetInnerHTML={{ __html: track }}
                      />
                    ))}
                  </ClampedContent>
                </div>
              )}

              {podcast.comment && (
                <div
                  className={styles.podcastComment}
                  dangerouslySetInnerHTML={{ __html: podcast.comment }}
                />
              )}
            </div>
          )
        })}
      </div>

      {totalPages > 1 && (
        <>
          {/* Desktop pager */}
          <div className={styles.podcastPager}>
            {currentPage > 0 ? (
              <span onClick={() => handlePageChange(currentPage - 1)}>
                &lt;
              </span>
            ) : (
              <span />
            )}
            {range(firstPage, lastPage).map((pageIndex: number) => (
              <span
                key={pageIndex}
                onClick={() => handlePageChange(pageIndex)}
                className={
                  pageIndex === currentPage ? styles.podcastPagerActive : ""
                }
              >
                {pageIndex + 1}
              </span>
            ))}
            {currentPage < totalPages - 1 ? (
              <span onClick={() => handlePageChange(currentPage + 1)}>
                &gt;
              </span>
            ) : (
              <span />
            )}
          </div>

          {/* Mobile prev/next */}
          <div className={styles.podcastPagerMobile}>
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 0}
            >
              &lt; prev
            </button>
            <span>
              {currentPage + 1} / {totalPages}
            </span>
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages - 1}
            >
              next &gt;
            </button>
          </div>
        </>
      )}
    </>
  )
}
