"use client"

import type { WorkFields, Locations, Genres } from "@/interfaces/models/search"
import type { Member } from "@/interfaces/models/members"

import React, { useState, useEffect, useRef } from "react"
import styles from "./ProfileSettingsForm.module.scss"
import formStyles from "../../styles/form.module.scss"
import clearSymbol from "../../../../public/symbols/clearSymbol.svg"
import xSymbol from "../../../../public/symbols/xSymbol.svg"
import searchIcon from "../../../../public/symbols/searchIcon.svg"
import infoSymbol from "../../../../public/symbols/infoSymbol.svg"
import copySymbol from "../../../../public/symbols/copySymbol.svg"
import addSymbol from "../../../../public/symbols/addSymbol.svg"

import Image from "next/image"
import PrivacySelector from "./PrivacySelector"
import pageStyles from "./page.module.scss"
import searchStyles from "@/app/components/search/search.module.scss"

import { useFormStatus } from "react-dom"
import { updateProfile } from "./actions"
import AddableField from "@/app/components/form/AddableField"
import SubmitButton from "@/app/components/form/SubmitButton"
import FilterTree from "@/app/components/search/FilterTree"
import ServiceIcon from "@/app/components/p/ServiceIcon"

type discloseLevel = "private" | "members" | "public"

interface InfoBubbleProps {
  text: string
}

const InfoBubble = ({ text }: InfoBubbleProps) => {
  return (
    <div className={pageStyles.infoBubble}>
      <Image src={infoSymbol} alt="info" width={16} height={16} />
      <div
        className={pageStyles.tooltip}
        dangerouslySetInnerHTML={{ __html: text }}
      />
    </div>
  )
}

interface ProfileSettingsFormProps {
  email: string
  profile: Member
  availableGenres: Genres
  availableWorkFields: WorkFields
  availableLocations: Locations
}

const ProfileSettingsForm = ({
  email,
  profile,
  availableGenres,
  availableLocations,
  availableWorkFields,
}: ProfileSettingsFormProps) => {
  const { pending } = useFormStatus()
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
    ...profile,
    email: email,
    slug: profile.slug,
    aliases: profile.aliases || [],
    bands: profile.bands || [],
    location: profile.location || [],
    workfields: profile.workfields || [],
    genres: profile.genres || [],
    affiliations: profile.affiliations || [],
    links: profile.links || [],
  })
  const [errors, setErrors] = useState<{ [key: string]: string }>({})
  const [locationSearch, setLocationSearch] = useState("")
  const [locationDropdownOpen, setLocationDropdownOpen] = useState(false)
  const locationInputRef = useRef<HTMLInputElement>(null)
  const locationDropdownRef = useRef<HTMLDivElement>(null)

  const [formState, setFormState] = useState<{
    success?: boolean
    error?: string
  }>({})

  const [workFieldsOpen, setWorkFieldsOpen] = useState(false)
  const [genresOpen, setGenresOpen] = useState(false)
  const [selectedWorkFields, setSelectedWorkFields] = useState<string[]>([])
  const [selectedGenres, setSelectedGenres] = useState<string[]>([])

  // Booking contact state
  const [bookingContacts, setBookingContacts] = useState<
    Array<{
      region: string
      agent: string
      contact: string
    }>
  >([{ region: "", agent: "", contact: "" }])

  // Web link input state
  const [currentWebLink, setCurrentWebLink] = useState("")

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

  const handleDiscloseChange = (name: string, value: discloseLevel) => {
    setFormData({
      ...formData,
      disclose: { ...formData.disclose, [name]: value },
    })
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const formDataObj = new FormData(e.currentTarget)

    // Add simple fields from the current form data
    Object.entries(formData).forEach(([key, value]) => {
      // Skip arrays and objects as we'll handle them separately
      if (
        value !== undefined &&
        value !== null &&
        !Array.isArray(value) &&
        typeof value !== "object"
      ) {
        formDataObj.append(key, value.toString())
      }
    })

    // Add arrays and objects that need to be stringified
    if (formData.aliases)
      formDataObj.append("aliases", JSON.stringify(formData.aliases))
    if (formData.bands)
      formDataObj.append("bands", JSON.stringify(formData.bands))
    if (formData.location)
      formDataObj.append("location", JSON.stringify(formData.location))
    if (formData.workfields)
      formDataObj.append("workfields", JSON.stringify(formData.workfields))
    if (formData.genres)
      formDataObj.append("genres", JSON.stringify(formData.genres))
    if (formData.affiliations)
      formDataObj.append("affiliations", JSON.stringify(formData.affiliations))
    if (formData.links)
      formDataObj.append("links", JSON.stringify(formData.links))
    if (formData.disclose)
      formDataObj.append("disclose", JSON.stringify(formData.disclose))

    try {
      const result = await updateProfile(formDataObj)
      setFormState({ success: result.success })
    } catch (error) {
      setFormState({ error: "Failed to update profile" })
    }
  }

  const handleWorkFieldSelect = (selected: string[]) => {
    if (selected.length <= 12) {
      setSelectedWorkFields(selected)
      setFormData({ ...formData, workfields: selected })
    }
  }

  const handleGenreSelect = (selected: string[]) => {
    if (selected.length <= 12) {
      setSelectedGenres(selected)
      setFormData({ ...formData, genres: selected })
    }
  }

  const detectServiceFromUrl = (url: string): string => {
    const urlLower = url.toLowerCase()
    if (urlLower.includes("soundcloud.com")) return "soundcloud"
    if (urlLower.includes("bandcamp.com")) return "bandcamp"
    if (urlLower.includes("spotify.com")) return "spotify"
    if (urlLower.includes("youtube.com") || urlLower.includes("youtu.be"))
      return "youtube"
    if (urlLower.includes("facebook.com")) return "facebook"
    if (urlLower.includes("instagram.com")) return "instagram"
    if (urlLower.includes("twitter.com") || urlLower.includes("x.com"))
      return "x"
    if (urlLower.includes("tiktok.com")) return "tiktok"
    if (urlLower.includes("linkedin.com")) return "linkedin"
    if (urlLower.includes("github.com")) return "github"
    if (urlLower.includes("vimeo.com")) return "vimeo"
    if (urlLower.includes("mixcloud.com")) return "mixcloud"
    if (urlLower.includes("discogs.com")) return "discogs"
    if (urlLower.includes("beatport.com")) return "beatport"
    if (urlLower.includes("resonate.is")) return "resonate.is"
    if (urlLower.includes("hearthis.at")) return "hearthis"
    if (urlLower.includes("myspace.com")) return "myspace"
    if (urlLower.includes("tumblr.com")) return "tumblr"
    if (urlLower.includes("twitch.tv")) return "twitch"
    if (urlLower.includes("reddit.com")) return "reddit"
    if (urlLower.includes("flickr.com")) return "flickr"
    if (urlLower.includes("wordpress.com")) return "wordpress"
    if (urlLower.includes("blogspot.com")) return "blogspot"
    if (urlLower.includes("paper.li")) return "paper.li"
    if (urlLower.includes("linktree.com")) return "linktree"
    if (urlLower.includes("buymusic.club")) return "buymusic.club"
    if (urlLower.includes("currents.fm")) return "currents.fm"
    if (urlLower.includes("residentadvisor.net")) return "residentadvisor"
    if (urlLower.includes("ra.co")) return "ra"
    return "web"
  }

  const handleBookingContactChange = (
    index: number,
    field: "region" | "agent" | "contact",
    value: string
  ) => {
    const newContacts = [...bookingContacts]
    newContacts[index] = { ...newContacts[index], [field]: value }
    setBookingContacts(newContacts)
  }

  const handleBookingContactBlur = (index: number) => {
    const contact = bookingContacts[index]
    // If this is the last contact group and all fields are filled, add a new one (max 3)
    if (
      index === bookingContacts.length - 1 &&
      contact.region &&
      contact.agent &&
      contact.contact &&
      bookingContacts.length < 3
    ) {
      setBookingContacts([
        ...bookingContacts,
        { region: "", agent: "", contact: "" },
      ])
    }
  }

  const handleBookingContactKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Enter") {
      e.preventDefault()
      const contact = bookingContacts[index]
      // If this is the last contact group and all fields are filled, add a new one (max 3)
      if (
        index === bookingContacts.length - 1 &&
        contact.region &&
        contact.agent &&
        contact.contact &&
        bookingContacts.length < 3
      ) {
        setBookingContacts([
          ...bookingContacts,
          { region: "", agent: "", contact: "" },
        ])
      }
    }
  }

  return (
    <div className={styles.memberSettings}>
      <form onSubmit={handleSubmit} className={formStyles.formWrapper}>
        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="display_name" className={styles.labelTop}>
              display / artist name*
            </label>
            <InfoBubble text="This is your public display name" />
          </div>
          <input
            type="text"
            id="display_name"
            name="display_name"
            value={formData.display_name}
            onChange={handleChange}
            className={formStyles.input}
          />
          <p
            style={{
              fontWeight: "bold",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Image src={copySymbol} alt="copy" width={16} height={16} />
            <span style={{ marginLeft: "5px" }}>
              femalepressure.net/p/{formData.slug}
            </span>
          </p>
        </div>

        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="email" className={styles.labelTop}>
              email*
            </label>
            <InfoBubble
              text="this is the email associated with your account. if you want to change it, please go to your account settings.<br /><br />you can choose whether you want to disclose your email address to other members [default setting], or only to the admins [private],
or whether to show it publicly in the contact section of your public profile."
            />
          </div>
          <p style={{ fontWeight: "bold" }}>{formData.email}</p>
          <PrivacySelector
            value={formData.disclose.email}
            onChange={(value) => handleDiscloseChange("email", value)}
          />
        </div>

        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label className={styles.labelTop}>aliases</label>
            <InfoBubble text="Add your artist aliases" />
          </div>
          <AddableField
            values={formData.aliases}
            onChange={(aliases) => setFormData({ ...formData, aliases })}
            placeholder="alias"
          />
          <br />

          <div className={styles.labelGroup}>
            <label className={styles.labelTop}>in band</label>
            <InfoBubble text="bands you are part of" />
          </div>
          <AddableField
            values={formData.bands}
            onChange={(bands) => setFormData({ ...formData, bands })}
            placeholder="band"
          />
        </div>

        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="location" className={styles.labelTop}>
              location*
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
              placeholder="search and select max. 3 cities"
              style={{
                paddingRight: 32,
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
            <div className={styles.tagContainer}>
              {formData.location.map((loc) => (
                <div
                  key={loc}
                  className={`${searchStyles.tag} ${searchStyles.locationTag} ${styles.locationTagPill}`}
                >
                  <span>{loc}</span>
                  <Image
                    src={xSymbol}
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
            <label className={styles.labelTop}>work fields*</label>
            <InfoBubble text="add your work fields" />
          </div>
          <FilterTree
            title="work field"
            isOpen={workFieldsOpen}
            toggleOpen={() => setWorkFieldsOpen(!workFieldsOpen)}
            isParentSelectable={true}
            availableFilters={availableWorkFields}
            selectedParents={selectedWorkFields}
            selectedChildren={selectedWorkFields}
            setSelectedParents={handleWorkFieldSelect}
            setSelectedChildren={handleWorkFieldSelect}
            resultCount={selectedWorkFields.length}
          />
          {selectedWorkFields.length > 0 && (
            <div className={styles.tagContainer}>
              {selectedWorkFields.map((field) => (
                <div
                  key={field}
                  className={`${searchStyles.tag} ${searchStyles.workFieldTag} ${styles.workFieldTagPill}`}
                >
                  <span>{field}</span>
                  <Image
                    src={clearSymbol}
                    alt="clear symbol"
                    className={styles.removeTagButton}
                    width={15}
                    height={15}
                    onClick={() => {
                      const newSelection = selectedWorkFields.filter(
                        (f) => f !== field
                      )
                      handleWorkFieldSelect(newSelection)
                    }}
                  />
                </div>
              ))}
            </div>
          )}

          <br />

          <div className={styles.labelGroup}>
            <label className={styles.labelTop}>music genres</label>
            <InfoBubble text="Add your music genres" />
          </div>
          <FilterTree
            title="music genre"
            isOpen={genresOpen}
            toggleOpen={() => setGenresOpen(!genresOpen)}
            isParentSelectable={true}
            availableFilters={availableGenres}
            selectedParents={selectedGenres}
            selectedChildren={selectedGenres}
            setSelectedParents={handleGenreSelect}
            setSelectedChildren={handleGenreSelect}
            resultCount={selectedGenres.length}
          />
          {selectedGenres.length > 0 && (
            <div className={styles.tagContainer}>
              {selectedGenres.map((genre) => (
                <div
                  key={genre}
                  className={`${searchStyles.tag} ${searchStyles.genreTag} ${styles.genreTagPill}`}
                >
                  <span>{genre}</span>
                  <Image
                    src={clearSymbol}
                    alt="clear symbol"
                    className={styles.removeTagButton}
                    width={15}
                    height={15}
                    onClick={() => {
                      const newSelection = selectedGenres.filter(
                        (g) => g !== genre
                      )
                      handleGenreSelect(newSelection)
                    }}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label className={styles.labelTop}>affiliation</label>
            <InfoBubble text="Add your affiliations" />
          </div>
          <AddableField
            values={formData.affiliations}
            onChange={(affiliations) =>
              setFormData({ ...formData, affiliations })
            }
            placeholder="affiliation"
            maxFields={3}
          />
        </div>

        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label className={styles.labelTop}>booking contact</label>
            <InfoBubble text="Add your booking contact details" />
          </div>
          {bookingContacts.map((contact, index) => (
            <div
              key={index}
              className={styles.bookingContactGroup}
              style={{
                marginBottom: index < bookingContacts.length - 1 ? "10px" : "0",
              }}
            >
              <input
                type="text"
                value={contact.region}
                onChange={(e) =>
                  handleBookingContactChange(index, "region", e.target.value)
                }
                onBlur={() => handleBookingContactBlur(index)}
                onKeyDown={(e) => handleBookingContactKeyDown(index, e)}
                className={formStyles.input}
                placeholder="insert region"
              />
              <input
                type="text"
                value={contact.agent}
                onChange={(e) =>
                  handleBookingContactChange(index, "agent", e.target.value)
                }
                onBlur={() => handleBookingContactBlur(index)}
                onKeyDown={(e) => handleBookingContactKeyDown(index, e)}
                className={formStyles.input}
                placeholder="insert name of agent or agency*"
              />
              <input
                type="text"
                value={contact.contact}
                onChange={(e) =>
                  handleBookingContactChange(index, "contact", e.target.value)
                }
                onBlur={() => handleBookingContactBlur(index)}
                onKeyDown={(e) => handleBookingContactKeyDown(index, e)}
                className={formStyles.input}
                placeholder="insert booking email or web link*"
              />
            </div>
          ))}
        </div>

        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label className={styles.labelTop}>web links*</label>
            <InfoBubble text="Add your web links" />
          </div>
          <div
            className={styles.addableField}
            style={{ display: "flex", flexDirection: "column", gap: "10px" }}
          >
            {formData.links.map((link, index) => (
              <div key={index} className={styles.locationInputContainer}>
                <input
                  type="text"
                  value={link.url}
                  onChange={(e) => {
                    const newLinks = [...formData.links]
                    const service = detectServiceFromUrl(e.target.value)
                    newLinks[index] = { url: e.target.value, service }
                    setFormData({ ...formData, links: newLinks })
                  }}
                  placeholder="web link"
                  className={`${styles.inputWithIcon} ${formStyles.input}`}
                  style={{ paddingLeft: "40px" }}
                />
                <Image
                  src={`/icons/${link.service || detectServiceFromUrl(link.url)}.svg`}
                  alt={`${link.service || detectServiceFromUrl(link.url)} icon`}
                  width={18}
                  height={18}
                  className={styles.inputIcon}
                  style={{
                    position: "absolute",
                    left: "12px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    pointerEvents: "none",
                    filter:
                      "invert(57%) sepia(45%) saturate(565%) hue-rotate(118deg) brightness(104%) contrast(89%)",
                  }}
                />
                <Image
                  src={xSymbol}
                  alt="clear"
                  width={19}
                  height={19}
                  onClick={() => {
                    const newLinks = formData.links.filter(
                      (_, i) => i !== index
                    )
                    setFormData({ ...formData, links: newLinks })
                  }}
                  className={styles.inputIcon}
                />
              </div>
            ))}
            <div className={styles.locationInputContainer}>
              <input
                type="text"
                value={currentWebLink}
                onChange={(e) => {
                  setCurrentWebLink(e.target.value)
                }}
                placeholder="add web link"
                className={`${formStyles.input} ${styles.inputWithIcon}`}
                style={{ paddingLeft: "40px" }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault()
                    const value = e.currentTarget.value.trim()
                    if (
                      value &&
                      !formData.links.some((link) => link.url === value)
                    ) {
                      const service = detectServiceFromUrl(value)
                      setFormData({
                        ...formData,
                        links: [...formData.links, { url: value, service }],
                      })
                      setCurrentWebLink("")
                    }
                  }
                }}
                onBlur={(e) => {
                  const value = e.target.value.trim()
                  if (
                    value &&
                    !formData.links.some((link) => link.url === value)
                  ) {
                    const service = detectServiceFromUrl(value)
                    setFormData({
                      ...formData,
                      links: [...formData.links, { url: value, service }],
                    })
                    setCurrentWebLink("")
                  }
                }}
              />
              <Image
                src={`/icons/${detectServiceFromUrl(currentWebLink)}.svg`}
                alt={`${detectServiceFromUrl(currentWebLink)} icon`}
                width={18}
                height={18}
                className={styles.inputIcon}
                style={{
                  position: "absolute",
                  left: "12px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  pointerEvents: "none",
                  filter:
                    "invert(57%) sepia(45%) saturate(565%) hue-rotate(118deg) brightness(104%) contrast(89%)",
                }}
              />
              <Image
                src={addSymbol}
                alt="add"
                width={18}
                height={18}
                className={styles.inputIcon}
                onClick={(e) => {
                  const input = e.currentTarget.parentElement?.querySelector(
                    "input"
                  ) as HTMLInputElement
                  if (input) {
                    const value = input.value.trim()
                    if (
                      value &&
                      !formData.links.some((link) => link.url === value)
                    ) {
                      const service = detectServiceFromUrl(value)
                      setFormData({
                        ...formData,
                        links: [...formData.links, { url: value, service }],
                      })
                      input.value = ""
                    }
                  }
                }}
              />
            </div>
          </div>
        </div>

        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="first_name" className={styles.labelTop}>
              first name*
            </label>
            <InfoBubble text="this is your primary listing name. changing your display name will also change your profile link." />
          </div>
          <input
            type="text"
            id="first_name"
            name="first_name"
            value={formData.first_name || ""}
            onChange={handleChange}
            className={formStyles.input}
          />
          <PrivacySelector
            value={formData.disclose.firstName}
            onChange={(value) => handleDiscloseChange("firstName", value)}
          />

          <br />

          <div className={styles.labelGroup}>
            <label htmlFor="last_name" className={styles.labelTop}>
              last name*
            </label>
            <InfoBubble text="Your last name" />
          </div>
          <input
            type="text"
            id="last_name"
            name="last_name"
            value={formData.last_name || ""}
            onChange={handleChange}
            className={formStyles.input}
          />
          <PrivacySelector
            value={formData.disclose.lastName}
            onChange={(value) => handleDiscloseChange("lastName", value)}
          />

          <br />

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
            value={formData.nickname || ""}
            onChange={handleChange}
            className={formStyles.input}
            placeholder="nickname"
          />
          <PrivacySelector
            value={formData.disclose.nickname}
            onChange={(value) => handleDiscloseChange("nickname", value)}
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
            value={formData.pronouns || ""}
            onChange={handleChange}
            className={formStyles.input}
            placeholder="select your pronouns"
          />
          <p style={{ marginBottom: "10px", textAlign: "center" }}>or</p>
          <input
            type="text"
            id="pronouns"
            name="pronouns"
            value={formData.pronouns || ""}
            onChange={handleChange}
            className={formStyles.input}
            placeholder="insert your pronouns"
          />
          <PrivacySelector
            value={formData.disclose.pronouns}
            onChange={(value) => handleDiscloseChange("pronouns", value)}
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
            value={formData.phone || ""}
            onChange={handleChange}
            className={formStyles.input}
            placeholder="add your phone number"
          />
          <PrivacySelector
            value={formData.disclose.phone}
            onChange={(value) => handleDiscloseChange("phone", value)}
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
            value={formData.blurb || ""}
            onChange={handleChange}
            maxLength={303}
            style={{ width: "100%", height: "100px", resize: "none" }}
            className={formStyles.input}
            placeholder="you can use this text field for a message to other members, as a very short info about you, or as a note to self or to the admins depending on the disclosure you select below. the maximum length is 303 characters including spaces."
          />
          <PrivacySelector
            value={formData.disclose.blurb}
            onChange={(value) => handleDiscloseChange("blurb", value)}
          />
        </div>

        {formState.error && (
          <div className={styles.errorMessage}>{formState.error}</div>
        )}

        {formState.success && (
          <div className={styles.successMessage}>
            Profile updated successfully!
          </div>
        )}

        <SubmitButton
          value={pending ? "saving" : "save changes"}
          disabled={pending}
        />
      </form>
    </div>
  )
}

export default ProfileSettingsForm
