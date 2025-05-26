import type { BookingContact } from "../../../interfaces/models/members"
import styles from "./BookingContact.module.scss"

const BookingContact = ({
  region,
  name,
  email,
  web_link,
  phone,
}: BookingContact) =>
  email || web_link || phone ? (
    <div>
      {region && <div>{region}: </div>}
      {name && (
        <span className={styles.nameWrapper}>
          {name}
          <span className={styles.colon}>: </span>
        </span>
      )}
      <span className={styles.contactInfo}>
        {email ? (
          <a href={`mailto:${email}`} className="clickLink">
            {email}
          </a>
        ) : web_link ? (
          <a
            href={web_link}
            target="_blank"
            rel="noopener noreferrer"
            className="clickLink"
          >
            {web_link}
          </a>
        ) : phone ? (
          <a href={`tel:${phone}`} className="clickLink">
            {phone}
          </a>
        ) : null}
      </span>
    </div>
  ) : null

export default BookingContact
