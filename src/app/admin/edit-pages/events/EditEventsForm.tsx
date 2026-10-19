"use client"

import classnames from "classnames"
import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import type { Route } from "next"

import formStyles from "@/components/form/Form.module.scss"
import InputError, {
  fieldAria,
  invalidAria,
} from "@/components/form/InputError"
import CitySearchField from "@/components/form/CitySearchField"
import MemberSearchField from "@/components/form/MemberSearchField"
import PresetOrCustomField from "@/components/form/PresetOrCustomField"
import WebLinkField from "@/components/form/WebLinkField"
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
import { deleteKey } from "@/lib/object"
import { eventSchema } from "@/lib/validation/schemas"
import { makeId } from "@/lib/id"

import styles from "./events.module.scss"
import type { MediaDomain } from "@/interfaces/models/mediaDomain"
import { responseError } from "@/lib/http"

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
  locLink: string
  city: string
  info: string
  infoLink: string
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

// date, title and venue are refused together as a duplicate
const EVENT_KEY_FIELDS = ["date", "event", "location"]

const INTRO_OPTIONS = [
  { value: "w/", label: "w/" },
  { value: "by", label: "by" },
]

const emptyDraft = (): Draft => ({ artist: "", selectedMember: null })

const emptyForm = (): EventFormState => ({
  date: "",
  event: "",
  location: "",
  locLink: "",
  city: "",
  info: "",
  infoLink: "",
  infoComingSoon: false,
  startWord: null,
  trailingWord: "",
  artists: [],
})

const eventToForm = (event: Events): EventFormState => ({
  date: event.date.slice(0, 10),
  event: event.event,
  location: event.location,
  locLink: event.loc_link ?? "",
  city: event.city ?? "",
  info: event.info === COMING_SOON_INFO ? "" : (event.info ?? ""),
  infoLink: event.info_link ?? "",
  infoComingSoon: event.info === COMING_SOON_INFO,
  startWord: event.start_word,
  trailingWord: (event.lineup[event.lineup.length - 1]?.delimiter ?? "").trim(),
  // the last artist's delimiter is the trailing word (held above): null it, or
  // it lingers as a stale connector once the artist stops being last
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
  // per lineup row: which of its fields the schema refused, and why
  const [refusedArtists, setRefusedArtists] = useState<
    Record<string, { field: "artist" | "connector"; message: string }>
  >({})
  const formRef = useRef<HTMLFormElement>(null)
  const { scrollToFirstField } = useScrollToField(formRef)
  const { flash, clearFlash, showSuccess, showError } = useFlash()
  const [isSaving, setIsSaving] = useState(false)
  // set by "copy", so leaving edit mode keeps the form instead of emptying it
  const copiedFormRef = useRef<EventFormState | null>(null)

  useEffect(() => {
    const copied = copiedFormRef.current
    copiedFormRef.current = null
    setForm(eventToEdit ? eventToForm(eventToEdit) : (copied ?? emptyForm()))
    setDraft(emptyDraft())
    setErrors({})
    setRefusedArtists({})
    clearFlash()
    if (copied) {
      formRef.current?.querySelector<HTMLInputElement>("#event_date")?.focus()
    }
  }, [eventToEdit])

  const clearError = (key: string) => {
    setErrors((current) => {
      const keys =
        EVENT_KEY_FIELDS.includes(key) && current[key]?.length === 0
          ? EVENT_KEY_FIELDS.filter((field) => current[field]?.length === 0)
          : [key]
      if (!keys.some((field) => current[field])) {
        return current
      }
      const next = { ...current }
      keys.forEach((field) => delete next[field])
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
    // the trailing word belongs to the last position: clear it, and give artists
    // no longer last ", " as connector if theirs is empty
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

  const commitDraft = (next: Draft = draft) => {
    const name = next.artist.trim()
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
          selectedMember: next.selectedMember,
        },
      ],
    }))
    setDraft(emptyDraft())
    clearError("artists")
  }

  // Enter adds the artist instead of submitting, unless a member pick used it
  const handleAddKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" && !event.defaultPrevented) {
      event.preventDefault()
      commitDraft()
    }
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    clearFlash()

    const committed = form.artists.filter(({ artist }) => artist.trim())
    // the API expects a "connector before this artist"; derive it from the
    // previous artist's trailing delimiter (last artist's delimiter is dropped)
    const parsed = eventSchema.safeParse({
      date: form.date,
      event: form.event,
      location: form.location,
      loc_link: form.locLink,
      city: form.city,
      info: form.infoComingSoon ? COMING_SOON_INFO : form.info,
      info_link: form.infoComingSoon ? null : form.infoLink,
      start_word: form.startWord,
      trailing_word: form.trailingWord,
      artists: committed.map(({ artist, selectedMember }, index) => ({
        artist,
        member_id: selectedMember?.member_id ?? null,
        connector: index === 0 ? null : committed[index - 1].delimiter,
      })),
    })
    if (!parsed.success) {
      const fieldErrors: FormError = {
        ...parsed.error.flatten((i) => i.message).fieldErrors,
      }
      delete fieldErrors.artists
      const refused: typeof refusedArtists = {}
      const lineupErrors: string[] = []
      parsed.error.issues.forEach(({ path, message }) => {
        if (path[0] !== "artists") {
          return
        }
        if (typeof path[1] !== "number") {
          lineupErrors.push(message)
          return
        }
        // a connector is chosen on the row before the artist it precedes
        const row =
          path[2] === "connector" ? committed[path[1] - 1] : committed[path[1]]
        if (row && !refused[row.id]) {
          refused[row.id] = {
            field: path[2] === "connector" ? "connector" : "artist",
            message,
          }
        }
      })
      setErrors(
        lineupErrors.length
          ? { ...fieldErrors, artists: lineupErrors }
          : fieldErrors
      )
      setRefusedArtists(refused)
      // the trailing word field is too narrow for a message underneath
      if (fieldErrors.trailing_word) {
        showError(fieldErrors.trailing_word[0])
      }
      scrollToFirstField(Object.keys(fieldErrors))
      return
    }
    setErrors({})
    setRefusedArtists({})
    setIsSaving(true)
    const payload = parsed.data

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
      const data = (await response.json()) as {
        error?: string
        errors?: FormError
      }

      if (!response.ok) {
        if (data.errors) {
          setErrors(data.errors)
        }
        if (
          !data.errors ||
          Object.values(data.errors).every((messages) => !messages.length)
        ) {
          showError(responseError(response, data, "failed to save event"))
        }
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

  // only an empty lineup marks the add field; a refused name marks its own row
  const artistsMissing = !!errors.artists && form.artists.length === 0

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

        <div className={formStyles.formGroup} data-field="loc_link">
          <label htmlFor="event_loc_link" className={formStyles.label}>
            venue / radio link
          </label>
          <WebLinkField
            id="event_loc_link"
            value={form.locLink}
            onChange={(locLink) => {
              updateForm({ locLink })
              clearError("loc_link")
            }}
            mediaDomains={mediaDomains}
            placeholder="add a web link"
            error={errors.loc_link?.[0]}
            errorId={aria.id("loc_link")}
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

        <div className={formStyles.formGroup} data-field="info">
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
            <>
              <input
                id="event_info"
                type="text"
                value={form.info}
                onChange={(event) => {
                  updateForm({ info: event.target.value })
                  clearError("info")
                }}
                placeholder="enter name of info page"
                className={classnames(formStyles.input, {
                  [formStyles.inputError]: errors.info,
                })}
                {...aria.props("info", errors.info)}
              />
              {errors.info && (
                <InputError id={aria.id("info")} error={errors.info[0]} />
              )}
            </>
          )}
        </div>

        {!form.infoComingSoon && (
          <div className={formStyles.formGroup} data-field="info_link">
            <label
              htmlFor="event_info_link"
              className={classnames(formStyles.label, styles.infoLinkLabel)}
            >
              info link
              {form.info.trim() && (
                <span className={formStyles.asterisk}>*</span>
              )}
            </label>
            <WebLinkField
              id="event_info_link"
              value={form.infoLink}
              onChange={(infoLink) => {
                updateForm({ infoLink })
                clearError("info_link")
              }}
              mediaDomains={mediaDomains}
              placeholder="add a web link"
              error={errors.info_link?.[0]}
              errorId={aria.id("info_link")}
            />
          </div>
        )}
      </div>

      <div
        className={classnames(formStyles.formGroup, styles.fieldBlock)}
        data-field="start_word"
      >
        <span id={aria.labelId("start_word")} className={formStyles.label}>
          lineup intro
          <span className={formStyles.asterisk}>*</span>
        </span>
        <PresetOrCustomField
          value={form.startWord}
          onChange={(startWord) => {
            updateForm({ startWord })
            clearError("start_word")
          }}
          options={INTRO_OPTIONS}
          size="wide"
          placeholder="select intro"
          customPlaceholder="type a custom intro"
          labelId={aria.labelId("start_word")}
          error={!!errors.start_word}
          errorId={aria.id("start_word")}
        />
        {errors.start_word && (
          <InputError id={aria.id("start_word")} error={errors.start_word[0]} />
        )}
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
                          setRefusedArtists((rows) => deleteKey(rows, item.id))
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
                        error={refusedArtists[item.id]?.field === "artist"}
                        errorId={aria.id(`artist-${item.id}`)}
                      />
                      {refusedArtists[item.id] && (
                        <InputError
                          id={aria.id(`artist-${item.id}`)}
                          error={refusedArtists[item.id].message}
                        />
                      )}
                    </div>
                    <div className={styles.delimiterField}>
                      {isLast ? (
                        <input
                          type="text"
                          value={form.trailingWord}
                          onChange={(event) => {
                            updateForm({ trailingWord: event.target.value })
                            clearError("trailing_word")
                          }}
                          placeholder="trailing word"
                          className={classnames(
                            formStyles.input,
                            styles.trailingWordInput,
                            { [formStyles.inputError]: errors.trailing_word }
                          )}
                          {...invalidAria(!!errors.trailing_word)}
                        />
                      ) : (
                        <PresetOrCustomField
                          value={item.delimiter}
                          onChange={(delimiter) => {
                            updateArtistById(item.id, { delimiter })
                            setRefusedArtists((rows) =>
                              deleteKey(rows, item.id)
                            )
                          }}
                          error={refusedArtists[item.id]?.field === "connector"}
                          errorId={aria.id(`artist-${item.id}`)}
                          options={connectorOptions}
                          size="narrow"
                          placeholder="connector"
                          ariaLabel={
                            item.artist.trim()
                              ? `connector after ${item.artist.trim()}`
                              : "connector"
                          }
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
                commitDraft({
                  artist: selectedMember.display_name,
                  selectedMember,
                })
              }
              onClearSelection={() =>
                setDraft((current) => ({ ...current, selectedMember: null }))
              }
              placeholder="add an artist"
              clearable={false}
              error={artistsMissing}
              errorId={aria.id("artists")}
              trailing={
                <button
                  type="button"
                  className={classnames(styles.addArtistButton, {
                    [styles.addArtistButtonError]: artistsMissing,
                  })}
                  onClick={() => commitDraft()}
                  aria-label="add artist"
                >
                  <MaskedIcon
                    src={addSymbol}
                    alt="add"
                    width={18}
                    height={18}
                    color={artistsMissing ? "white" : "black"}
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
                    {form.locLink && form.location ? (
                      <a
                        className="clickLink"
                        href={form.locLink}
                        title={form.locLink}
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
                    {form.infoLink ? (
                      <a
                        className="clickLink"
                        href={form.infoLink}
                        title={form.infoLink}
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

      <div className={styles.saveButtons}>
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
              formStyles.secondary
            )}
            onClick={() => {
              copiedFormRef.current = {
                ...form,
                date:
                  form.date === eventToEdit.date.slice(0, 10) ? "" : form.date,
              }
              onCancelEdit()
            }}
            disabled={isSaving}
          >
            copy
          </button>
        )}
      </div>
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
            setRefusedArtists({})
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
