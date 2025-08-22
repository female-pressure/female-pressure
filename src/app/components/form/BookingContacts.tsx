import type { BookingContact } from "@/interfaces/models/members"

import classnames from "classnames"
import { useState } from "react"
import Image from "next/image"
import { determineContactType } from "../../../lib/service"

import addSymbol from "../../../../public/symbols/addSymbol.svg"
import xSymbol from "../../../../public/symbols/xSymbol.svg"

import styles from "./BookingContacts.module.scss"
import formStyles from "../../styles/form.module.scss"

interface Props {
  booking: Array<BookingContact>
  setBooking: (booking: Array<BookingContact>) => void
  maxFields: number
}

const BookingContacts = (props: Props) => {
  const [currentContact, setCurrentContact] = useState<{
    region: string
    name: string
    contact: string
  }>({ region: "", name: "", contact: "" })

  const handleBookingContactChange = (
    index: number,
    field: "region" | "name" | "contact",
    value: string
  ) => {
    const newContacts = [...props.booking]
    if (field === "contact") {
      const contactFields = determineContactType({ contact: value })
      newContacts[index] = { ...newContacts[index], ...{ contactFields } }
    } else {
      newContacts[index] = { ...newContacts[index], [field]: value }
    }
    props.setBooking(newContacts)
  }

  const handleBookingContactBlur = (index: number) => {
    const contact = props.booking[index]
    // If this is the last contact group and all fields are filled, add a new one (max 2)
    if (
      index === props.booking.length - 1 &&
      contact.region &&
      contact.name &&
      contact.email &&
      contact.web_link &&
      contact.phone &&
      props.booking.length < 2
    ) {
      props.setBooking([
        ...props.booking,
        { region: "", name: "", email: "", web_link: "", phone: "" },
      ])
    }
  }

  const handleBookingContactKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Enter") {
      e.preventDefault()
      const contact = props.booking[index]
      // If this is the last contact group and all fields are filled, add a new one (max 2)
      if (
        index === props.booking.length - 1 &&
        contact.region &&
        contact.name &&
        contact.email &&
        contact.web_link &&
        contact.phone &&
        props.booking.length < 2
      ) {
        props.setBooking([
          ...props.booking,
          { region: "", name: "", email: "", web_link: "", phone: "" },
        ])
      }
    }
  }

  const addCurrentContact = () => {
    const { email, web_link, phone } = determineContactType(currentContact)
    props.setBooking([
      ...props.booking,
      {
        region: currentContact.region,
        name: currentContact.name,
        email,
        web_link,
        phone,
      },
    ])
    setCurrentContact({ region: "", name: "", contact: "" })
  }

  return (
    <div>
      {props.booking.map((contact, index) => (
        <div
          key={index}
          className={styles.bookingContactGroup}
          style={{
            marginBottom: index < props.booking.length - 1 ? "20px" : "0",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
          }}
        >
          <input
            type="text"
            value={contact.region || ""}
            onChange={(e) =>
              handleBookingContactChange(index, "region", e.target.value)
            }
            onBlur={() => handleBookingContactBlur(index)}
            onKeyDown={(e) => handleBookingContactKeyDown(index, e)}
            className={classnames(formStyles.input, styles.bookingInput)}
            placeholder="insert region or project"
          />
          <input
            type="text"
            value={contact.name || ""}
            onChange={(e) =>
              handleBookingContactChange(index, "name", e.target.value)
            }
            onBlur={() => handleBookingContactBlur(index)}
            onKeyDown={(e) => handleBookingContactKeyDown(index, e)}
            className={`${formStyles.input} ${styles.bookingInput}`}
            placeholder="insert name of agent or agency*"
          />
          <div style={{ position: "relative" }}>
            <input
              type="text"
              value={contact.email || contact.web_link || contact.phone || ""}
              onChange={(e) =>
                handleBookingContactChange(index, "contact", e.target.value)
              }
              onBlur={() => {
                handleBookingContactBlur(index)
              }}
              onKeyDown={(e) => handleBookingContactKeyDown(index, e)}
              className={`${formStyles.input} ${styles.inputWithIcon} ${styles.bookingInput}`}
              placeholder="insert booking email, phone or web link*"
            />
            <Image
              src={xSymbol}
              alt="delete"
              width={18}
              height={18}
              className={styles.inputIconRight}
              onClick={() => {
                props.setBooking(props.booking.filter((_, i) => i !== index))
              }}
            />
          </div>
        </div>
      ))}

      {/* add new booking contact */}
      {props.booking.length < props.maxFields && (
        <>
          <br />
          <input
            type="text"
            value={currentContact.region || ""}
            onChange={(e) =>
              setCurrentContact({
                ...currentContact,
                ...{ region: e.target.value },
              })
            }
            className={classnames(formStyles.input, styles.bookingInput)}
            placeholder="insert region or project"
          />
          <input
            type="text"
            value={currentContact.name || ""}
            onChange={(e) =>
              setCurrentContact({
                ...currentContact,
                ...{ name: e.target.value },
              })
            }
            className={classnames(formStyles.input, styles.bookingInput)}
            placeholder="insert name of agent or agency*"
          />
          <div style={{ position: "relative" }}>
            <input
              type="text"
              value={currentContact.contact || ""}
              onChange={(e) =>
                setCurrentContact({
                  ...currentContact,
                  ...{ contact: e.target.value },
                })
              }
              className={classnames(formStyles.input, styles.bookingInput)}
              placeholder="insert booking email, phone or web link*"
            />
            <Image
              src={addSymbol}
              alt="add"
              width={18}
              height={18}
              className={styles.inputIconRight}
              onClick={addCurrentContact}
            />
          </div>
        </>
      )}
    </div>
  )
}

export default BookingContacts
