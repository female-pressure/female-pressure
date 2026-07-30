"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import Link from "next/link"
import styles from "./podcast.module.scss"
import { range } from "@/lib/lists"
import type Podcast from "@/interfaces/models/podcast"
import { isPodcastEmbed, isPodcastIframeHtml } from "@/lib/podcastSoundcloud"
import ClampedContent from "@/components/shared/ClampedContent"

type Props = {
  items: Podcast[]
}

const RANGE_SIZE = 50
const PAGE_SIZE = 5
const PAGER_WINDOW = 10
const HEADER_OFFSET = 200

const buildRanges = (
  numbers: number[]
): { label: string; min: number; max: number }[] => {
  if (numbers.length === 0) {
    return []
  }
  const min = Math.min(...numbers)
  const max = Math.max(...numbers)
  const ranges: { label: string; min: number; max: number }[] = []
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

const isEmbedUrl = (value: string): boolean => isPodcastEmbed(value)

export default function PodcastClient({ items }: Props) {
  const listRef = useRef<HTMLDivElement>(null)

  const numbers = useMemo(
    () => Array.from(new Set(items.map((item) => item.number))),
    [items]
  )
  const ranges = useMemo(() => buildRanges(numbers), [numbers])

  const [selectedRange, setSelectedRange] = useState<{
    min: number
    max: number
  } | null>(ranges[0] ?? null)
  const [currentPage, setCurrentPage] = useState(0)
  const [shouldScroll, setShouldScroll] = useState(false)

  const filteredItems = selectedRange
    ? items.filter(
        (item) =>
          item.number >= selectedRange.min && item.number <= selectedRange.max
      )
    : items

  const totalPages = Math.ceil(filteredItems.length / PAGE_SIZE)
  const pagedItems = filteredItems.slice(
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

  const goToPage = (page: number) => {
    setCurrentPage(page)
    setShouldScroll(true)
  }

  const handleRangeSelect = (r: { min: number; max: number } | null) => {
    setSelectedRange(r)
    setCurrentPage(0)
  }

  const firstPage =
    totalPages > PAGER_WINDOW && currentPage > PAGER_WINDOW / 2
      ? Math.min(totalPages - PAGER_WINDOW, currentPage - PAGER_WINDOW / 2)
      : 0
  const lastPage = Math.min(firstPage + PAGER_WINDOW, totalPages)

  return (
    <>
      <div className={styles.podcastFilter}>
        <button
          onClick={() => handleRangeSelect(null)}
          className={selectedRange === null ? styles.active : ""}
        >
          all
        </button>
        {ranges.map((r) => (
          <button
            key={r.label}
            onClick={() => handleRangeSelect(r)}
            className={
              selectedRange?.min === r.min && selectedRange?.max === r.max
                ? styles.active
                : ""
            }
          >
            {r.label}
          </button>
        ))}
      </div>

      <div className={styles.podcastList} ref={listRef}>
        {pagedItems.map((item) => {
          const title =
            item.is_special && item.special_title ? item.special_title : null
          const artistName = item.recording_artist ? (
            item.slug ? (
              <Link
                href={`/p/${item.slug}`}
                className={styles.podcastArtistLink}
              >
                {item.recording_artist}
              </Link>
            ) : (
              <span>{item.recording_artist}</span>
            )
          ) : null

          return (
            <div
              key={`${item.number}-${item.is_special ? "special" : "regular"}`}
              className={styles.podcastItem}
            >
              <div className={styles.podcastHeader}>
                <div className={styles.podcastHeaderMain}>
                  <span className={styles.podcastNumber}>
                    podcast #{item.number}
                  </span>
                  {title && (
                    <span className={styles.podcastTitle}>{title}</span>
                  )}
                  {artistName && (
                    <span className={styles.podcastArtistDesktop}>
                      by {artistName}
                    </span>
                  )}
                </div>
                {artistName && (
                  <div className={styles.podcastArtistMobile}>
                    by {artistName}
                  </div>
                )}
              </div>

              {item.podcast_link && isPodcastIframeHtml(item.podcast_link) ? (
                <div
                  className={styles.podcastEmbed}
                  dangerouslySetInnerHTML={{ __html: item.podcast_link }}
                />
              ) : item.podcast_link && isEmbedUrl(item.podcast_link) ? (
                <div className={styles.podcastEmbed}>
                  <iframe
                    allow="autoplay"
                    src={item.podcast_link}
                    title={`podcast #${item.number}${title ? ` – ${title}` : ""}`}
                  />
                </div>
              ) : item.podcast_link ? (
                <div className={styles.podcastLinkFallback}>
                  <a
                    href={item.podcast_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={item.podcast_link}
                  >
                    listen →
                  </a>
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
                html={item.description_html}
              />

              {item.tracklist.length > 0 && (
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
                    {item.tracklist.map((track, i) => (
                      <div
                        key={i}
                        dangerouslySetInnerHTML={{ __html: track }}
                      />
                    ))}
                  </ClampedContent>
                </div>
              )}

              {item.comment && (
                <div
                  className={styles.podcastComment}
                  dangerouslySetInnerHTML={{ __html: item.comment }}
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
              <span onClick={() => goToPage(currentPage - 1)}>&lt;</span>
            ) : (
              <span />
            )}
            {range(firstPage, lastPage).map((n: number) => (
              <span
                key={n}
                onClick={() => goToPage(n)}
                className={n === currentPage ? styles.podcastPagerActive : ""}
              >
                {n + 1}
              </span>
            ))}
            {currentPage < totalPages - 1 ? (
              <span onClick={() => goToPage(currentPage + 1)}>&gt;</span>
            ) : (
              <span />
            )}
          </div>

          {/* Mobile prev/next */}
          <div className={styles.podcastPagerMobile}>
            <button
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 0}
            >
              &lt; prev
            </button>
            <span>
              {currentPage + 1} / {totalPages}
            </span>
            <button
              onClick={() => goToPage(currentPage + 1)}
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
