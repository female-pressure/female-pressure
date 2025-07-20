"use client"

import type { WorkFields, Genres } from "@/interfaces/models/search"
import type { Member } from "@/interfaces/models/members"
import type { MaxCatalogLimits } from "@/db/models/getMaxCatalogModel"
import Link from "next/link"

import classnames from "classnames"
import React, { useState, useEffect, useRef } from "react"

import Image from "next/image"
import { useFormStatus } from "react-dom"
import { updateProfile } from "./actions"

import AddableField from "@/app/components/form/AddableField"
import LocationSearchField from "@/app/components/form/LocationSearchField"
import FilterTree from "@/app/components/search/FilterTree"
import CustomSelect from "@/app/components/form/CustomSelect"
import SubmitButton from "@/app/components/form/SubmitButton"
import InfoBubble from "../../components/member/InfoBubble"
import PrivacySelector from "./PrivacySelector"
import FlashMessage from "@/app/components/shared/FlashMessage"

import clearSymbol from "../../../../public/symbols/clearSymbol.svg"
import copySymbol from "../../../../public/symbols/copySymbol.svg"
import xSymbol from "../../../../public/symbols/xSymbol.svg"
import addSymbol from "../../../../public/symbols/addSymbol.svg"

import styles from "./ProfileSettingsForm.module.scss"
import formStyles from "../../styles/form.module.scss"
import searchStyles from "@/app/components/search/search.module.scss"

type DiscloseLevel = "private" | "members" | "public"

interface ProfileSettingsFormProps {
  profile: Member
  availableGenres: Genres
  availablePronouns: string[]
  availableWorkFields: WorkFields
  maxCatalogLimits: MaxCatalogLimits
}

const ProfileSettingsForm = ({
  profile,
  availableGenres,
  availablePronouns,
  availableWorkFields,
  maxCatalogLimits,
}: ProfileSettingsFormProps) => {
  const [formData, setFormData] = useState<Member>({
    ...profile,
    email: profile.email,
    slug: profile.slug,
    aliases: profile.aliases || [],
    bands: profile.bands || [],
    location: profile.location || [],
    workfields: profile.workfields || [],
    genres: profile.genres || [],
    affiliations: profile.affiliations || [],
    links: profile.links || [],
    booking: profile.booking || [
      { region: "", name: "", email: "", web_link: "", phone: "" },
    ],
  })

  const [errors, setErrors] = useState<{ [key: string]: string }>({})
  const [locationDropdownOpen, setLocationDropdownOpen] = useState(true)
  const locationRef = useRef<HTMLDivElement>(null)
  const workFieldsRef = useRef<HTMLDivElement>(null)
  const genresRef = useRef<HTMLDivElement>(null)

  const [formState, setFormState] = useState<{
    success?: boolean
    error?: string
  }>({})
  // Booking contact state
  const [bookingContacts, setBookingContacts] = useState<
    Array<{
      region: string
      name: string
      email: string | null
      web_link: string | null
      phone: string | null
    }>
  >(
    profile.booking && profile.booking.length > 0
      ? profile.booking
      : [{ region: "", name: "", email: "", web_link: "", phone: "" }]
  )

  // Web link input state
  const [currentWebLink, setCurrentWebLink] = useState("")

  const [workFieldsOpen, setWorkFieldsOpen] = useState(false)
  const [genresOpen, setGenresOpen] = useState(false)
  const [selectedWorkFields, setSelectedWorkFields] = useState<string[]>(
    profile.workfields || []
  )
  const [selectedGenres, setSelectedGenres] = useState<string[]>(
    profile.genres || []
  )

  const { pending } = useFormStatus()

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

  console.log("profile", profile)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        locationRef.current &&
        !locationRef.current.contains(event.target as Node)
      ) {
        setLocationDropdownOpen(false)
      }
      if (
        workFieldsRef.current &&
        !workFieldsRef.current.contains(event.target as Node)
      ) {
        setWorkFieldsOpen(false)
      }
      if (
        genresRef.current &&
        !genresRef.current.contains(event.target as Node)
      ) {
        setGenresOpen(false)
      }
    }
    if (locationDropdownOpen || workFieldsOpen || genresOpen) {
      document.addEventListener("mousedown", handleClickOutside)
    } else {
      document.removeEventListener("mousedown", handleClickOutside)
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [locationDropdownOpen, workFieldsOpen, genresOpen])

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
    if (errors[name]) setErrors({ ...errors, [name]: "" })
  }

  const handleDiscloseChange = (name: string, value: DiscloseLevel) => {
    setFormData({
      ...formData,
      disclose: { ...formData.disclose, [name]: value },
    })
  }

  const handleBookingContactChange = (
    index: number,
    field: "region" | "name" | "email" | "web_link" | "phone",
    value: string
  ) => {
    const newContacts = [...bookingContacts]
    newContacts[index] = { ...newContacts[index], [field]: value }
    setBookingContacts(newContacts)
    setFormData({ ...formData, booking: newContacts })
  }

  const handleBookingContactBlur = (index: number) => {
    const contact = bookingContacts[index]
    // If this is the last contact group and all fields are filled, add a new one (max 2)
    if (
      index === bookingContacts.length - 1 &&
      contact.region &&
      contact.name &&
      contact.email &&
      contact.web_link &&
      contact.phone &&
      bookingContacts.length < 2
    ) {
      setBookingContacts([
        ...bookingContacts,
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
      const contact = bookingContacts[index]
      // If this is the last contact group and all fields are filled, add a new one (max 2)
      if (
        index === bookingContacts.length - 1 &&
        contact.region &&
        contact.name &&
        contact.email &&
        contact.web_link &&
        contact.phone &&
        bookingContacts.length < 2
      ) {
        setBookingContacts([
          ...bookingContacts,
          { region: "", name: "", email: "", web_link: "", phone: "" },
        ])
      }
    }
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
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
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      setFormState({ error: "Failed to update profile" })
    }
  }

  const setLocations = (locations: Array<{ geo_id: string; name: string }>) => {
    setFormData({ ...formData, location: locations.map((loc) => loc.name) })
  }

  const handleWorkFieldSelect = (selected: string[]) => {
    if (selected.length <= maxCatalogLimits.work_fields) {
      setSelectedWorkFields(selected)
      setFormData({ ...formData, workfields: selected })
    }
  }

  const handleGenreSelect = (selected: string[]) => {
    if (selected.length <= maxCatalogLimits.genres) {
      setSelectedGenres(selected)
      setFormData({ ...formData, genres: selected })
    }
  }

  const availableIcons = [
    "soundcloud",
    "bandcamp",
    "spotify",
    "youtube",
    "facebook",
    "instagram",
    "x",
    "tiktok",
    "linkedin",
    "github",
    "vimeo",
    "mixcloud",
    "discogs",
    "beatport",
    "resonate.is",
    "hearthis",
    "myspace",
    "tumblr",
    "twitch",
    "reddit",
    "flickr",
    "wordpress",
    "blogspot",
    "paper.li",
    "linktree",
    "buymusic.club",
    "currents.fm",
    "residentadvisor",
    "ra",
    "web",
  ]
  const detectedCurrentService = detectServiceFromUrl(currentWebLink)
  const currentIconName = availableIcons.includes(detectedCurrentService)
    ? detectedCurrentService
    : "web"

  return (
    <div className={styles.memberSettings}>
      <form onSubmit={handleSubmit} className={formStyles.formWrapper}>
        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="display_name" className={styles.labelTop}>
              display / artist name*
            </label>
            <InfoBubble>
              this is your primary listing name. changing your display name will
              also change your profile link.
            </InfoBubble>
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
            <Image
              src={copySymbol}
              alt="copy"
              width={16}
              height={16}
              style={{ cursor: "pointer" }}
              onClick={() => {
                const url = `https://femalepressure.net/p/${formData.slug}`
                navigator.clipboard.writeText(url)
              }}
            />
            <Link
              href={`/p/${formData.slug}`}
              className="clickLink"
              style={{ marginLeft: "5px" }}
            >
              femalepressure.net/p/{formData.slug}
            </Link>
          </p>
        </div>

        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="email" className={styles.labelTop}>
              email*
            </label>
            <InfoBubble>
              this is the email associated with your account. if you want to
              change it, please go to your account settings. <br />
              you can choose whether you want to disclose your email address to
              other members [default setting], or only to the admins [private],
              or whether to show it publicly in the contact section of your
              public profile.
            </InfoBubble>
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
            <InfoBubble>
              you can add up to {maxCatalogLimits.aliases} aliases.
            </InfoBubble>
          </div>
          <AddableField
            values={formData.aliases}
            onChange={(aliases) => setFormData({ ...formData, aliases })}
            placeholder="add alias name"
            maxFields={maxCatalogLimits.aliases}
          />
          <br />

          <div className={styles.labelGroup}>
            <label className={styles.labelTop}>in band</label>
            <InfoBubble>
              if you are part of a band or performance group, you can add up to{" "}
              {maxCatalogLimits.bands} group names here.
            </InfoBubble>
          </div>
          <AddableField
            values={formData.bands}
            onChange={(bands) => setFormData({ ...formData, bands })}
            placeholder="add band name"
            maxFields={maxCatalogLimits.bands}
          />
        </div>

        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="location" className={styles.labelTop}>
              location*
            </label>
            <InfoBubble>
              the first location is where you are primarily based at. <br />
              you must have at least one location.
            </InfoBubble>
          </div>
          <LocationSearchField
            ref={locationRef}
            locations={formData.location.map((loc) => ({
              geo_id: loc,
              name: loc,
            }))}
            setLocations={setLocations}
            isDropdownOpen={locationDropdownOpen}
            setIsDropdownOpen={setLocationDropdownOpen}
            placeholder="search and select max. 3 cities"
          />
          {formData.location && formData.location.length > 0 && (
            <div className={styles.tagContainer}>
              {formData.location.map((location, index) => (
                <div
                  key={index}
                  className={classnames(
                    searchStyles.tag,
                    searchStyles.locationTag,
                    styles.locationTagPill
                  )}
                >
                  <span>{location}</span>
                  <Image
                    src={xSymbol}
                    alt="clear symbol"
                    className={styles.removeTagButton}
                    width={15}
                    height={15}
                    onClick={() =>
                      setFormData({
                        ...formData,
                        location: formData.location.filter(
                          (_, i) => i !== index
                        ),
                      })
                    }
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label className={styles.labelTop}>work fields*</label>
            <InfoBubble>
              you can add up to {maxCatalogLimits.work_fields} work fields to
              your profile and you must have at least one.
            </InfoBubble>
          </div>
          <div ref={workFieldsRef}>
            <FilterTree
              title="work field"
              header={
                <span
                  style={{
                    fontSize: "14px",
                    color: "#3BC0A3",
                    fontWeight: "normal",
                    fontStyle: "italic",
                  }}
                >
                  choose max. {maxCatalogLimits.work_fields} work fields
                </span>
              }
              zIndex={10}
              isOpen={workFieldsOpen}
              toggleOpen={() => setWorkFieldsOpen(!workFieldsOpen)}
              isParentSelectable={false}
              availableFilters={availableWorkFields}
              selectedParents={selectedWorkFields}
              selectedChildren={selectedWorkFields}
              setSelectedParents={handleWorkFieldSelect}
              setSelectedChildren={handleWorkFieldSelect}
              resultCount={selectedWorkFields.length}
            />
          </div>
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
            <InfoBubble>
              you can add up to {maxCatalogLimits.genres} music genres to your
              profile.
            </InfoBubble>
          </div>
          <div ref={genresRef}>
            <FilterTree
              title="music genre"
              header={
                <span
                  style={{
                    fontSize: "14px",
                    color: "#3BC0A3",
                    fontWeight: "normal",
                    fontStyle: "italic",
                  }}
                >
                  choose max. {maxCatalogLimits.genres} music genres
                </span>
              }
              zIndex={9}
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
          </div>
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
            <InfoBubble>
              you can add up to {maxCatalogLimits.affiliations} affiliations to
              your name, e.g. a crew or collective you are part of, a record
              label, an agency etc.
            </InfoBubble>
          </div>
          <AddableField
            values={formData.affiliations}
            onChange={(affiliations) =>
              setFormData({ ...formData, affiliations })
            }
            placeholder="affiliation"
            maxFields={maxCatalogLimits.affiliations}
          />
        </div>

        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label className={styles.labelTop}>booking contact</label>
            <InfoBubble>
              you can add up to {maxCatalogLimits.booking_contacts} booking
              contacts.
            </InfoBubble>
          </div>
          {bookingContacts.map((contact, index) => {
            const groupFilled =
              contact.region ||
              contact.name ||
              contact.email ||
              contact.web_link ||
              contact.phone
            const showX = groupFilled
            return (
              <div
                key={index}
                className={styles.bookingContactGroup}
                style={{
                  marginBottom:
                    index < bookingContacts.length - 1 ? "20px" : "0",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                <div style={{ position: "relative" }}>
                  <input
                    type="text"
                    value={contact.region}
                    onChange={(e) =>
                      handleBookingContactChange(
                        index,
                        "region",
                        e.target.value
                      )
                    }
                    onBlur={() => handleBookingContactBlur(index)}
                    onKeyDown={(e) => handleBookingContactKeyDown(index, e)}
                    className={`${formStyles.input} ${styles.inputWithIcon} ${styles.bookingInput}`}
                    placeholder="insert region or project"
                  />
                  {/* X symbol inside region input, only if group is fully filled and more than one group, and for second group only if it's filled */}
                  {showX && (
                    <Image
                      src={xSymbol}
                      alt="delete"
                      width={18}
                      height={18}
                      className={styles.inputIcon}
                      onClick={() => {
                        setBookingContacts(
                          bookingContacts.filter((_, i) => i !== index)
                        )
                      }}
                    />
                  )}
                </div>
                <input
                  type="text"
                  value={contact.name}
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
                    value={contact.email || ""}
                    onChange={(e) =>
                      handleBookingContactChange(index, "email", e.target.value)
                    }
                    onBlur={(e) => {
                      handleBookingContactBlur(index)
                      // Auto-add new group if this is the last group, all fields are filled, and less than 2 groups
                      if (
                        index === bookingContacts.length - 1 &&
                        contact.region &&
                        contact.name &&
                        e.target.value &&
                        bookingContacts.length <
                          maxCatalogLimits.booking_contacts
                      ) {
                        setBookingContacts([
                          ...bookingContacts,
                          {
                            region: "",
                            name: "",
                            email: "",
                            web_link: "",
                            phone: "",
                          },
                        ])
                      }
                    }}
                    onKeyDown={(e) => handleBookingContactKeyDown(index, e)}
                    className={`${formStyles.input} ${styles.inputWithIcon} ${styles.bookingInput}`}
                    placeholder="insert booking email, phone or web link*"
                  />
                  {/* AddSymbol inside contact input, for each group, as long as there are fewer than the maximum allowed */}
                  {bookingContacts.length <
                    maxCatalogLimits.booking_contacts && (
                    <Image
                      src={addSymbol}
                      alt="add"
                      width={18}
                      height={18}
                      className={styles.inputIcon}
                      onClick={() => {
                        setBookingContacts([
                          ...bookingContacts,
                          {
                            region: "",
                            name: "",
                            email: "",
                            web_link: "",
                            phone: "",
                          },
                        ])
                      }}
                    />
                  )}
                </div>
              </div>
            )
          })}
        </div>

        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label className={styles.labelTop}>web links*</label>
            <InfoBubble>
              you can add up to {maxCatalogLimits.links} web links to your
              profile. please note: if you don't add any link, your email
              address must be public!
            </InfoBubble>
          </div>
          <div
            className={styles.addableField}
            style={{ display: "flex", flexDirection: "column", gap: "10px" }}
          >
            {formData.links.map((link, index) => {
              const detectedService = detectServiceFromUrl(link.url)
              // List of available icons (from public/icons/)
              const iconName = availableIcons.includes(detectedService)
                ? detectedService
                : "web"
              return (
                <div
                  key={index}
                  className={styles.locationInputContainer}
                  style={{ position: "relative" }}
                >
                  <Image
                    src={`/icons/${iconName}.svg`}
                    alt={`${iconName} icon`}
                    width={18}
                    height={18}
                    className={styles.inputIconLeft}
                    style={{
                      filter:
                        "invert(57%) sepia(45%) saturate(565%) hue-rotate(118deg) brightness(104%) contrast(89%)",
                    }}
                  />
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
                    className={`${styles.inputWithLeftIcon} ${formStyles.input}`}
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
              )
            })}
            {formData.links.length < maxCatalogLimits.links && (
              <div
                className={styles.locationInputContainer}
                style={{ position: "relative" }}
              >
                <input
                  type="text"
                  value={currentWebLink}
                  onChange={(e) => {
                    setCurrentWebLink(e.target.value)
                  }}
                  placeholder="add web link"
                  className={`${formStyles.input} ${styles.inputWithLeftIcon}`}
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
                  src={`/icons/${currentIconName}.svg`}
                  alt={`${currentIconName} icon`}
                  width={18}
                  height={18}
                  className={styles.inputIconLeft}
                  style={{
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
            )}
          </div>
        </div>

        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="first_name" className={styles.labelTop}>
              first name*
            </label>
            <InfoBubble>
              you can choose whether you want to disclose your first name to
              other members [default setting], or only to the admins [private],
              or whether to show it publicly.
            </InfoBubble>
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
            <InfoBubble>
              you can choose whether you want to disclose your last name to
              other members, or only to the admins [private, default setting],
              or whether to show it publicly.
            </InfoBubble>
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
            <InfoBubble>
              you can choose whether you want to disclose your nickname to other
              members [default setting], or only to the admins [private], or
              whether to show it publicly.
            </InfoBubble>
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
            <InfoBubble>
              you can select the pronouns you want other people to use when they
              talk or write about you.
              <br />
              <br />
              if none of the pronouns above fit you, please specify them here.
              <br />
              <br />
              you can choose whether you want to disclose your pronouns to other
              members [default setting], or only to the admins [private], or
              whether to show them publicly.
            </InfoBubble>
          </div>
          <CustomSelect
            selected={formData.pronouns}
            onChange={(pronouns) => setFormData({ ...formData, pronouns })}
            options={availablePronouns.map((p) => ({ label: p, value: p }))}
            className={formStyles.input}
            placeholder="select your pronouns"
          />
          <p style={{ marginBottom: "10px", marginTop: "-10px" }}>or</p>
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
            <InfoBubble>
              you can choose whether you want to disclose your phone number to
              other members [default setting], or only to the admins [private].
            </InfoBubble>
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
            <InfoBubble>
              you can choose whether you want to disclose the blurb to other
              members [default setting], or only to the admins [private], or
              whether to show it publicly.
            </InfoBubble>
          </div>
          <textarea
            id="blurb"
            name="blurb"
            value={formData.blurb || ""}
            onChange={handleChange}
            maxLength={303}
            style={{
              width: "100%",
              height: "115px",
              resize: "none",
              fontFamily: "gravity",
            }}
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

        <FlashMessage
          message="profile updated successfully! profile updated successfully!profile updated successfully!profile updated successfully!profile updated successfully!profile updated successfully!profile updated successfully!profile updated successfully!profile updated successfully!profile updated successfully!profile updated successfully!profile updated successfully!profile updated successfully!"
          isVisible={formState.success}
          duration={1000}
        />

        <SubmitButton
          disabled={pending}
          value={pending ? "saving" : "save changes"}
          className={styles.submitButton}
        />
      </form>
    </div>
  )
}

export default ProfileSettingsForm
