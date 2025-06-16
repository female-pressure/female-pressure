"use client"

import type { WorkFields, Locations } from "@/interfaces/models/search"
import type { Member } from "@/interfaces/models/members"

import React, { useState, useEffect, useRef } from "react"
import styles from "./ProfileSettingsForm.module.scss"
import formStyles from "../../styles/form.module.scss"
import clearSymbol from "../../../../public/symbols/xSymbol.svg"
import searchIcon from "../../../../public/symbols/searchIcon.svg"
import addSymbol from "../../../../public/symbols/addSymbol.svg"


import Image from "next/image"
import PrivacySelector from "./PrivacySelector"
import pageStyles from "./page.module.scss"
import searchStyles from "@/app/components/search/search.module.scss"

import { useFormStatus } from "react-dom"
import { updateProfile } from "./actions"

type discloseLevel = "private" | "members" | "public"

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
  maxFields?: number
}

const AddableField = ({ values = [], onChange, placeholder, maxFields = 3 }: AddableFieldProps) => {
  const [currentInput, setCurrentInput] = useState("")

  const handleAdd = (value: string) => {
    if (value.trim() && !values.includes(value.trim())) {
      onChange([...values, value.trim()])
      setCurrentInput("")
    }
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

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleAdd(currentInput)
    }
  }

  const handleBlur = () => {
    if (currentInput.trim()) {
      handleAdd(currentInput)
    }
  }

  const canAddMore = values.length < maxFields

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
          <Image
            src={clearSymbol}
            alt="clear"
            width={19}
            height={19}
            onClick={() => handleRemove(index)}
            className={styles.inputIcon}
          />
        </div>
      ))}
      {canAddMore && (
        <div className={styles.addableInputGroup}>
          <input
            type="text"
            value={currentInput}
            onChange={(e) => setCurrentInput(e.target.value)}
            placeholder={`add ${placeholder}`}
            onKeyDown={handleKeyDown}
            onBlur={handleBlur}
            className={`${formStyles.input} ${styles.inputWithIcon}`}
          />
          <Image
            src={addSymbol}
            alt="add"
            width={18}
            height={18}
            className={styles.inputIcon}
            style={{ pointerEvents: "none" }}
          />
        </div>
      )}
    </div>
  )
}

interface ProfileSettingsFormProps {
  email: string
  profile: Member
  //availableGenres: Genres
  availableWorkFields: WorkFields
  availableLocations: Locations
}

function SubmitButton() {
  const { pending } = useFormStatus()
  
  return (
    <button 
      type="submit" 
      className={formStyles.submitButton}
      disabled={pending}
    >
      {pending ? 'saving...' : 'save changes'}
    </button>
  )
}

const ProfileSettingsForm = ({
  email,
  profile,
  //availableGenres,
  availableLocations,
  //availableWorkFields,
}: ProfileSettingsFormProps) => {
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
    success?: boolean;
    error?: string;
  }>({})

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
    
    const formData = new FormData(e.currentTarget)
    // Add all the form data
    Object.entries(formData).forEach(([key, value]) => {
      formData.append(key, value)
    })
    
    try {
      const result = await updateProfile(formData)
      setFormState({ success: result.success })
    } catch (error) {
      setFormState({ error: 'Failed to update profile' })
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
        </div>

        <div className={styles.formGroup}>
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
              {formData.location.map((loc) => (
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
            values={formData.workfields}
            onChange={(workfields) => setFormData({ ...formData, workfields })}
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
            onChange={(genres) => setFormData({ ...formData, genres })}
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
            onChange={(affiliations) => setFormData({ ...formData, affiliations })}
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
            values={formData.links.map(link => link.url)}
            onChange={(values) => setFormData({ 
              ...formData, 
              links: values.map(url => ({ url, service: 'custom' }))
            })}
            placeholder="web link"
            maxFields={Infinity}
          />
        </div>

        <div className={styles.formGroup}>
          <div className={styles.labelGroup}>
            <label htmlFor="first_name" className={styles.labelTop}>
              first name*
            </label>
            <InfoBubble text="Your first name" />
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
            onChange={(value) => handleDiscloseChange("first_name", value)}
          />
        </div>

        <div className={styles.formGroup}>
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
            value={formData.nickname || ""}
            onChange={handleChange}
            className={formStyles.input}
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
            value={""}
            onChange={handleChange}
            maxLength={303}
            className={formStyles.input}
            placeholder="you can use this text field for a message to other members, as a very short info about you, or as a note to self or to the admins depending on the disclosure you select below. the maximum length is 303 characters including spaces."
          />
          <PrivacySelector
            value={formData.disclose.blurb}
            onChange={(value) => handleDiscloseChange("blurb", value)}
          />
        </div>

        {formState.error && (
          <div className={styles.errorMessage}>
            {formState.error}
          </div>
        )}
        
        {formState.success && (
          <div className={styles.successMessage}>
            Profile updated successfully!
          </div>
        )}

        <SubmitButton />
      </form>
    </div>
  )
}

export default ProfileSettingsForm
