import type { BookingContact } from "@/interfaces/BookingContact"
import { splitEmail } from "@/lib/publicEmail"
import PublicEmail from "@/components/shared/PublicEmail"
import styles from "./BookingContact.module.scss"

// shown without protocol, www and trailing slash; the href stays exact
const displayUrl = (url: string) =>
  url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")

const BookingContact = ({
  region,
  name,
  email,
  webLink,
  phone,
}: BookingContact) => {
  const contactValues = [
    email ? <PublicEmail className="clickLink" {...splitEmail(email)} /> : null,
    webLink ? (
      <a
        href={webLink}
        title={webLink}
        target="_blank"
        rel="noopener noreferrer"
        className="clickLink"
      >
        {displayUrl(webLink)}
      </a>
    ) : null,
    phone ? (
      <a href={`tel:${phone}`} className="clickLink">
        {phone}
      </a>
    ) : null,
  ].filter((entry) => entry !== null)

  if (contactValues.length === 0) {
    return null
  }

  return (
    <div>
      {region && <div className={styles.region}>{region}</div>}
      {name && <div>{name}</div>}
      {contactValues.map((entry, index) => (
        <div key={index}>{entry}</div>
      ))}
    </div>
  )
}

export default BookingContact
