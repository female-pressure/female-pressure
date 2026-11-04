"use client"

import { useState } from "react"
import { useSearchParams } from "next/navigation"
import Image from "next/image"
import classnames from "classnames"

import { buildAssetUrl } from "@/lib/app"
import { factsIntro, factsSections, networkNumbers } from "./factsData"
import { graphicsComments, numbersComments } from "./comments"
import type { FactsComment } from "./comments"

import styles from "./facts-2013.module.scss"

const graphics = [
  {
    file: "faders_labels-festivals_1.png",
    alt: "quota faders comparing female, male, and mixed ratios for labels and festivals",
    caption: "female ratios in label rosters and festival line-ups",
    credit: {
      prefix: "design by ",
      name: "Lini La Lusche",
      url: "https://elektrobox.com/",
    },
    width: 2000,
    height: 1060,
  },
  {
    file: "festivals.jpg",
    alt: "festival overview: share of women, mixed, and men acts across all countries",
    caption: "festival overview",
    credit: {
      prefix: "design by ",
      name: "Mixher",
      url: "https://marinedrouan.eu/",
    },
    width: 800,
    height: 533,
  },
  {
    file: "infographic-pourcent.svg",
    alt: "festival ratios per country",
    caption: "festival ratios per country",
    credit: {
      prefix: "design by ",
      name: "Mixher",
      url: "https://marinedrouan.eu/",
    },
    width: 2000,
    height: 4785,
  },
  {
    file: "map-pourcent-zoom.png",
    alt: "world map of women and mixed gender artists in festival line-ups, with a zoom on Europe",
    caption: "female and mixed gender artists in festival line-ups map",
    credit: {
      prefix: "design by ",
      name: "Mixher",
      url: "https://marinedrouan.eu/",
    },
    width: 2000,
    height: 1109,
  },
  {
    file: "labels.jpg",
    alt: "label overview: share of women, mixed, and men acts across all countries",
    caption: "label overview",
    credit: {
      prefix: "design by ",
      name: "Mixher",
      url: "https://marinedrouan.eu/",
    },
    width: 800,
    height: 533,
  },
  {
    file: "infographic-labels2.jpg",
    alt: "label ratios per country",
    caption: "label ratios per country",
    credit: {
      prefix: "design by ",
      name: "Mixher",
      url: "https://marinedrouan.eu/",
    },
    width: 1498,
    height: 1640,
  },
]

type Credit = {
  prefix: string
  name: string
  url?: string
  /** trailing plain text after the name, e.g. an address the name doesn't carry */
  suffix?: string
}

const CreditLine = ({ credit }: { credit: Credit }) => (
  <>
    {credit.prefix}
    {credit.url ? (
      <a
        className={styles.clickLinkFacts}
        href={credit.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        {credit.name}
      </a>
    ) : (
      credit.name
    )}
    {credit.suffix}
  </>
)

const REPORT_PDF = "pdfs/FACTS2013-femalepressure-report-03-2013.pdf"

const Comments = ({ comments }: { comments: FactsComment[] }) => {
  if (comments.length === 0) {
    return null
  }

  return (
    <section className={styles.comments}>
      <h2>comments</h2>
      <div className={styles.commentList}>
        {comments.map((comment, index) => (
          <div
            key={index}
            className={classnames(
              styles.comment,
              comment.replyTo && styles.commentReply
            )}
          >
            <p className={styles.commentMeta}>
              <span className={styles.commentAuthor}>{comment.author}</span>
              {comment.replyTo ? ` [in reply to ${comment.replyTo}]` : ""},{" "}
              {comment.date}
              {comment.time ? `, ${comment.time}` : ""}
            </p>
            <p className={styles.commentText}>{comment.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

const Facts2013Client = () => {
  // ?tab=numbers links the numbers tab, the old facts-graphic/facts2013 page
  const searchParams = useSearchParams()
  const [activeTab, setActiveTab] = useState<"graphics" | "numbers">(
    searchParams.get("tab") === "numbers" ? "numbers" : "graphics"
  )

  return (
    <>
      <p className={styles.archiveNote}>
        FACTS 2013 was the first female:pressure FACTS survey, counted and
        collected by members and published in march 2013. everything that
        followed grew out of it. this page keeps the two original blog pages as
        they stood at the time: the graphics, the counts they were built from,
        and the comments people left while the counting was still going on. the
        numbers are reproduced as they were collected, not recalculated.
      </p>

      <div className={styles.tabToggle}>
        <button
          type="button"
          className={classnames(
            styles.tabButton,
            activeTab === "graphics" && styles.tabButtonActive
          )}
          onClick={() => setActiveTab("graphics")}
        >
          graphics
        </button>
        <button
          type="button"
          className={classnames(
            styles.tabButton,
            activeTab === "numbers" && styles.tabButtonActive
          )}
          onClick={() => setActiveTab("numbers")}
        >
          numbers
        </button>
      </div>

      {activeTab === "graphics" ? (
        <section>
          <p className={styles.reportLink}>
            <a
              className={styles.clickLinkFacts}
              href={buildAssetUrl(REPORT_PDF)}
              title={buildAssetUrl(REPORT_PDF)}
              target="_blank"
              rel="noopener noreferrer"
            >
              female:pressure report 03.2013 [pdf]
            </a>
            . made from the facts we collected by{" "}
            <a
              className={styles.clickLinkFacts}
              href="https://elektrobox.com/"
              target="_blank"
              rel="noopener noreferrer"
              title="https://elektrobox.com/"
            >
              Lini La Lusche
            </a>
            .
          </p>
          {graphics.map((graphic) => (
            <figure key={graphic.file} className={styles.graphic}>
              <Image
                className={styles.factsFigureImage}
                src={buildAssetUrl(`images/facts2013/${graphic.file}`)}
                alt={graphic.alt}
                width={graphic.width}
                height={graphic.height}
                unoptimized={true}
              />
              <figcaption className={styles.factsFigureDescription}>
                {graphic.caption}. <CreditLine credit={graphic.credit} />
              </figcaption>
            </figure>
          ))}
          <Comments comments={graphicsComments} />
        </section>
      ) : (
        <section>
          <p className={styles.numbersIntro}>{factsIntro}</p>

          {factsSections.map((section) => (
            <div key={section.number} className={styles.section}>
              <h2 className={styles.sectionTitle}>
                {section.number}. {section.title}
              </h2>
              {section.groups.map((group, groupIndex) => (
                <div key={group.country ?? groupIndex}>
                  {group.country ? (
                    <h3 className={styles.country}>{group.country}</h3>
                  ) : null}
                  <div className={styles.entryList}>
                    {group.entries.map((entry, entryIndex) => (
                      <div key={`${entry.name}-${entryIndex}`}>
                        <p className={styles.entryName}>{entry.name}</p>
                        {entry.lines.map((line, lineIndex) => (
                          <p key={lineIndex} className={styles.entryLine}>
                            {line}
                          </p>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ))}

          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>
              {networkNumbers.number}. {networkNumbers.title}
            </h2>
            <p>{networkNumbers.headline}</p>

            <h3 className={styles.country}>
              {networkNumbers.distributionLabel}
            </h3>
            <ul className={styles.plainList}>
              {networkNumbers.distribution.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>

            <ul className={styles.plainList}>
              {networkNumbers.activities.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>

            <h3 className={styles.country}>{networkNumbers.weAreLabel}</h3>
            <ul className={styles.plainList}>
              {networkNumbers.weAre.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>

          <Comments comments={numbersComments} />
        </section>
      )}
    </>
  )
}

export default Facts2013Client
