"use client"

import classnames from "classnames"
import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import type { Route } from "next"

import formStyles from "@/components/form/Form.module.scss"
import InputError, { fieldAria } from "@/components/form/InputError"
import CitySearchField from "@/components/form/CitySearchField"
import MemberSearchField from "@/components/form/MemberSearchField"
import PresetOrCustomField from "@/components/form/PresetOrCustomField"
import WebLinkGroupField from "@/components/form/WebLinkGroupField"
import type { WebLink } from "@/interfaces/models/webLink"
import DragHandle from "@/components/shared/DragHandle"
import Flash from "@/components/shared/Flash"
import { useFlash } from "@/hooks/useFlash"
import { useScrollToField } from "@/hooks/useScrollToField"
import InfoBubble from "@/components/shared/InfoBubble"
import SortableFieldList from "@/components/shared/SortableFieldList"
import type Events from "@/interfaces/models/events"
import type FormError from "@/interfaces/FormError"
import type { AdminMemberSearchOption } from "@/interfaces/models/search"
import MaskedIcon from "@/components/shared/MaskedIcon"
import addSymbol from "../../../../../public/symbols/addSymbol.svg"
import { buildUrl } from "@/lib/app"
import { COMING_SOON_INFO, COMING_SOON_LABEL } from "@/lib/events"
import { isValidDate } from "@/lib/validation/validators"
import { makeId } from "@/lib/id"

import styles from "./events.module.scss"
import type { MediaDomain } from "@/interfaces/models/mediaDomain"

const aria = fieldAria("event")

type ArtistRow = {
  id: string
  artist: string
  delimiter: string | null
  selectedMember: AdminMemberSearchOption | null
}

type Draft = {
  artist: string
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
  infoComingSoon: boolean
  startWord: string | null
  trailingWord: string
  artists: ArtistRow[]
}

type Props = {
  intros: string[]
  connectors: string[]
  eventToEdit: Events | null
  onCancelEdit: () => void
  onSaved: (saved: { date: string; event: string; location: string }) => void
  mediaDomains: MediaDomain[]
}

const INTRO_OPTIONS = [
  { value: "w/", label: "w/" },
  { value: "by", label: "by" },
]

const emptyDraft = (): Draft => ({ artist: "", selectedMember: null })

const emptyForm = (): EventFormState => ({
  date: "",
  event: "",
  location: "",
  locationLinks: [],
  city: "",
  info: "",
  infoLinks: [],
  infoComingSoon: false,
  startWord: null,
  trailingWord: "",
  artists: [],
})

const eventToForm = (event: Events): EventFormState => ({
  date: event.date.slice(0, 10),
  event: event.event,
  location: event.location,
  locationLinks: event.loc_link ? [{ url: event.loc_link, service: null }] : [],
  city: event.city ?? "",
  info: event.info === COMING_SOON_INFO ? "" : (event.info ?? ""),
  infoLinks: event.info_link ? [{ url: event.info_link, service: null }] : [],
  infoComingSoon: event.info === COMING_SOON_INFO,
  startWord: event.start_word,
  trailingWord: (event.lineup[event.lineup.length - 1]?.delimiter ?? "").trim(),
  // The last artist's stored delimiter *is* the trailing word (held in
  // trailingWord above), so null it out here — otherwise it lingers as a stale
  // connector value the moment this artist stops being last (e.g. on reorder).
  artists: event.lineup.map((artist, index) => ({
    id: makeId(),
    artist: artist.artist,
    delimiter: index === event.lineup.length - 1 ? null : artist.delimiter,
    selectedMember:
      artist.member_id && artist.slug
        ? {
            member_id: artist.member_id,
            display_name: artist.display_name ?? artist.artist,
            slug: artist.slug,
          }
        : null,
  })),
})

const EditEventsForm = ({
  connectors,
  eventToEdit,
  onCancelEdit,
  onSaved,
  mediaDomains,
}: Props) => {
  const router = useRouter()
  const [form, setForm] = useState<EventFormState>(emptyForm)
  const [draft, setDraft] = useState<Draft>(emptyDraft)
  const [errors, setErrors] = useState<FormError>({})
  const formRef = useRef<HTMLFormElement>(null)
  const { scrollToFirstField } = useScrollToField(formRef)
  const { flash, clearFlash, showSuccess, showError } = useFlash()
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    setForm(eventToEdit ? eventToForm(eventToEdit) : emptyForm())
    setDraft(emptyDraft())
    setErrors({})
    clearFlash()
  }, [eventToEdit])

  const clearError = (key: string) => {
    setErrors((current) => {
      if (!current[key]) {
        return current
      }
      const next = { ...current }
      delete next[key]
      return next
    })
  }

  const updateForm = (patch: Partial<EventFormState>) => {
    setForm((current) => ({ ...current, ...patch }))
  }

  const updateArtistById = (id: string, patch: Partial<ArtistRow>) => {
    setForm((current) => ({
      ...current,
      artists: current.artists.map((artist) =>
        artist.id === id ? { ...artist, ...patch } : artist
      ),
    }))
  }

  const removeArtist = (id: string) => {
    setForm((current) => ({
      ...current,
      artists: current.artists.filter((artist) => artist.id !== id),
    }))
  }

  const reorderArtists = (reordered: ArtistRow[]) => {
    // The trailing word belongs to the last position, not to a specific artist,
    // so a reorder must not let it teleport onto whoever is now last. Clear it and
    // let the new last artist start with an empty trailing word. Any artist that
    // stops being last needs a connector; default the empty ones to ", ".
    setForm((current) => ({
      ...current,
      trailingWord: "",
      artists: reordered.map((artist, index) =>
        index < reordered.length - 1 && !artist.delimiter
          ? { ...artist, delimiter: ", " }
          : artist
      ),
    }))
  }

  // add the drafted artist to the lineup (via the + button or Enter)
  const commitDraft = () => {
    const name = draft.artist.trim()
    if (!name) {
      return
    }
    setForm((current) => ({
      ...current,
      artists: [
        // the artist that stops being last becomes a connector; default it to ", "
        ...current.artists.map((artist, index) =>
          index === current.artists.length - 1 && !artist.delimiter
            ? { ...artist, delimiter: ", " }
            : artist
        ),
        {
          id: makeId(),
          artist: name,
          delimiter: null,
          selectedMember: draft.selectedMember,
        },
      ],
    }))
    setDraft(emptyDraft())
    clearError("artists")
  }

  // Enter on the add-artist field commits instead of submitting the form —
  // but only when MemberSearchField didn't already consume it (member pick)
  const handleAddKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" && !event.defaultPrevented) {
      event.preventDefault()
      commitDraft()
    }
  }

  const validate = (): FormError => {
    const next: FormError = {}
    if (!form.date.trim()) {
      next.date = ["please enter a date"]
    } else if (!isValidDate(form.date)) {
      next.date = ["please enter a valid date as yyyy-mm-dd"]
    }
    if (!form.event.trim()) {
      next.event = ["please enter an event title"]
    }
    if (!form.location.trim()) {
      next.location = ["please enter a venue or radio station"]
    }
    if (form.artists.filter(({ artist }) => artist.trim()).length === 0) {
      next.artists = ["please add at least one artist"]
    }
    return next
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    clearFlash()

    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      scrollToFirstField(Object.keys(validationErrors))
      return
    }
    setErrors({})
    setIsSaving(true)

    const committed = form.artists.filter(({ artist }) => artist.trim())
    // the API expects a "connector before this artist"; derive it from the
    // previous artist's trailing delimiter (last artist's delimiter is dropped)
    const artists = committed.map(({ artist, selectedMember }, index) => ({
      artist: artist.trim(),
      member_id: selectedMember?.member_id ?? null,
      connector: index === 0 ? null : committed[index - 1].delimiter,
    }))

    const payload = {
      date: form.date,
      event: form.event.trim(),
      location: form.location.trim(),
      loc_link: form.locationLinks[0]?.url ?? null,
      city: form.city.trim() || null,
      info: form.infoComingSoon ? COMING_SOON_INFO : form.info.trim() || null,
      info_link: form.infoComingSoon ? null : (form.infoLinks[0]?.url ?? null),
      start_word: form.startWord,
      trailing_word: form.trailingWord.trim() || null,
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
                  version: eventToEdit.version,
                },
                event: payload,
              }
            : payload
        ),
      })
      const data = (await response.json()) as { error?: string }

      if (!response.ok) {
        showError(data.error ?? "failed to save event")
        return
      }

      showSuccess(eventToEdit ? "event updated" : "event saved")
      setForm(emptyForm())
      setDraft(emptyDraft())
      onSaved({
        date: payload.date,
        event: payload.event,
        location: payload.location,
      })
      router.refresh()
    } catch (saveError) {
      showError(
        saveError instanceof Error ? saveError.message : "failed to save event"
      )
    } finally {
      setIsSaving(false)
    }
  }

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
    form.infoComingSoon ||
    form.startWord ||
    previewArtists.length
  )

  return (
    <form
      ref={formRef}
      className={styles.formWrapper}
      onSubmit={handleSubmit}
      noValidate
    >
      <Flash flash={flash} onClear={clearFlash} />

      <h2>{eventToEdit ? "edit event" : "add a new event"}</h2>

      <div className={styles.fieldGrid}>
        <div className={formStyles.formGroup} data-field="event">
          <label htmlFor="event_title" className={formStyles.label}>
            event title
            <span className={formStyles.asterisk}>*</span>
          </label>
          <input
            id="event_title"
            type="text"
            value={form.event}
            onChange={(event) => {
              updateForm({ event: event.target.value })
              clearError("event")
            }}
            placeholder="enter title of the event"
            className={classnames(formStyles.input, {
              [formStyles.inputError]: errors.event,
            })}
            {...aria.props("event", errors.event)}
          />
          {errors.event && (
            <InputError id={aria.id("event")} error={errors.event[0]} />
          )}
        </div>

        <div className={formStyles.formGroup} data-field="date">
          <label htmlFor="event_date" className={formStyles.label}>
            date
            <span className={formStyles.asterisk}>*</span>
          </label>
          <input
            id="event_date"
            type="text"
            value={form.date}
            onChange={(event) => {
              updateForm({ date: event.target.value })
              clearError("date")
            }}
            placeholder="yyyy-mm-dd"
            autoComplete="off"
            className={classnames(formStyles.input, styles.dateInput, {
              [formStyles.inputError]: errors.date,
            })}
            {...aria.props("date", errors.date)}
          />
          {errors.date && (
            <InputError id={aria.id("date")} error={errors.date[0]} />
          )}
        </div>

        <div className={formStyles.formGroup} data-field="location">
          <label htmlFor="event_location" className={formStyles.label}>
            venue / radio station
            <span className={formStyles.asterisk}>*</span>
          </label>
          <input
            id="event_location"
            type="text"
            value={form.location}
            onChange={(event) => {
              updateForm({ location: event.target.value })
              clearError("location")
            }}
            placeholder="enter name of the venue or radio"
            className={classnames(formStyles.input, {
              [formStyles.inputError]: errors.location,
            })}
            {...aria.props("location", errors.location)}
          />
          {errors.location && (
            <InputError id={aria.id("location")} error={errors.location[0]} />
          )}
        </div>

        <div className={formStyles.formGroup}>
          <span className={formStyles.label}>venue / radio link</span>
          <WebLinkGroupField
            mediaDomains={mediaDomains}
            links={form.locationLinks}
            setLinks={(locationLinks) => updateForm({ locationLinks })}
            maxFields={1}
            placeholder="add a web link"
            sortable={false}
          />
        </div>

        <div className={formStyles.formGroup}>
          <span className={formStyles.label}>city</span>
          <CitySearchField
            value={form.city}
            onChange={(city) => updateForm({ city })}
          />
        </div>

        <div />

        <div className={formStyles.formGroup}>
          <div className={styles.infoModeToggle} role="group">
            <button
              type="button"
              className={classnames(styles.infoModeButton, {
                [styles.infoModeButtonActive]: !form.infoComingSoon,
              })}
              aria-pressed={!form.infoComingSoon}
              onClick={() => updateForm({ infoComingSoon: false })}
            >
              more info at:
            </button>
            <button
              type="button"
              className={classnames(styles.infoModeButton, {
                [styles.infoModeButtonActive]: form.infoComingSoon,
              })}
              aria-pressed={form.infoComingSoon}
              onClick={() => updateForm({ infoComingSoon: true })}
            >
              coming soon...
            </button>
          </div>
          {!form.infoComingSoon && (
            <input
              id="event_info"
              type="text"
              value={form.info}
              onChange={(event) => updateForm({ info: event.target.value })}
              placeholder="enter name of info page"
              className={formStyles.input}
            />
          )}
        </div>

        {!form.infoComingSoon && (
          <div className={formStyles.formGroup}>
            <span
              className={classnames(formStyles.label, styles.infoLinkLabel)}
            >
              info link
            </span>
            <WebLinkGroupField
              mediaDomains={mediaDomains}
              links={form.infoLinks}
              setLinks={(infoLinks) => updateForm({ infoLinks })}
              maxFields={1}
              placeholder="add a web link"
              sortable={false}
            />
          </div>
        )}
      </div>

      <div className={classnames(formStyles.formGroup, styles.fieldBlock)}>
        <span className={formStyles.label}>lineup intro</span>
        <PresetOrCustomField
          value={form.startWord}
          onChange={(startWord) => updateForm({ startWord })}
          options={INTRO_OPTIONS}
          size="wide"
          placeholder="select intro"
          customPlaceholder="type a custom intro"
        />
      </div>

      <div
        className={classnames(formStyles.formGroup, styles.fieldBlock)}
        data-field="artists"
      >
        <div
          className={classnames(formStyles.labelGroup, styles.artistLabelGroup)}
        >
          <span className={formStyles.label}>
            artists
            <span className={formStyles.asterisk}>*</span>
          </span>
          <InfoBubble>
            to add a band or alias: search for and select the member you want to
            link, then edit the name to the band or alias. the lineup shows your
            text and links to their profile.
          </InfoBubble>
        </div>
        <div className={styles.lineup}>
          <SortableFieldList
            items={form.artists}
            getId={(artist) => artist.id}
            onReorder={reorderArtists}
            layout="stack"
            renderItem={({ item, handleProps }) => {
              const isLast =
                form.artists[form.artists.length - 1]?.id === item.id
              return (
                <>
                  <div className={styles.dragHandleCell}>
                    <DragHandle {...handleProps} />
                  </div>
                  <div className={styles.artistRowContent}>
                    <div className={styles.artistNameFieldNarrow}>
                      <MemberSearchField
                        id={`event_artist_${item.id}`}
                        name={`event_artist_${item.id}`}
                        value={item.artist}
                        selectedMember={item.selectedMember}
                        onChange={(value) => {
                          if (value.trim() === "") {
                            removeArtist(item.id)
                          } else {
                            updateArtistById(item.id, { artist: value })
                          }
                        }}
                        onSelect={(selectedMember) =>
                          updateArtistById(item.id, {
                            artist: selectedMember.display_name,
                            selectedMember,
                          })
                        }
                        onClearSelection={() =>
                          updateArtistById(item.id, { selectedMember: null })
                        }
                        placeholder="search or type an artist name"
                      />
                    </div>
                    <div className={styles.delimiterField}>
                      {isLast ? (
                        <input
                          type="text"
                          value={form.trailingWord}
                          onChange={(event) =>
                            updateForm({ trailingWord: event.target.value })
                          }
                          placeholder="trailing word"
                          className={classnames(
                            formStyles.input,
                            styles.trailingWordInput
                          )}
                        />
                      ) : (
                        <PresetOrCustomField
                          value={item.delimiter}
                          onChange={(delimiter) =>
                            updateArtistById(item.id, { delimiter })
                          }
                          options={connectorOptions}
                          size="narrow"
                          placeholder="connector"
                          customPlaceholder="custom"
                        />
                      )}
                    </div>
                  </div>
                </>
              )
            }}
          />

          <div className={styles.addArtistRow} onKeyDown={handleAddKeyDown}>
            <MemberSearchField
              id="event_artist_new"
              name="event_artist_new"
              value={draft.artist}
              selectedMember={draft.selectedMember}
              onChange={(value) => {
                setDraft((current) => ({ ...current, artist: value }))
                clearError("artists")
              }}
              onSelect={(selectedMember) =>
                setDraft({
                  artist: selectedMember.display_name,
                  selectedMember,
                })
              }
              onClearSelection={() =>
                setDraft((current) => ({ ...current, selectedMember: null }))
              }
              placeholder="add an artist"
              error={!!errors.artists}
              errorId={aria.id("artists")}
              trailing={
                <button
                  type="button"
                  className={classnames(styles.addArtistButton, {
                    [styles.addArtistButtonError]: errors.artists,
                  })}
                  onClick={commitDraft}
                  aria-label="add artist"
                >
                  <MaskedIcon
                    src={addSymbol}
                    alt="add"
                    width={18}
                    height={18}
                    color={errors.artists ? "white" : "black"}
                  />
                </button>
              }
            />
          </div>
        </div>
        {errors.artists && (
          <InputError id={aria.id("artists")} error={errors.artists[0]} />
        )}
      </div>

      {hasPreview && (
        <div className={styles.previewBlock}>
          <span className={formStyles.label}>preview</span>
          <section className={styles.eventPreview}>
            <div className={styles.previewRow}>
              <span className={styles.eventDate}>{form.date}</span>
              <div className={styles.eventData}>
                {(form.event || form.location || form.city) && (
                  <p>
                    {form.event}
                    {form.event && form.location ? " @ " : null}
                    {form.locationLinks[0]?.url && form.location ? (
                      <a
                        className="clickLink"
                        href={form.locationLinks[0].url}
                        title={form.locationLinks[0].url}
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
                        {artist.selectedMember?.slug ? (
                          <Link
                            className="clickLink"
                            href={`/p/${artist.selectedMember.slug}` as Route}
                            title={buildUrl(`p/${artist.selectedMember.slug}`)}
                          >
                            {artist.artist}
                          </Link>
                        ) : (
                          artist.artist
                        )}
                        {index < previewArtists.length - 1
                          ? artist.delimiter
                          : null}
                      </span>
                    ))}
                    {previewArtists.length > 0 && form.trailingWord.trim()
                      ? ` ${form.trailingWord.trim()}`
                      : null}
                    ]
                  </p>
                )}
                {form.infoComingSoon ? (
                  <p>{COMING_SOON_LABEL}</p>
                ) : form.info ? (
                  <p>
                    more info at:{" "}
                    {form.infoLinks[0]?.url ? (
                      <a
                        className="clickLink"
                        href={form.infoLinks[0].url}
                        title={form.infoLinks[0].url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {form.info}
                      </a>
                    ) : (
                      form.info
                    )}
                  </p>
                ) : null}
              </div>
            </div>
          </section>
        </div>
      )}

      <button
        type="submit"
        className={formStyles.submitButton}
        disabled={isSaving}
      >
        {isSaving ? "saving…" : eventToEdit ? "save changes" : "save event"}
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
            setDraft(emptyDraft())
            setErrors({})
            onCancelEdit()
          }}
          disabled={isSaving}
        >
          discard edits
        </button>
      )}
    </form>
  )
}

export default EditEventsForm
