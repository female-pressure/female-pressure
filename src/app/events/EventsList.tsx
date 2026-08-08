"use client"

import React, { useEffect, useState } from "react"
import Link from "next/link"
import type { Route } from "next"

import { formatDate } from "@/lib/timeFormat"
import { buildUrl } from "@/lib/app"
import { COMING_SOON_INFO, COMING_SOON_LABEL } from "@/lib/events"
import type Events from "@/interfaces/models/events"
import type { PageSize } from "@/interfaces/models/search"
import Pager from "@/components/search/Pager"
import PageSizeSelector from "@/components/search/PageSizeSelector"
import styles from "./events.module.scss"
import searchStyles from "@/components/search/search.module.scss"

const eventKey = (event: Events) =>
  `${event.date} ${event.event} ${event.location}`

const EventsList = ({ events }: { events: Events[] }) => {
  const [showPast, setShowPast] = useState(false)
  const [pageSize, setPageSize] = useState<PageSize>(10)
  const [currentPage, setCurrentPage] = useState(0)

  const handlePageSizeChange = (nextPageSize: PageSize) => {
    setPageSize(nextPageSize)
    setCurrentPage(0)
  }

  const today = new Date().toISOString().slice(0, 10)
  const upcoming = events.filter((event) => event.date >= today)
  const past = events.filter((event) => event.date < today).reverse()

  const pastPages = pageSize === "all" ? 0 : Math.ceil(past.length / pageSize)
  const pagedPast =
    pageSize === "all"
      ? past
      : past.slice(currentPage * pageSize, currentPage * pageSize + pageSize)

  useEffect(() => {
    if (pastPages > 0 && currentPage > pastPages - 1) {
      setCurrentPage(pastPages - 1)
    }
  }, [currentPage, pastPages])

  const renderEvent = (item: Events) => (
    <div className={styles.eventItem} key={eventKey(item)}>
      <div>
        <p className={styles.eventDate}>{formatDate(new Date(item.date))}</p>
      </div>
      <div className={styles.eventContent}>
        <p className={styles.eventTitle}>
          {item.event} @{" "}
          {item.loc_link ? (
            <Link
              className="clickLink"
              href={item.loc_link as Route}
              title={item.loc_link}
              target="_blank"
              rel="noopener noreferrer"
            >
              {item.location}
            </Link>
          ) : (
            item.location
          )}
          {item.city ? `, ${item.city}` : null}
        </p>
        <p className={styles.eventDescription}>
          [{item.start_word}{" "}
          {item.lineup.map((artist, index) => (
            <React.Fragment key={`${artist.artist}-${index}`}>
              {artist.slug ? (
                <Link
                  className="clickLink"
                  href={`/p/${artist.slug}` as Route}
                  title={buildUrl(`p/${artist.slug}`)}
                >
                  {artist.artist}
                </Link>
              ) : (
                artist.artist
              )}
              {artist.delimiter}
            </React.Fragment>
          ))}
          ]
        </p>
        {item.info === COMING_SOON_INFO ? (
          <p className={styles.eventInfo}>{COMING_SOON_LABEL}</p>
        ) : item.info ? (
          <p className={styles.eventInfo}>
            more info at:{" "}
            {item.info_link ? (
              <Link
                className="clickLink"
                href={item.info_link as Route}
                title={item.info_link}
                target="_blank"
                rel="noopener noreferrer"
              >
                {item.info}
              </Link>
            ) : (
              item.info
            )}
          </p>
        ) : null}
      </div>
    </div>
  )

  return (
    <>
      <div>
        {upcoming.length > 0 ? (
          upcoming.map(renderEvent)
        ) : (
          <p>no upcoming events</p>
        )}
        {showPast && (
          <>
            <h2 className={styles.pastEventsHeading}>past events</h2>
            <p className={styles.pastEventsNote}>
              this is only a partial archive, it will grow over time.
            </p>
            <div
              className={`${searchStyles.pageSizeContainer} ${styles.pastPageSize}`}
            >
              show:{" "}
              <PageSizeSelector
                pageSize={pageSize}
                setPageSize={handlePageSizeChange}
              />
            </div>
            <div>{pagedPast.map(renderEvent)}</div>
            {pastPages > 1 && (
              <>
                <Pager
                  pages={pastPages}
                  currentPage={currentPage}
                  setCurrentPage={setCurrentPage}
                />
                <div
                  className={searchStyles.showAllPagesBtn}
                  onClick={() => handlePageSizeChange("all")}
                >
                  show all
                </div>
              </>
            )}
          </>
        )}
      </div>
      {past.length > 0 && (
        <button
          type="button"
          className={styles.pastEventsButton}
          onClick={() => setShowPast((current) => !current)}
        >
          {showPast ? "hide past events" : "show past events"}
        </button>
      )}
    </>
  )
}

export default EventsList
