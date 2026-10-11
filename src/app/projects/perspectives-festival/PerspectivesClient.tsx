"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import classnames from "classnames"

import { buildAssetUrl, buildUrl } from "@/lib/app"
import { lineup } from "./lineupData"
import type { LineupLink } from "./lineupData"
import {
  festival2015,
  talkDays,
  talksIntro,
  workshopFee,
  workshopSections,
} from "./programmeData"
import type { ProgrammeLink } from "./programmeData"

import styles from "./perspectives.module.scss"

// no photo renders wider than its own pixel width, so small ones never go soft.
// portraits get a tighter cap: at 480 a 1:1.5 portrait runs to about 720px tall
// and dwarfs the landscape shots next to it
const MAX_PHOTO_WIDTH = 480
const MAX_PORTRAIT_WIDTH = 320

const ASSET_PATH = "images/perspectives-festival"

const POSTER = {
  file: "PERSPECTIVES-2013-poster.jpg",
  large: "PERSPECTIVES-2013-poster-large.jpg",
  alt: "PERSPECTIVES festival 2013 poster",
}

const FLYER = [
  {
    file: "PERSPECTIVES-flyer-unfolded-1.jpg",
    large: "PERSPECTIVES-flyer-unfolded-1-large.jpg",
    alt: "PERSPECTIVES festival flyer, front",
  },
  {
    file: "PERSPECTIVES-flyer-unfolded-2.jpg",
    large: "PERSPECTIVES-flyer-unfolded-2-large.jpg",
    alt: "PERSPECTIVES festival flyer, back, with the line-up",
  },
]

const Edition2013Header = () => (
  <>
    <p className={styles.dateline}>
      12-13 september 2013 :// about blank, berlin
    </p>

    <a
      href={buildAssetUrl(`${ASSET_PATH}/${POSTER.large}`)}
      title={buildAssetUrl(`${ASSET_PATH}/${POSTER.large}`)}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Image
        className={styles.leadPoster}
        src={buildAssetUrl(`${ASSET_PATH}/${POSTER.file}`)}
        alt={POSTER.alt}
        width={1400}
        height={1977}
        unoptimized={true}
      />
    </a>

    <div className={styles.posters}>
      {FLYER.map((side) => (
        <a
          key={side.file}
          href={buildAssetUrl(`${ASSET_PATH}/${side.large}`)}
          title={buildAssetUrl(`${ASSET_PATH}/${side.large}`)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            className={styles.poster}
            src={buildAssetUrl(`${ASSET_PATH}/${side.file}`)}
            alt={side.alt}
            width={1000}
            height={1414}
            unoptimized={true}
          />
        </a>
      ))}
    </div>

    <p className={styles.about}>
      A{" "}
      <Link
        className={styles.clickLinkFestival}
        href="/projects/facts-2013"
        scroll={true}
      >
        study
      </Link>{" "}
      released by the female:pressure network, which has received much attention
      in the media recently, demonstrates that even today, 80 per cent of the
      artists featured on the lineups of the biggest music festivals are male,
      while female acts are represented by a mere 10 per cent. When asked about
      the reasons for this glaring inequality, curators often claim that there
      are simply not enough female artists. This is an argument that fails to
      reflect our current social reality and, at the same time, disregards a
      significant source of creative and economic potential. The situation in
      Berlin is no exception. Within this context, we are launching our upcoming
      festival female:pressure PERSPECTIVES with the objective of reinforcing
      the visibility of women in electronic music and the digital arts. This
      two-day showcase will allow a wider audience to hear and experience the
      individual perspectives of many different female artists on electronic
      music. Our intention is also to initiate a dialogue and exchange with
      international and local festival curators and artists through workshops
      and talks, explore the foundational dynamics, and develop mutually
      beneficial solutions for the future.
    </p>
  </>
)

const LinkList = ({ links }: { links: (LineupLink | ProgrammeLink)[] }) => {
  if (links.length === 0) {
    return null
  }

  return (
    <div className={styles.linkList}>
      {links.map((link) => (
        <a
          key={link.url}
          className={styles.clickLinkFestival}
          href={link.url}
          title={link.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          {link.label}
        </a>
      ))}
    </div>
  )
}

const Talks = () => (
  <section className={styles.section}>
    <div className={styles.intro}>
      {talksIntro.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </div>

    {talkDays.map((day, index) => (
      <div key={day.day}>
        <h3 className={classnames(styles.day, index === 0 && styles.dayFirst)}>
          {day.day}
        </h3>
        {day.items.map((talk) => (
          <div key={talk.time + talk.title} className={styles.talk}>
            <p className={styles.talkTime}>{talk.time}</p>
            <p className={styles.talkTitle}>{talk.title}</p>
            <p className={styles.talkSpeakers}>{talk.speakers}</p>
            <p className={styles.talkDescription}>{talk.description}</p>
          </div>
        ))}
      </div>
    ))}
  </section>
)

const Workshops = () => (
  <section className={styles.section}>
    {workshopSections.map((section) => (
      <div key={section.title} className={styles.workshopSection}>
        <h2 className={styles.workshopSectionTitle}>{section.title}</h2>

        {section.workshops.map((workshop) => (
          <div key={workshop.date + workshop.title} className={styles.workshop}>
            <p className={styles.workshopDate}>{workshop.date}</p>
            <p className={styles.workshopTitle}>{workshop.title}</p>
            <p className={styles.workshopBy}>by {workshop.by}</p>

            <p className={styles.field}>
              <span className={styles.fieldLabel}>workshop description: </span>
              {workshop.description}
            </p>
            <LinkList links={workshop.descriptionLinks} />

            <p className={styles.field}>
              <span className={styles.fieldLabel}>requirements: </span>
              {workshop.requirements}
            </p>
            <LinkList links={workshop.requirementLinks} />

            <p className={styles.fieldLabel}>{workshop.instructorLabel}</p>
            {workshop.instructors.map((instructor) => (
              <div key={instructor.name}>
                <p className={styles.instructor}>
                  <strong>{instructor.name}</strong> {instructor.bio}
                </p>
                <LinkList links={instructor.links} />
              </div>
            ))}
          </div>
        ))}
      </div>
    ))}
    <p className={styles.fee}>{workshopFee}</p>
  </section>
)

const Lineup = () => (
  <section className={styles.section}>
    {lineup.map((act) => (
      <div key={act.name} className={styles.act}>
        {act.image && act.width && act.height ? (
          <Image
            className={styles.actPhoto}
            src={buildAssetUrl(`images/perspectives-festival/${act.image}`)}
            alt={act.name}
            width={act.width}
            height={act.height}
            style={{
              maxWidth: Math.min(
                act.width,
                act.height > act.width ? MAX_PORTRAIT_WIDTH : MAX_PHOTO_WIDTH
              ),
            }}
            unoptimized={true}
          />
        ) : null}
        <p className={styles.actName}>{act.name}</p>
        <p className={styles.actRole}>
          {act.role}
          {act.city ? ` / ${act.city}` : ""}
        </p>
        {act.bio ? <p className={styles.actBio}>{act.bio}</p> : null}
        <LinkList links={act.links} />
      </div>
    ))}
  </section>
)

const Edition2015 = () => (
  <section>
    <p className={styles.dateline}>{festival2015.dateline}</p>
    <p>{festival2015.about}</p>

    <ul className={styles.lineup2015}>
      {festival2015.lineup.map((act) => (
        <li key={act.name}>
          {act.namePrefix}
          {act.profile ? (
            <Link
              className={styles.clickLinkFestival}
              href={`/p/${act.profile}`}
              title={buildUrl(`p/${act.profile}`)}
              scroll={true}
            >
              {act.name}
            </Link>
          ) : act.url ? (
            <a
              className={styles.clickLinkFestival}
              href={act.url}
              title={act.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {act.name}
            </a>
          ) : (
            act.name
          )}
          {act.country ? (
            <span className={styles.country}> [{act.country}]</span>
          ) : null}
        </li>
      ))}
    </ul>

    <p>
      Panel talk "{festival2015.panel.title}", curated by{" "}
      <Link
        className={styles.clickLinkFestival}
        href={`/p/${festival2015.panel.curatedByProfile}`}
        title={buildUrl(`p/${festival2015.panel.curatedByProfile}`)}
        scroll={true}
      >
        {festival2015.panel.curatedBy}
      </Link>
      .
    </p>

    <p className={styles.videoLink}>
      <a
        className={styles.clickLinkFestival}
        href={festival2015.video.url}
        title={festival2015.video.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        {festival2015.video.label}
      </a>
    </p>
    <p className={styles.credits}>{festival2015.credits.join(", ")}</p>

    <p className={styles.funding}>
      {festival2015.funding.map((line) => (
        <span key={line} className={styles.fundingLine}>
          {line}
        </span>
      ))}
    </p>
  </section>
)

const PerspectivesClient = () => {
  const [edition, setEdition] = useState<"2013" | "2015">("2013")
  const [activeTab, setActiveTab] = useState<"day" | "night">("day")

  return (
    <>
      <div className={styles.tabToggle}>
        <button
          type="button"
          className={classnames(
            styles.tabButton,
            edition === "2013" && styles.tabButtonActive
          )}
          onClick={() => setEdition("2013")}
        >
          2013
        </button>
        <button
          type="button"
          className={classnames(
            styles.tabButton,
            edition === "2015" && styles.tabButtonActive
          )}
          onClick={() => setEdition("2015")}
        >
          2015
        </button>
      </div>

      {edition === "2013" ? (
        <>
          <Edition2013Header />

          <h3 className={styles.programmeHeading}>programme</h3>

          <div className={classnames(styles.tabToggle, styles.tabToggleSmall)}>
            <button
              type="button"
              className={classnames(
                styles.tabButton,
                styles.tabButtonSmall,
                activeTab === "day" && styles.tabButtonActive
              )}
              onClick={() => setActiveTab("day")}
            >
              day
            </button>
            <button
              type="button"
              className={classnames(
                styles.tabButton,
                styles.tabButtonSmall,
                activeTab === "night" && styles.tabButtonActive
              )}
              onClick={() => setActiveTab("night")}
            >
              night
            </button>
          </div>

          {activeTab === "day" ? (
            <>
              <Talks />
              <Workshops />
            </>
          ) : (
            <Lineup />
          )}
        </>
      ) : (
        <Edition2015 />
      )}
    </>
  )
}

export default PerspectivesClient
