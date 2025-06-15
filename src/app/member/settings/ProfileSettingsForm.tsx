"use client"

import React, { useState, useEffect, useRef } from "react"
import styles from "./ProfileSettingsForm.module.scss"
import formStyles from "../../styles/form.module.scss"
import { useSession } from "next-auth/react"
import clearSymbol from "../../../../public/symbols/xSymbol.svg"
import addSymbol from "../../../../public/symbols/addSymbol.svg"
import searchIcon from "../../../../public/symbols/searchIcon.svg"

import Image from "next/image"
import PrivacySelector from "./PrivacySelector"
import pageStyles from "./page.module.scss"
import type { Genres, WorkFields, Locations } from "@/interfaces/models/search"
import searchStyles from "@/app/components/search/search.module.scss"

type PrivacyLevel = "private" | "members" | "public"

interface PrivacySelectorProps {
  value: PrivacyLevel
  onChange: (value: PrivacyLevel) => void
  name: string
}

interface InfoBubbleProps {
  text: string
}

const InfoBubble = ({ text }: InfoBubbleProps) => {
  return (
    <div className={pageStyles.infoBubble}>
      <span className={pageStyles.infoIcon}>ⓘ</span>
      <div className={pageStyles.tooltip}>{text}</div>
    </div>
  )
}

interface AddableFieldProps {
  values: string[]
  onChange: (values: string[]) => void
  placeholder: string
}

const AddableField = ({ values, onChange, placeholder }: AddableFieldProps) => {
  const handleAdd = () => {
    onChange([...values, ""])
  }

  const handleChange = (index: number, value: string) => {
    const newValues = [...values]
    newValues[index] = value
    onChange(newValues)
  }

  const handleRemove = (index: number) => {
    const newValues = values.filter((_, i) => i !== index)
    onChange(newValues)
  }

  return (
    <div className={styles.addableField}>
      {values.map((value, index) => (
        <div key={index} className={styles.addableInputGroup}>
          <input
            type="text"
            value={value}
            onChange={(e) => handleChange(index, e.target.value)}
            placeholder={placeholder}
            className={`${formStyles.input} ${styles.inputWithIcon}`}
          />
          {index > 0 && (
            <Image
              src={clearSymbol}
              alt="clear"
              width={19}
              height={19}
              onClick={() => handleRemove(index)}
              className={styles.inputIcon}
            />
          )}
        </div>
      ))}
      <button type="button" onClick={handleAdd} className={styles.addButton}>
        + add {placeholder}
      </button>
    </div>
  )
}

// Mock data for now
const mockProfile = {
  displayName: "Artist Name",
  slug: "artist-slug",
  email: "prefilled@email.com",
  firstName: "First Name",
  lastName: "Last Name",
  nickname: "Nickname",
  pronouns: "they/them",
  phone: "1234567890",
  blurb: "A short blurb about the artist.",
  location: ["Berlin"],
  workFields: ["Producer", "DJ"],
  genres: ["Electronic", "House"],
  aliases: ["Alias 1"],
  bands: ["Band 1"],
  affiliations: ["Affiliation 1"],
  bookingContact: {
    region: "Europe",
    name: "Agent Name",
    email: "booking@example.com",
    webLink: "https://booking.example.com",
  },
  webLinks: ["https://weburl-prefilled.de"],
  privacy: {
    email: "private" as PrivacyLevel,
    firstName: "private" as PrivacyLevel,
    lastName: "private" as PrivacyLevel,
    phone: "private" as PrivacyLevel,
    pronouns: "private" as PrivacyLevel,
    blurb: "private" as PrivacyLevel,
    bands: "private" as PrivacyLevel,
    location: "private" as PrivacyLevel,
    aliases: "private" as PrivacyLevel,
    nickname: "private" as PrivacyLevel,
  },
}

interface ProfileSettingsFormProps {
  availableGenres: Genres
  availableWorkFields: WorkFields
  availableLocations: Locations
}

const ProfileSettingsForm = ({
  availableGenres,
  availableLocations,
  availableWorkFields,
}: ProfileSettingsFormProps) => {
  const { data, status } = useSession()
  const sessionEmail = data?.user?.email || mockProfile.email
  const sessionSlug = data?.user?.slug || mockProfile.slug

  // Flatten all locations (city, country, continent) into a string array for searching
  const allLocations: string[] = []
  availableLocations.continents.forEach((continent) => {
    allLocations.push(continent.name)
    continent.countries.forEach((country) => {
      allLocations.push(country.name)
      country.cities.forEach((city) => {
        allLocations.push(city.name)
      })
    })
  })

  const [formData, setFormData] = useState({
    ...mockProfile,
    email: sessionEmail,
    slug: sessionSlug,
  })
  const [errors, setErrors] = useState<{ [key: string]: string }>({})
  const [locationSearch, setLocationSearch] = useState("")
  const [locationDropdownOpen, setLocationDropdownOpen] = useState(false)
  const locationInputRef = useRef<HTMLInputElement>(null)
  const locationDropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        locationInputRef.current &&
        !locationInputRef.current.contains(event.target as Node) &&
        locationDropdownRef.current &&
        !locationDropdownRef.current.contains(event.target as Node)
      ) {
        setLocationDropdownOpen(false)
      }
    }
    if (locationDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside)
    } else {
      document.removeEventListener("mousedown", handleClickOutside)
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [locationDropdownOpen])

  const filteredLocations = allLocations.filter((loc: string) =>
    loc.toLowerCase().includes(locationSearch.toLowerCase())
  )

  const handleLocationSelect = (loc: string) => {
    if (formData.location.length < 3 && !formData.location.includes(loc)) {
      setFormData({ ...formData, location: [...formData.location, loc] })
    }
    setLocationSearch("")
    setLocationDropdownOpen(false)
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
    if (errors[name]) setErrors({ ...errors, [name]: "" })
  }

  const handlePrivacyChange = (name: string, value: PrivacyLevel) => {
    setFormData({
      ...formData,
      privacy: { ...formData.privacy, [name]: value },
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // eslint-disable-next-line no-console
    console.log("Form submitted:", formData)
  }

  return (
    <div className={styles.memberSettings}>
      <form onSubmit={handleSubmit} className={formStyles.formWrapper}>
        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="displayName" className={styles.labelTop}>
              display / artist name*
            </label>
            <InfoBubble text="This is your public display name" />
          </div>
          <input
            type="text"
            id="displayName"
            name="displayName"
            value={formData.displayName}
            onChange={handleChange}
            className={formStyles.input}
          />
        </div>

        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="slug" className={styles.labelTop}>
              femalepressure.net/p/slug
            </label>
            <InfoBubble text="Your unique profile URL" />
          </div>
          <input
            type="text"
            id="slug"
            value={formData.slug}
            readOnly
            className={formStyles.input}
          />
        </div>

        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="email" className={styles.labelTop}>
              email*
            </label>
            <InfoBubble text="Your email address cannot be changed" />
          </div>
          <p>{formData.email}</p>
          <PrivacySelector
            value={formData.privacy.email}
            onChange={(value) => handlePrivacyChange("email", value)}
            name="disclose_email"
          />
        </div>

        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label className={styles.labelTop}>aliases</label>
            <InfoBubble text="Add your artist aliases" />
          </div>
          <AddableField
            values={formData.aliases}
            onChange={(values) => setFormData({ ...formData, aliases: values })}
            placeholder="alias"
          />
        </div>

        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label className={styles.labelTop}>in band</label>
            <InfoBubble text="bands you are part of" />
          </div>
          <AddableField
            values={formData.bands}
            onChange={(values) => setFormData({ ...formData, bands: values })}
            placeholder="band"
          />
        </div>

        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="location" className={styles.labelTop}>
              location
            </label>
            <InfoBubble text="Your main location (city, country, etc.)" />
          </div>
          <div className={styles.locationInputContainer}>
            <input
              ref={locationInputRef}
              type="text"
              id="location"
              name="location"
              value={locationSearch}
              onChange={(e) => {
                setLocationSearch(e.target.value)
                setLocationDropdownOpen(true)
              }}
              onFocus={() => setLocationDropdownOpen(true)}
              className={`${formStyles.input} ${styles.inputWithIcon}`}
              autoComplete="off"
              placeholder="Search location..."
              style={{
                paddingRight: 32,
                marginTop:
                  formData.location && formData.location.length > 0 ? 8 : 0,
              }}
              disabled={formData.location.length >= 3}
            />
            <Image
              src={searchIcon}
              alt="search"
              width={18}
              height={18}
              className={styles.inputIcon}
              style={{ pointerEvents: "none" }}
            />

            {locationDropdownOpen && filteredLocations.length > 0 && (
              <div
                ref={locationDropdownRef}
                className={styles.locationDropdown}
              >
                {filteredLocations.map((loc: string) => (
                  <div
                    key={loc}
                    className={styles.locationDropdownItem}
                    onMouseDown={() => handleLocationSelect(loc)}
                  >
                    {loc}
                  </div>
                ))}
              </div>
            )}
          </div>
          {formData.location && formData.location.length > 0 && (
            <div className={styles.locationTagContainer}>
              {formData.location.map((loc, idx) => (
                <div
                  key={loc}
                  className={`${searchStyles.tag} ${searchStyles.locationTag} ${styles.locationTagPill}`}
                >
                  <span>{loc}</span>
                  <Image
                    src={clearSymbol}
                    alt="clear symbol"
                    className={styles.removeTagButton}
                    width={15}
                    height={15}
                    onClick={() => {
                      setFormData({
                        ...formData,
                        location: formData.location.filter((l) => l !== loc),
                      })
                    }}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label className={styles.labelTop}>work fields</label>
            <InfoBubble text="add your work fields" />
          </div>
          <AddableField
            values={formData.workFields}
            onChange={(values) =>
              setFormData({ ...formData, workFields: values })
            }
            placeholder="work field"
          />
        </div>

        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label className={styles.labelTop}>music genres</label>
            <InfoBubble text="Add your music genres" />
          </div>
          <AddableField
            values={formData.genres}
            onChange={(values) => setFormData({ ...formData, genres: values })}
            placeholder="genre"
          />
        </div>

        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label className={styles.labelTop}>affiliation</label>
            <InfoBubble text="Add your affiliations" />
          </div>
          <AddableField
            values={formData.affiliations}
            onChange={(values) =>
              setFormData({ ...formData, affiliations: values })
            }
            placeholder="affiliation"
          />
        </div>

        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label className={styles.labelTop}>booking contact</label>
            <InfoBubble text="Add your booking contact details" />
          </div>
          {/* TODO: If bookingContact becomes an array, use AddableField here. For now, leave as is or implement as needed. */}
        </div>

        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label className={styles.labelTop}>web links</label>
            <InfoBubble text="Add your web links" />
          </div>
          <AddableField
            values={formData.webLinks}
            onChange={(values) =>
              setFormData({ ...formData, webLinks: values })
            }
            placeholder="web link"
          />
        </div>

        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="firstName" className={styles.labelTop}>
              first name*
            </label>
            <InfoBubble text="Your first name" />
          </div>
          <input
            type="text"
            id="firstName"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            className={formStyles.input}
          />
          <PrivacySelector
            value={formData.privacy.firstName}
            onChange={(value) => handlePrivacyChange("firstName", value)}
            name="disclose_first_name"
          />
        </div>

        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="lastName" className={styles.labelTop}>
              last name*
            </label>
            <InfoBubble text="Your last name" />
          </div>
          <input
            type="text"
            id="lastName"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            className={formStyles.input}
          />
          <PrivacySelector
            value={formData.privacy.lastName}
            onChange={(value) => handlePrivacyChange("lastName", value)}
            name="disclose_last_name"
          />
        </div>

        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="nickname" className={styles.labelTop}>
              nickname
            </label>
            <InfoBubble text="Your nickname or alias" />
          </div>
          <input
            type="text"
            id="nickname"
            name="nickname"
            value={formData.nickname}
            onChange={handleChange}
            className={formStyles.input}
          />
          <PrivacySelector
            value={formData.privacy.nickname}
            onChange={(value) => handlePrivacyChange("nickname", value)}
            name="disclose_nickname"
          />
        </div>

        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="pronouns" className={styles.labelTop}>
              pronouns
            </label>
            <InfoBubble text="Your preferred pronouns" />
          </div>
          <input
            type="text"
            id="pronouns"
            name="pronouns"
            value={formData.pronouns}
            onChange={handleChange}
            className={formStyles.input}
          />
          <PrivacySelector
            value={formData.privacy.pronouns}
            onChange={(value) => handlePrivacyChange("pronouns", value)}
            name="disclose_pronouns"
          />
        </div>

        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="phone" className={styles.labelTop}>
              phone number
            </label>
            <InfoBubble text="Your contact phone number" />
          </div>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className={formStyles.input}
          />
          <PrivacySelector
            value={formData.privacy.phone}
            onChange={(value) => handlePrivacyChange("phone", value)}
            name="disclose_phone"
          />
        </div>

        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="blurb" className={styles.labelTop}>
              blurb
            </label>
            <InfoBubble text="A short message about yourself" />
          </div>
          <textarea
            id="blurb"
            name="blurb"
            value={""}
            onChange={handleChange}
            maxLength={303}
            className={formStyles.input}
            placeholder="you can use this text field for a message to other members, as a very short info about you, or as a note to self or to the admins depending on the disclosure you select below. the maximum length is 303 characters including spaces."
          />
          <PrivacySelector
            value={formData.privacy.blurb}
            onChange={(value) => handlePrivacyChange("blurb", value)}
            name="disclose_blurb"
          />
        </div>

        <button type="submit" className={formStyles.submitButton}>
          save changes
        </button>
      </form>
    </div>
  )
}

export default ProfileSettingsForm
