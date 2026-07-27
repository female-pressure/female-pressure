"use client"

import classnames from "classnames"
import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import type { Route } from "next"

import CustomSelect from "@/components/form/CustomSelect"
import formStyles from "@/components/form/Form.module.scss"
import MemberSearchField from "@/components/form/MemberSearchField"
import WebLinkGroupField from "@/components/form/WebLinkGroupField"
import type Events from "@/interfaces/models/events"
import type { AdminMemberSearchOption } from "@/interfaces/models/search"
import styles from "./page.module.scss"

type WebLink = { url: string; service: string | null }

type ArtistRow = {
  id: string
  artist: string
  connector: string | null
  selectedMember: AdminMemberSearchOption | null
}

type EventFormState = {
  date: string
  event: string
  location: string
  locationLinks: WebLink[]
  city: string
  info: string
  infoLinks: WebLink[]
  startWord: string | null
  artists: ArtistRow[]
}

type Props = {
  intros: string[]
  connectors: string[]
  eventToEdit: Events | null
  onCancelEdit: () => void
  onSaved: () => void
}

const makeId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `artist-${Math.random().toString(36).slice(2)}`

const emptyArtist = (): ArtistRow => ({
  id: makeId(),
  artist: "",
  connector: null,
  selectedMember: null,
})

const emptyForm = (): EventFormState => ({
  date: "",
  event: "",
  location: "",
  locationLinks: [],
  city: "",
  info: "",
  infoLinks: [],
  startWord: null,
  artists: [emptyArtist()],
})

const formatDateInput = (value: string) => {
  const digits = value.replace(/\D/g, "").slice(0, 8)
  return [digits.slice(0, 4), digits.slice(4, 6), digits.slice(6, 8)]
    .filter(Boolean)
    .join("-")
}

const eventToForm = (event: Events): EventFormState => ({
  date: event.date.slice(0, 10),
  event: event.event,
  location: event.location,
  locationLinks: event.loc_link ? [{ url: event.loc_link, service: null }] : [],
  city: event.city ?? "",
  info: event.info ?? "",
  infoLinks: event.info_link ? [{ url: event.info_link, service: null }] : [],
  startWord: event.start_word,
  artists: [
    ...event.lineup.map((artist, index) => ({
      id: makeId(),
      artist: artist.artist,
      connector: index === 0 ? null : event.lineup[index - 1].delimiter,
      selectedMember:
        artist.member_id && artist.slug
          ? {
              member_id: artist.member_id,
              display_name: artist.artist,
              slug: artist.slug,
            }
          : null,
    })),
    emptyArtist(),
  ],
})

const AdminEventForm = ({
  intros,
  connectors,
  eventToEdit,
  onCancelEdit,
  onSaved,
}: Props) => {
  const router = useRouter()
  const [form, setForm] = useState<EventFormState>(emptyForm)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    setForm(eventToEdit ? eventToForm(eventToEdit) : emptyForm())
    setError(null)
    setSuccess(null)
  }, [eventToEdit])

  const updateForm = (patch: Partial<EventFormState>) => {
    setForm((current) => ({ ...current, ...patch }))
  }

  const updateArtist = (index: number, patch: Partial<ArtistRow>) => {
    setForm((current) => {
      const artists = current.artists.map((artist, artistIndex) =>
        artistIndex === index ? { ...artist, ...patch } : artist
      )
      const editedArtist = artists[index]

      if (
        index === artists.length - 1 &&
        editedArtist.artist.trim().length > 0
      ) {
        artists.push(emptyArtist())
      }

      return { ...current, artists }
    })
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)
    setSuccess(null)
    setIsSaving(true)

    const artists = form.artists
      .filter(({ artist }) => artist.trim())
      .map(({ artist, connector, selectedMember }, index) => ({
        artist: artist.trim(),
        member_id: selectedMember?.member_id ?? null,
        connector: index === 0 ? null : connector,
      }))

    const payload = {
      date: form.date,
      event: form.event.trim(),
      location: form.location.trim(),
      loc_link: form.locationLinks[0]?.url ?? null,
      city: form.city.trim() || null,
      info: form.info.trim() || null,
      info_link: form.infoLinks[0]?.url ?? null,
      start_word: form.startWord,
      artists,
    }

    try {
      const response = await fetch("/api/admin/events", {
        method: eventToEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          eventToEdit
            ? {
                original: {
                  date: eventToEdit.date.slice(0, 10),
                  event: eventToEdit.event,
                  location: eventToEdit.location,
                },
                event: payload,
              }
            : payload
        ),
      })
      const data = (await response.json()) as { error?: string }

      if (!response.ok) {
        throw new Error(data.error ?? "failed to save event")
      }

      setSuccess(`${eventToEdit ? "updated" : "saved"} ${form.event.trim()}`)
      setForm(emptyForm())
      onSaved()
      router.refresh()
    } catch (saveError) {
      setError(
        saveError instanceof Error ? saveError.message : "failed to save event"
      )
    } finally {
      setIsSaving(false)
    }
  }

  const introOptions = intros.map((intro) => ({
    value: intro,
    label: intro,
  }))
  const connectorOptions = connectors.map((connector) => ({
    value: connector,
    label: connector.trim() || "space",
  }))
  const previewArtists = form.artists.filter(({ artist }) => artist.trim())
  const hasPreview = Boolean(
    form.date ||
    form.event ||
    form.location ||
    form.city ||
    form.info ||
    form.startWord ||
    previewArtists.length
  )

  return (
    <form className={styles.formWrapper} onSubmit={handleSubmit}>
      <h2 className={styles.sectionHeading}>
        {eventToEdit ? "edit event" : "add a new event"}
      </h2>

      {success && <p className={styles.successMessage}>{success}</p>}

      <div className={formStyles.formGroup}>
        <label htmlFor="event_date" className={formStyles.label}>
          date
        </label>
        <input
          id="event_date"
          type="text"
          inputMode="numeric"
          value={form.date}
          onChange={(event) =>
            updateForm({ date: formatDateInput(event.target.value) })
          }
          placeholder="yyyy-mm-dd"
          pattern="\d{4}-\d{2}-\d{2}"
          maxLength={10}
          title="enter the date as yyyy-mm-dd"
          required
          className={formStyles.input}
        />
      </div>

      <div className={formStyles.formGroup}>
        <label htmlFor="event_title" className={formStyles.label}>
          event title
        </label>
        <input
          id="event_title"
          type="text"
          value={form.event}
          onChange={(event) => updateForm({ event: event.target.value })}
          placeholder="enter title of the event"
          required
          className={formStyles.input}
        />
      </div>

      <div className={formStyles.formGroup}>
        <label htmlFor="event_location" className={formStyles.label}>
          venue/radio
        </label>
        <input
          id="event_location"
          type="text"
          value={form.location}
          onChange={(event) => updateForm({ location: event.target.value })}
          placeholder="enter name of the venue or radio"
          required
          className={formStyles.input}
        />
      </div>

      <div className={formStyles.formGroup}>
        <span className={formStyles.label}>venue URL</span>
        <WebLinkGroupField
          links={form.locationLinks}
          setLinks={(locationLinks) => updateForm({ locationLinks })}
          maxFields={1}
          placeholder="add a web link"
          sortable={false}
        />
      </div>

      <div className={formStyles.formGroup}>
        <label htmlFor="event_city" className={formStyles.label}>
          city
        </label>
        <input
          id="event_city"
          type="text"
          value={form.city}
          onChange={(event) => updateForm({ city: event.target.value })}
          placeholder="enter name of the city, where the event takes place"
          className={formStyles.input}
        />
      </div>

      <div className={formStyles.formGroup}>
        <label htmlFor="event_info" className={formStyles.label}>
          more info at:
        </label>
        <input
          id="event_info"
          type="text"
          value={form.info}
          onChange={(event) => updateForm({ info: event.target.value })}
          placeholder="enter name of info page"
          className={formStyles.input}
        />
      </div>

      <div className={formStyles.formGroup}>
        <span className={formStyles.label}>info URL</span>
        <WebLinkGroupField
          links={form.infoLinks}
          setLinks={(infoLinks) => updateForm({ infoLinks })}
          maxFields={1}
          placeholder="add a web link"
          sortable={false}
        />
      </div>

      <div className={formStyles.formGroup}>
        <span className={formStyles.label}>lineup intro</span>
        <CustomSelect
          options={introOptions}
          selected={form.startWord}
          onChange={(startWord) => updateForm({ startWord })}
          placeholder="select intro"
        />
      </div>

      <div className={styles.lineup}>
        {form.artists.map((artist, index) => (
          <div className={styles.artistRow} key={artist.id}>
            {index > 0 && (
              <div className={formStyles.formGroup}>
                <span className={formStyles.label}>
                  before next artist / connector
                </span>
                <CustomSelect
                  options={connectorOptions}
                  selected={artist.connector}
                  onChange={(connector) => updateArtist(index, { connector })}
                  placeholder="select connector"
                />
              </div>
            )}

            <div className={formStyles.formGroup}>
              <span className={formStyles.label}>artist</span>
              <MemberSearchField
                id={`event_artist_${index}`}
                name={`event_artist_${index}`}
                value={artist.artist}
                selectedMember={artist.selectedMember}
                onChange={(value) =>
                  updateArtist(index, {
                    artist: value,
                    selectedMember: null,
                  })
                }
                onSelect={(selectedMember) =>
                  updateArtist(index, {
                    artist: selectedMember.display_name,
                    selectedMember,
                  })
                }
                onClearSelection={() =>
                  updateArtist(index, { selectedMember: null })
                }
                placeholder="search or type an artist name"
              />
            </div>
          </div>
        ))}
      </div>

      {hasPreview && (
        <section className={styles.eventPreview}>
          <h3>preview</h3>
          {form.date && <p className={styles.previewDate}>{form.date}</p>}
          {(form.event || form.location || form.city) && (
            <p>
              {form.event}
              {form.event && form.location ? " @ " : null}
              {form.locationLinks[0]?.url && form.location ? (
                <a
                  className="clickLink"
                  href={form.locationLinks[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {form.location}
                </a>
              ) : (
                form.location
              )}
              {form.city ? `, ${form.city}` : null}
            </p>
          )}
          {(form.startWord || previewArtists.length > 0) && (
            <p>
              [{form.startWord}
              {form.startWord && previewArtists.length > 0 ? " " : null}
              {previewArtists.map((artist, index) => (
                <span key={artist.id}>
                  {index > 0 ? artist.connector : null}
                  {artist.selectedMember?.slug ? (
                    <Link
                      className="clickLink"
                      href={`/p/${artist.selectedMember.slug}` as Route}
                    >
                      {artist.artist}
                    </Link>
                  ) : (
                    artist.artist
                  )}
                </span>
              ))}
              ]
            </p>
          )}
          {form.info && (
            <p>
              more info at:{" "}
              {form.infoLinks[0]?.url ? (
                <a
                  className="clickLink"
                  href={form.infoLinks[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {form.info}
                </a>
              ) : (
                form.info
              )}
            </p>
          )}
        </section>
      )}

      <button
        type="submit"
        className={formStyles.submitButton}
        disabled={isSaving}
      >
        {isSaving ? "saving…" : eventToEdit ? "save changes" : "add new event"}
      </button>
      {eventToEdit && (
        <button
          type="button"
          className={classnames(
            formStyles.submitButton,
            formStyles.warning,
            formStyles.noTopMargin
          )}
          onClick={() => {
            setForm(emptyForm())
            setError(null)
            onCancelEdit()
          }}
          disabled={isSaving}
        >
          discard edits
        </button>
      )}
      {error && <p className={formStyles.errorMessage}>{error}</p>}
    </form>
  )
}

export default AdminEventForm
