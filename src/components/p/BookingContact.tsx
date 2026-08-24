import type { BookingContact } from "@/interfaces/models/members"
import { splitEmail } from "@/lib/publicEmail"
import PublicEmail from "@/components/shared/PublicEmail"
import styles from "./BookingContact.module.scss"

// a bare domain reads better without its trailing slash. Deeper paths keep theirs,
// where the two forms can resolve to different things.
const displayUrl = (url: string) =>
  url.replace(/^(https?:\/\/[^/?#]+)\/$/, "$1")

const BookingContact = ({
  region,
  name,
  email,
  web_link,
  phone,
}: BookingContact) => {
  const contactValues = [
    email ? <PublicEmail className="clickLink" {...splitEmail(email)} /> : null,
    web_link ? (
      <a
        href={web_link}
        target="_blank"
        rel="noopener noreferrer"
        className="clickLink"
      >
        {displayUrl(web_link)}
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
