import React, { memo } from "react"
import Link from "next/link"
import styles from "./ProfileData.module.scss"
import ServiceIcon from "./ServiceIcon"

type Service = {
  name: string
  dom_parts: string[]
  icon_svg: string
}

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
    year_of_death?: number | null
  }
  services: Service[]
}

const ProfileData: React.FC<MemberProps> = memo(({ member, services }) => {
  const renderList = (items: string[], separator = ", ") => (
    <div className={styles.value}>
      {items.map((item, index) => (
        <span key={index}>
          {item}
          {index < items.length - 1 ? separator : ""}
        </span>
      ))}
    </div>
  )

  const renderKeyValue = (key: string, value: React.ReactNode, className?: string) => (
    <div className={`${styles.keyValueWrapper} ${className || ""}`}>
      <div className={styles.key}>{key}</div>
      {value}
    </div>
  )

  return (
    <div className={`${styles.profileContainer} ${member.year_of_death ? styles.deceased : ""}`}>
      <h1>
        {member.name}
        {member.year_of_death && (
          <div className={styles.yearDeceased}>
            deceased {member.year_of_death}
          </div>
        )}
      </h1>

      {member.aliases.length > 0 && renderKeyValue("aliases", renderList(member.aliases), styles.aliases)}
      {member.bands.length > 0 && renderKeyValue("in bands", renderList(member.bands), styles.bands)}
      {member.location.length > 0 && renderKeyValue("location", 
        <div className={styles.value}>
          {member.location.map((location, index) => (
            <div key={index}>{location}</div>
          ))}
        </div>,
        styles.location
      )}
      {member.work_fields.length > 0 && renderKeyValue("work fields", renderList(member.work_fields), styles.work_fields)}
      {member.genres.length > 0 && renderKeyValue("genres", renderList(member.genres), styles.genres)}
      {member.name && renderKeyValue("name", <div className={styles.value}>{member.name}</div>, styles.name)}
      {member.nickname && renderKeyValue("nickname", <div className={styles.value}>{member.nickname}</div>, styles.nickname)}
      {member.pronouns && renderKeyValue("pronouns", <div className={styles.value}>{member.pronouns}</div>, styles.pronouns)}
      {member.affiliations.length > 0 && renderKeyValue("affiliations", renderList(member.affiliations), styles.affiliations)}

      {(member.contact.email || member.contact.phone) && renderKeyValue("contact",
        <div className={styles.value}>
          {member.contact.email && <div className={styles.contactItem}>{member.contact.email}</div>}
          {member.contact.phone && <div className={styles.contactItem}>{member.contact.phone}</div>}
        </div>,
        styles.contacts
      )}

      {(member.booking.europe || member.booking.worldwide) && renderKeyValue("booking",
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
        </div>,
        styles.bookings
      )}

      {member.links.length > 0 && renderKeyValue("links",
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
        </div>,
        styles.links
      )}

      {member.blurb && renderKeyValue("blurb", <div className={styles.value}>{member.blurb}</div>, styles.blurb)}
    </div>
  )
})

ProfileData.displayName = "ProfileData"

export default ProfileData
