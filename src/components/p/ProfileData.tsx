import type { MemberProfileData } from "@/interfaces/models/members"
import type { Route } from "next"
import React, { memo } from "react"
import Link from "next/link"
import ServiceIcon from "./ServiceIcon"
import BookingContact from "./BookingContact"
import BookmarkIcon from "../shared/BookmarkIcon"
import PublicEmail from "@/components/shared/PublicEmail"
import { splitEmail } from "@/lib/publicEmail"

import styles from "./ProfileData.module.scss"

type Props = {
  member: MemberProfileData
  compact?: boolean
  admin?: boolean
  settingsHref?: Route
}

const ProfileData: React.FC<Props> = memo(
  ({ member, compact, admin, settingsHref }) => (
    <div
      className={`${styles.profileContainer} ${admin ? styles.admin : ""} ${
        member.year_deceased ? "deceased" : ""
      }`}
    >
      <div className={styles.nameContainer}>
        <h1 style={{ marginBottom: compact ? "20px" : "40px" }}>
          {settingsHref ? (
            <Link href={settingsHref} className={styles.settingsLink}>
              {member.name}
            </Link>
          ) : (
            member.name
          )}{" "}
          {member.year_deceased && (
            <div className={styles.yearDeceased}>
              deceased {member.year_deceased}
            </div>
          )}
        </h1>
        {member.is_bookmarked !== null && (
          <BookmarkIcon
            isBookmarked={member.is_bookmarked}
            isDeceased={!!member.year_deceased}
            slug={member.slug}
            className={styles.bookmarkIcon}
            color={admin ? "#50e0e5" : undefined}
          />
        )}
      </div>
      {member.aliases && member.aliases.length > 0 && (
        <div className={`${styles.keyValueWrapper} ${styles.aliases}`}>
          <div className={styles.key}>aliases</div>
          <div className={styles.value}>
            {member.aliases.map((alias, index) => (
              <div key={index}>{alias}</div>
            ))}
          </div>
        </div>
      )}
      {member.bands && member.bands.length > 0 && (
        <div className={`${styles.keyValueWrapper} ${styles.bands}`}>
          <div className={styles.key}>in bands</div>
          <div className={styles.value}>
            {member.bands.map((band, index) => (
              <div key={index}>{band}</div>
            ))}
          </div>
        </div>
      )}
      {member.location && member.location.length > 0 && (
        <div className={`${styles.keyValueWrapper} ${styles.location}`}>
          <div className={styles.key}>location</div>
          <div className={styles.value}>
            {member.location.map((location, index) => (
              <div key={index}>{location}</div>
            ))}
          </div>
        </div>
      )}
      {member.workfields && member.workfields.length > 0 && (
        <div className={`${styles.keyValueWrapper} ${styles.work_fields}`}>
          <div className={styles.key}>work fields</div>
          <div className={styles.value}>
            {member.workfields.map((field, index, all) => (
              <React.Fragment key={index}>
                <span key={index}>{field}</span>
                {index < all.length - 1 ? ", " : ""}
              </React.Fragment>
            ))}
          </div>
        </div>
      )}
      {member.genres && member.genres.length > 0 && (
        <div className={`${styles.keyValueWrapper} ${styles.genres}`}>
          <div className={styles.key}>music genres</div>
          <div className={styles.value}>
            {member.genres.map((genre, index, all) => (
              <React.Fragment key={index}>
                <span key={index}>{genre}</span>
                {index < all.length - 1 ? ", " : ""}
              </React.Fragment>
            ))}
          </div>
        </div>
      )}
      {member.links && member.links.length > 0 && (
        <div className={`${styles.keyValueWrapper} ${styles.links}`}>
          <div className={styles.key}>links</div>
          <div className={styles.value}>
            {member.links.map(({ url, service }, index) => (
              <Link
                key={index}
                href={url as Route}
                target="_blank"
                rel="noopener noreferrer"
                title={url}
              >
                <ServiceIcon service={service} size={24} />
              </Link>
            ))}
          </div>
        </div>
      )}
      {member.affiliations && member.affiliations.length > 0 && (
        <div className={`${styles.keyValueWrapper} ${styles.affiliations}`}>
          <div className={styles.key}>affiliations</div>
          <div className={styles.value}>
            {member.affiliations.map(({ name, url }, index) => (
              <div key={index}>
                {url ? (
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={url}
                    className="clickLink"
                  >
                    {name}
                  </a>
                ) : (
                  name
                )}
              </div>
            ))}
          </div>
        </div>
      )}
      {member.booking && member.booking.length > 0 && (
        <div className={`${styles.keyValueWrapper} ${styles.booking}`}>
          {member.booking.map((contact, index) => (
            <React.Fragment key={index}>
              <div className={styles.key}>
                booking
                {contact.region && (
                  <span className={styles.keyRegion}> {contact.region}</span>
                )}
              </div>
              <div className={styles.value}>
                <BookingContact {...contact} />
              </div>
            </React.Fragment>
          ))}
        </div>
      )}
      {(member.first_name || member.last_name) && (
        <div className={`${styles.keyValueWrapper} ${styles.name}`}>
          <div className={styles.key}>name</div>
          <div className={styles.value}>
            {[member.first_name, member.last_name].join(" ")}
          </div>
        </div>
      )}
      {member.nickname && (
        <div className={`${styles.keyValueWrapper} ${styles.nickname}`}>
          <div className={styles.key}>nickname</div>
          <div className={styles.value}>{member.nickname}</div>
        </div>
      )}
      {member.pronouns && (
        <div className={`${styles.keyValueWrapper} ${styles.pronouns}`}>
          <div className={styles.key}>pronouns</div>
          <div className={styles.value}>{member.pronouns}</div>
        </div>
      )}
      {(member.contact?.email || member.contact?.phone) && (
        <div className={`${styles.keyValueWrapper} ${styles.contact}`}>
          <div className={styles.key}>contact</div>
          <div className={styles.value}>
            {member.contact.email && (
              <PublicEmail
                className="clickLink"
                {...splitEmail(member.contact.email)}
              />
            )}
            {member.contact.phone && (
              <div className={styles.contactItem}>{member.contact.phone}</div>
            )}
          </div>
        </div>
      )}
      {member.blurb && (
        <div className={`${styles.keyValueWrapper} ${styles.blurb}`}>
          <div className={styles.key}>blurb</div>
          <div className={styles.value}>{member.blurb}</div>
        </div>
      )}
    </div>
  )
)

ProfileData.displayName = "ProfileData"

export default ProfileData
