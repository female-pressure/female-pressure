import type { BookingContact } from "@/interfaces/models/members"
import { Fragment } from "react"
import { splitEmail } from "@/lib/publicEmail"
import PublicEmail from "@/components/shared/PublicEmail"
import styles from "./BookingContact.module.scss"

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
        {web_link}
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
      {region && <div>{region}: </div>}
      {name && (
        <span className={styles.nameWrapper}>
          {name}
          <span className={styles.colon}>: </span>
        </span>
      )}
      <span className={styles.contactInfo}>
        {contactValues.map((entry, index) => (
          <Fragment key={index}>
            {index > 0 && <span className={styles.delimiter}>, </span>}
            <span className={styles.contactValue}>{entry}</span>
          </Fragment>
        ))}
      </span>
    </div>
  )
}

export default BookingContact
