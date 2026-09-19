"use client"

import classnames from "classnames"
import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"

import type Podcast from "@/interfaces/models/podcast"
import type { AdminMemberSearchOption } from "@/interfaces/models/search"
import type { ParsedPodcastDraft } from "@/lib/podcastSoundcloud"
import { getPodcastEmbedSrc } from "@/lib/podcastSoundcloud"
import formStyles from "@/components/form/Form.module.scss"
import MemberSearchField from "@/components/form/MemberSearchField"
import AutoGrowTextarea from "@/components/form/AutoGrowTextarea"
import InputError from "@/components/form/InputError"
import InfoBubble from "@/components/shared/InfoBubble"
import Flash from "@/components/shared/Flash"
import { useFlash } from "@/hooks/useFlash"
import { useScrollToField } from "@/hooks/useScrollToField"
import { ownAssetSrc } from "@/lib/app"
import { applyHouseStyle } from "@/lib/houseStyle"
import PodcastTextPreview from "./PodcastTextPreview"
import SoundCloudPlayer from "./SoundCloudPlayer"
import styles from "./EditPodcastForm.module.scss"

type PodcastFormState = {
  number: string
  recording_artist: string
  description_html: string
  tracklistText: string
  podcast_link: string
  cover_url: string | null
  is_special: boolean
  special_title: string
  selectedMember: AdminMemberSearchOption | null
}

type Props = {
  podcastToEdit: Podcast | null
  onCancelEdit: () => void
  onSaved: (saved: { number: number; is_special: boolean }) => void
}

// the tracklist as it is saved: one line per track, trimmed, in the house style,
// empty lines dropped. the preview shows the same lines
const tracklistLines = (text: string): string[] =>
  text
    .split("\n")
    .map((line) => applyHouseStyle(line.trim()))
    .filter(Boolean)

const emptyPodcastForm = (): PodcastFormState => ({
  number: "",
  recording_artist: "",
  description_html: "",
  tracklistText: "",
  podcast_link: "",
  cover_url: null,
  is_special: false,
  special_title: "",
  selectedMember: null,
})

const draftToForm = (draft: ParsedPodcastDraft): PodcastFormState => ({
  // both are empty for a special edition, whose title carries neither
  number: draft.number?.toString() ?? "",
  recording_artist: draft.recording_artist,
  description_html: draft.description_html,
  tracklistText: draft.tracklist.join("\n"),
  podcast_link: draft.podcast_link,
  cover_url: draft.cover_url,
  is_special: false,
  special_title: "",
  selectedMember: null,
})

const podcastToForm = (podcast: Podcast): PodcastFormState => ({
  number: podcast.number.toString(),
  recording_artist: podcast.recording_artist ?? "",
  description_html: podcast.description_html,
  tracklistText: podcast.tracklist.join("\n"),
  podcast_link: podcast.podcast_link ?? "",
  cover_url: null,
  is_special: podcast.is_special,
  special_title: podcast.special_title ?? "",
  selectedMember:
    podcast.member_id && podcast.slug
      ? {
          member_id: podcast.member_id,
          display_name:
            podcast.member_display_name ?? podcast.recording_artist ?? "",
          slug: podcast.slug,
        }
      : null,
})

// the save fields the form can mark. a failed save with nothing but these is
// reported by marking them; anything else keeps its own message in the flash,
// because nothing would turn red to explain it.
const MARKED_FIELDS = [
  "number",
  "recording_artist",
  "member_id",
  "podcast_link",
  "cover_url",
  "description_html",
  "tracklist",
  "special_title",
]

type FieldErrors = Record<string, string[]>

// the error keys a form field owns. most are the same name, but the tracklist
// is one textarea behind an array, and the member search sets two at once.
const ERROR_FIELDS_FOR: Record<string, string[]> = {
  number: ["number"],
  recording_artist: ["recording_artist", "member_id"],
  selectedMember: ["member_id", "recording_artist"],
  podcast_link: ["podcast_link"],
  cover_url: ["cover_url"],
  description_html: ["description_html"],
  tracklistText: ["tracklist"],
  // the special title is only required while the box is ticked
  is_special: ["special_title"],
  special_title: ["special_title"],
}

const EditPodcastForm = ({ podcastToEdit, onCancelEdit, onSaved }: Props) => {
  const router = useRouter()
  const wrapperRef = useRef<HTMLDivElement>(null)
  const { scrollToFirstField } = useScrollToField(wrapperRef)
  const [soundcloudUrl, setSoundcloudUrl] = useState("")
  const [form, setForm] = useState<PodcastFormState>(emptyPodcastForm)
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const { flash, clearFlash, showSuccess, showError, errorMessage } = useFlash()
  const [fetchError, setFetchError] = useState<string | null>(null)
  const [isFetching, setIsFetching] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [artistSearchToken, setArtistSearchToken] = useState(0)
  const storedCoverSrc = ownAssetSrc(podcastToEdit?.cover)

  useEffect(() => {
    if (!podcastToEdit) {
      return
    }

    setSoundcloudUrl("")
    setForm(podcastToForm(podcastToEdit))
    setFieldErrors({})
    clearFlash()
    setFetchError(null)
    clearFlash()
  }, [podcastToEdit])

  // a field stops being marked as soon as it is edited. the flash goes with the
  // last of them, since it would otherwise point at nothing red.
  const clearErrorsFor = (formFields: string[]) => {
    const affected = formFields.flatMap(
      (field) => ERROR_FIELDS_FOR[field] ?? []
    )
    if (!affected.some((field) => fieldErrors[field])) {
      return
    }
    const remaining = { ...fieldErrors }
    for (const field of affected) {
      delete remaining[field]
    }
    setFieldErrors(remaining)
    if (Object.keys(remaining).length === 0 && errorMessage) {
      clearFlash()
    }
  }

  const updateForm = (patch: Partial<PodcastFormState>) => {
    setForm((current) => ({ ...current, ...patch }))
    clearErrorsFor(Object.keys(patch))
  }

  const handleFetch = async () => {
    setFetchError(null)
    setFieldErrors({})
    clearFlash()
    setIsFetching(true)

    try {
      const response = await fetch("/api/admin/podcast/fetch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: soundcloudUrl }),
      })

      const data = (await response.json()) as {
        draft?: ParsedPodcastDraft
        error?: string
      }

      // a failed fetch leaves the form alone: it may hold the episode being
      // edited, and emptying it would discard that over a bad url
      if (!response.ok) {
        setFetchError(data.error ?? "failed to fetch podcast data")
        return
      }

      if (!data.draft) {
        setFetchError("no podcast draft returned")
        return
      }

      setForm(draftToForm(data.draft))
      // propose a matching member for the fetched recording artist, with the
      // dropdown open, so it can be linked in one click
      setArtistSearchToken((token) => token + 1)
    } catch (err) {
      setFetchError(
        err instanceof Error ? err.message : "failed to fetch podcast data"
      )
    } finally {
      setIsFetching(false)
    }
  }

  const handleSave = async () => {
    clearFlash()
    setFieldErrors({})
    setIsSaving(true)

    const formPayload = {
      number: Number.parseInt(form.number, 10),
      recording_artist: form.recording_artist.trim(),
      podcast_link:
        getPodcastEmbedSrc(form.podcast_link) ?? form.podcast_link.trim(),
      cover_url: form.cover_url,
      member_id: form.selectedMember?.member_id ?? null,
      is_special: form.is_special,
      special_title: form.special_title.trim(),
      description_html: applyHouseStyle(form.description_html.trim()),
      tracklist: tracklistLines(form.tracklistText),
    }
    const payload = podcastToEdit
      ? {
          ...formPayload,
          version: podcastToEdit.version,
          recording_artist: formPayload.recording_artist || null,
          podcast_link: formPayload.podcast_link || null,
          special_title: formPayload.is_special
            ? formPayload.special_title || null
            : null,
        }
      : formPayload

    try {
      const endpoint = podcastToEdit
        ? `/api/admin/podcast/${podcastToEdit.number}/${podcastToEdit.is_special}`
        : "/api/admin/podcast"
      const response = await fetch(endpoint, {
        method: podcastToEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      const data = (await response.json()) as {
        error?: string
        errors?: FieldErrors
      }

      if (!response.ok) {
        const errors = data.errors ?? {}
        const marked = Object.keys(errors).filter((field) =>
          MARKED_FIELDS.includes(field)
        )
        setFieldErrors(errors)
        // every problem is shown under its own field, so the flash only says
        // to look. a field the form cannot mark keeps its message there.
        if (marked.length > 0 && marked.length === Object.keys(errors).length) {
          showError("please check the marked fields")
          scrollToFirstField(marked)
        } else {
          showError(data.error ?? "failed to save podcast")
        }
        return
      }

      showSuccess(podcastToEdit ? "podcast updated" : "podcast saved")
      setSoundcloudUrl("")
      setForm(emptyPodcastForm())
      onSaved({ number: payload.number, is_special: payload.is_special })
      router.refresh()
    } catch (saveError) {
      showError(
        saveError instanceof Error
          ? saveError.message
          : "failed to save podcast"
      )
    } finally {
      setIsSaving(false)
    }
  }

  // every problem for a field, each on its own line under it
  const errorsFor = (...fields: string[]) => {
    const messages = fields.flatMap((field) => fieldErrors[field] ?? [])
    return messages.length === 0 ? null : messages
  }

  return (
    <div className={styles.formWrapper} ref={wrapperRef}>
      <h2>
        {podcastToEdit
          ? `edit podcast #${podcastToEdit.number}`
          : "add a new podcast"}
      </h2>
      <div className={formStyles.formGroup}>
        <label htmlFor="soundcloud_url" className={formStyles.label}>
          soundcloud url
          {!podcastToEdit && <span className={formStyles.asterisk}>*</span>}
        </label>
        <input
          id="soundcloud_url"
          type="url"
          value={soundcloudUrl}
          onChange={(event) => setSoundcloudUrl(event.target.value)}
          placeholder="https://soundcloud.com/femalepressure/episode-url"
          className={classnames(formStyles.input, styles.wideInput)}
        />
        {fetchError && <p className={formStyles.errorMessage}>{fetchError}</p>}
        <button
          type="button"
          className={classnames(
            formStyles.submitButton,
            formStyles.accountSettings
          )}
          onClick={handleFetch}
          disabled={!soundcloudUrl.trim() || isFetching}
        >
          {isFetching ? "fetching…" : "fetch"}
        </button>
      </div>

      <Flash flash={flash} onClear={clearFlash} />

      {form && (
        <>
          <div className={styles.fieldRow}>
            <div
              className={classnames(formStyles.formGroup, styles.artistField)}
              data-field="recording_artist"
            >
              <div
                className={classnames(
                  formStyles.labelGroup,
                  styles.artistLabelGroup
                )}
              >
                <label htmlFor="recording_artist" className={formStyles.label}>
                  recording artist
                  {!podcastToEdit && (
                    <span className={formStyles.asterisk}>*</span>
                  )}
                </label>
                <InfoBubble>
                  to link a band or alias: search for and select the member you
                  want to link, then edit the name to the band or alias. the
                  recording artist shows your text and links to their profile.
                </InfoBubble>
              </div>
              <MemberSearchField
                error={!!errorsFor("recording_artist", "member_id")}
                value={form.recording_artist}
                selectedMember={form.selectedMember}
                onChange={(value) => updateForm({ recording_artist: value })}
                onSelect={(member) =>
                  updateForm({
                    recording_artist: member.display_name,
                    selectedMember: member,
                  })
                }
                onClearSelection={() => updateForm({ selectedMember: null })}
                searchToken={artistSearchToken}
              />
              {errorsFor("recording_artist", "member_id")?.map((message) => (
                <InputError key={message} error={message} />
              ))}
            </div>

            <div
              className={classnames(formStyles.formGroup, styles.numberField)}
              data-field="number"
            >
              <label htmlFor="podcast_number" className={formStyles.label}>
                episode number
                <span className={formStyles.asterisk}>*</span>
              </label>
              <input
                id="podcast_number"
                type="number"
                min={1}
                value={form.number}
                onChange={(event) => updateForm({ number: event.target.value })}
                className={classnames(
                  formStyles.input,
                  styles.noSpinner,
                  !!errorsFor("number") && formStyles.inputError
                )}
              />
              {errorsFor("number")?.map((message) => (
                <InputError key={message} error={message} />
              ))}
            </div>
          </div>

          <div className={formStyles.formGroup} data-field="cover_url">
            <span className={formStyles.label}>cover</span>
            {storedCoverSrc ? (
              <Image
                src={storedCoverSrc}
                alt={`podcast #${form.number} cover`}
                width={166}
                height={166}
                unoptimized
                className={styles.coverPreview}
              />
            ) : null}
            {form.cover_url ? (
              <span className={styles.coverNote}>
                {storedCoverSrc
                  ? "a new cover was fetched on the server; it replaces the stored one when you save, and is not loaded from SoundCloud in this form"
                  : "a cover was fetched on the server; it is stored on the asset server when you save, and is not loaded from SoundCloud in this form"}
              </span>
            ) : storedCoverSrc ? null : (
              <span className={styles.coverNote}>
                no stored cover; fetch the SoundCloud URL to add one
              </span>
            )}
            {errorsFor("cover_url")?.map((message) => (
              <InputError key={message} error={message} />
            ))}
          </div>

          <div className={formStyles.formGroup}>
            <span className={formStyles.label}>player</span>
            {getPodcastEmbedSrc(form.podcast_link) ? (
              <SoundCloudPlayer
                embed={form.podcast_link}
                title={`podcast #${form.number} preview`}
                cover={podcastToEdit?.cover}
              />
            ) : (
              <p className={formStyles.errorMessage}>
                no valid soundcloud embed found
              </p>
            )}
          </div>

          <div className={formStyles.formGroup} data-field="podcast_link">
            <label htmlFor="podcast_link" className={formStyles.label}>
              embed code
              {!podcastToEdit && <span className={formStyles.asterisk}>*</span>}
            </label>
            <AutoGrowTextarea
              id="podcast_link"
              placeholder="paste the soundcloud embed code"
              value={form.podcast_link}
              onChange={(event) =>
                updateForm({ podcast_link: event.target.value })
              }
              className={classnames(
                formStyles.textarea,
                styles.embedTextarea,
                !!errorsFor("podcast_link") && formStyles.inputError
              )}
            />
            {errorsFor("podcast_link")?.map((message) => (
              <InputError key={message} error={message} />
            ))}
          </div>

          <div className={formStyles.formGroup} data-field="description_html">
            <label htmlFor="description_html" className={formStyles.label}>
              description
              <span className={formStyles.asterisk}>*</span>
            </label>
            <AutoGrowTextarea
              id="description_html"
              placeholder="add a podcast description"
              value={form.description_html}
              onChange={(event) =>
                updateForm({ description_html: event.target.value })
              }
              className={classnames(
                formStyles.textarea,
                styles.descriptionTextarea,
                !!errorsFor("description_html") && formStyles.inputError
              )}
            />
            {errorsFor("description_html")?.map((message) => (
              <InputError key={message} error={message} />
            ))}
            <PodcastTextPreview
              kind="description"
              defaultOpen
              html={applyHouseStyle(form.description_html.trim())}
            />
          </div>

          <div className={formStyles.formGroup} data-field="tracklist">
            <label htmlFor="tracklist" className={formStyles.label}>
              tracklist
              <span className={formStyles.asterisk}>*</span>
            </label>
            <AutoGrowTextarea
              id="tracklist"
              placeholder="add one track per line"
              value={form.tracklistText}
              onChange={(event) =>
                updateForm({ tracklistText: event.target.value })
              }
              className={classnames(
                formStyles.textarea,
                styles.tracklistTextarea,
                !!errorsFor("tracklist") && formStyles.inputError
              )}
            />
            {errorsFor("tracklist")?.map((message) => (
              <InputError key={message} error={message} />
            ))}
            <PodcastTextPreview
              kind="tracklist"
              defaultOpen={false}
              lines={tracklistLines(form.tracklistText)}
            />
          </div>

          <div className={formStyles.formGroup}>
            <div className={formStyles.checkBoxWrapper}>
              <input
                id="is_special"
                type="checkbox"
                checked={form.is_special}
                onChange={(event) =>
                  updateForm({ is_special: event.target.checked })
                }
              />
              <label
                htmlFor="is_special"
                className={classnames(
                  formStyles.labelRight,
                  styles.specialLabel
                )}
              >
                this podcast is a special edition
              </label>
            </div>
          </div>

          {form.is_special && (
            <div className={formStyles.formGroup} data-field="special_title">
              <label htmlFor="special_title" className={formStyles.label}>
                special edition title
              </label>
              <input
                id="special_title"
                type="text"
                placeholder="enter podcast title"
                value={form.special_title}
                onChange={(event) =>
                  updateForm({ special_title: event.target.value })
                }
                required
                className={classnames(
                  formStyles.input,
                  styles.wideInput,
                  !!errorsFor("special_title") && formStyles.inputError
                )}
              />
              {errorsFor("special_title")?.map((message) => (
                <InputError key={message} error={message} />
              ))}
            </div>
          )}

          <button
            type="button"
            className={formStyles.submitButton}
            onClick={handleSave}
            disabled={isSaving}
          >
            {isSaving
              ? "saving…"
              : podcastToEdit
                ? "save changes"
                : "add new podcast"}
          </button>
          {podcastToEdit && (
            <button
              type="button"
              className={classnames(
                formStyles.submitButton,
                formStyles.warning,
                formStyles.noTopMargin
              )}
              onClick={() => {
                setForm(emptyPodcastForm())
                clearFlash()
                setFetchError(null)
                onCancelEdit()
              }}
              disabled={isSaving}
            >
              discard edits
            </button>
          )}
        </>
      )}
    </div>
  )
}

export default EditPodcastForm
