import type { BookingContact } from "../../../interfaces/models/members"

const BookingContact = ({ region, email, web_link, phone }: BookingContact) =>
  email || phone || web_link ? (
    <div>
      {region && <span>{region}: </span>}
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
    </div>
  ) : null

export default BookingContact
