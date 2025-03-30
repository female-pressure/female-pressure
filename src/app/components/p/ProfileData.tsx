import React from "react"
import Link from "next/link"
import styles from "./ProfileData.module.scss"

type MemberProps = {
  member: {
    aliases: string[]
    bands: string[]
    location: string[]
    work_fields: string[]
    genres: string[]
    name: string
    nickname: string
    pronouns: string
    affiliations: string[]
    contact: {
      email: string
      phone: string
    }
    booking: {
      europe: string
      worldwide: string
    }
    links: string[]
    blurb: string
  }
}

const linkMappings: Record<string, string> = {
  "youtube.com": "youtube",
  "youtu.be": "youtube",
  "bandcamp.com": "bandcamp",
  "bsky.app": "bluesky",
  "facebook.com": "facebook",
  "fb.com": "facebook",
  "instagram.com": "instagram",
  "instagr.am": "instagram",
  "mixcloud.com": "mixcloud",
  "residentadvisor.net": "ra",
  "ra.co": "ra",
  "soundcloud.com": "soundcloud",
  "snd.sc": "soundcloud",
  "vimeo.com": "vimeo",
  "vi.meo": "vimeo",
  "wordpress.com": "wordpress",
  "wordpress.org": "wordpress",
  "currents.fm": "currents",
  "c.fm": "currents",
}

const getServiceFromUrl = (url: string): string => {
  try {
    const { hostname } = new URL(url)
    const domain = hostname.replace(/^www\./, "")
    return linkMappings[domain] || "web"
  } catch {
    return "web"
  }
}

const ProfileData: React.FC<MemberProps> = ({ member }) => (
  <div className={styles.profileContainer}>
    {member.aliases.length > 0 && (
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

    {member.bands.length > 0 && (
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

    {member.location.length > 0 && (
      <div className={`${styles.keyValueWrapper} ${styles.location}`}>
        <div className={styles.key}>location</div>
        <div className={styles.value}>
          {member.location.map((location, index) => (
            <span key={index}>
              {location}
              {index < member.location.length - 1 ? ", " : ""}
            </span>
          ))}
        </div>
      </div>
    )}

    {member.work_fields.length > 0 && (
      <div className={`${styles.keyValueWrapper} ${styles.work_fields}`}>
        <div className={styles.key}>work fields</div>
        <div className={styles.value}>
          {member.work_fields.map((field, index) => (
            <>
              <span key={index}>{field}</span>
              {index < member.work_fields.length - 1 ? ", " : ""}
            </>
          ))}
        </div>
      </div>
    )}

    {member.genres.length > 0 && (
      <div className={`${styles.keyValueWrapper} ${styles.genres}`}>
        <div className={styles.key}>genres</div>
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

    {member.name && (
      <div className={`${styles.keyValueWrapper} ${styles.name}`}>
        <div className={styles.key}>name</div>
        <div className={styles.value}>{member.name}</div>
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

    {member.affiliations.length > 0 && (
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

    {(member.booking.europe || member.booking.worldwide) && (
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

    {member.links.length > 0 && (
      <div className={`${styles.keyValueWrapper} ${styles.links}`}>
        <div className={styles.key}>links</div>
        <div className={styles.value}>
          {member.links.map((link, index) => {
            const service = getServiceFromUrl(link)
            return (
              <Link
                key={index}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div
                  className={styles.icon}
                  style={{
                    maskImage: `url(/footer/${service}.svg)`,
                    WebkitMaskImage: `url(/footer/${service}.svg)`,
                  }}
                />
              </Link>
            )
          })}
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

export default ProfileData
