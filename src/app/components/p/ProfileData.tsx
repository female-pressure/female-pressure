import type { MemberProfileData } from "../../../interfaces/models/members"
import React, { memo } from "react"
import Link from "next/link"
import styles from "./ProfileData.module.scss"
import ServiceIcon from "./ServiceIcon"

type MemberProps = {
  member: MemberProfileData
}

const ProfileData: React.FC<MemberProps> = memo(({ member }) => {
  return (
    <div
      className={`${styles.profileContainer} ${member.year_deceased ? "deceased" : ""}`}
    >
      <h1>
        {member.name}{" "}
        {member.year_deceased && (
          <div className={styles.yearDeceased}>
            deceased {member.year_deceased}
          </div>
        )}
      </h1>
      {member.aliases && member.aliases.length > 0 && (
        <div className={`${styles.keyValueWrapper} ${styles.aliases}`}>
          <div className={styles.key}>aliases</div>
          <div className={styles.value}>
            {member.aliases.map((alias, index) => (
              <>
                <span key={index}>{alias}</span>
                {index < member.aliases.length - 1 ? ", " : ""}
              </>
            ))}
          </div>
        </div>
      )}
      {member.bands && member.bands.length > 0 && (
        <div className={`${styles.keyValueWrapper} ${styles.bands}`}>
          <div className={styles.key}>in bands</div>
          <div className={styles.value}>
            {member.bands.map((band, index) => (
              <span key={index}>
                {band}
                {index < member.bands.length - 1 ? ", " : ""}
              </span>
            ))}
          </div>
        </div>
      )}
      <div className={`${styles.keyValueWrapper} ${styles.location}`}>
        <div className={styles.key}>location</div>
        <div className={styles.value}>
          {member.location.map((location, index) => (
            <div key={index}>{location}</div>
          ))}
        </div>
      </div>
      {member.workfields && member.workfields.length > 0 && (
        <div className={`${styles.keyValueWrapper} ${styles.work_fields}`}>
          <div className={styles.key}>work fields</div>
          <div className={styles.value}>
            {member.workfields.map((field, index) => (
              <>
                <span key={index}>{field}</span>
                {index < member.workfields.length - 1 ? ", " : ""}
              </>
            ))}
          </div>
        </div>
      )}
      {member.genres && member.genres.length > 0 && (
        <div className={`${styles.keyValueWrapper} ${styles.genres}`}>
          <div className={styles.key}>music genres</div>
          <div className={styles.value}>
            {member.genres.map((genre, index) => (
              <>
                <span key={index}>{genre}</span>
                {index < member.genres.length - 1 ? ", " : ""}
              </>
            ))}
          </div>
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
      {member.affiliations && member.affiliations.length > 0 && (
        <div className={`${styles.keyValueWrapper} ${styles.affiliations}`}>
          <div className={styles.key}>affiliations</div>
          <div className={styles.value}>
            {member.affiliations.map((affiliation, index) => (
              <span key={index}>
                {affiliation}
                {index < member.affiliations.length - 1 ? ", " : ""}
              </span>
            ))}
          </div>
        </div>
      )}
      {(member.contact.email || member.contact.phone) && (
        <div className={`${styles.keyValueWrapper} ${styles.contacts}`}>
          <div className={styles.key}>contact</div>
          <div className={styles.value}>
            {member.contact.email && (
              <div className={styles.contactItem}>{member.contact.email}</div>
            )}
            {member.contact.phone && (
              <div className={styles.contactItem}>{member.contact.phone}</div>
            )}
          </div>
        </div>
      )}
      {member.booking &&
        (member.booking.europe || member.booking.worldwide) && (
          <div className={`${styles.keyValueWrapper} ${styles.bookings}`}>
            <div className={styles.key}>booking</div>
            <div className={styles.value}>
              {member.booking.europe && (
                <div className={styles.bookingItem}>
                  <div>europe:</div>
                  {member.booking.europe}
                </div>
              )}
              <br />
              {member.booking.worldwide && (
                <div className={styles.bookingItem}>
                  <div>worldwide:</div>
                  {member.booking.worldwide}
                </div>
              )}
            </div>
          </div>
        )}

      {member.links && member.links.length > 0 && (
        <div className={`${styles.keyValueWrapper} ${styles.links}`}>
          <div className={styles.key}>links</div>
          <div className={styles.value}>
            {member.links.map((link, index) => (
              <Link
                key={index}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ServiceIcon url={link} size={24} />
              </Link>
            ))}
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
})

ProfileData.displayName = "ProfileData"

export default ProfileData
