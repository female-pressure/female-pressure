"use client"

import { useId, useRef, useState } from "react"
import classnames from "classnames"

import type Podcast from "@/interfaces/models/podcast"
import { scrollToRef } from "@/lib/scroll"
import { sessionEndedError } from "@/lib/validation/errorMessages"
import MaskedIcon from "@/components/shared/MaskedIcon"
import formStyles from "@/components/form/Form.module.scss"
import styles from "./RefetchPanel.module.scss"

type Props = {
  podcasts: Podcast[]
  // the rows changed underneath the page, so the manager can refresh them
  onFinished: () => void
  // find an episode in the list below, so a failure can be looked at at once
  onShowEpisode: (episode: { number: number; is_special: boolean }) => void
  onError: (message: string) => void
}

type Mode = "cover" | "cover-and-text"
type Scope = "missing-cover" | "range"

type EpisodeResult = {
  number: number
  is_special: boolean
  status: "updated" | "skipped" | "failed"
  reason?: string
}

// what the route accepts in one request. small enough that a batch cannot time
// out against soundcloud, and it is what the progress line counts in.
const BATCH_SIZE = 5

const episodeLabel = (result: EpisodeResult) =>
  `#${result.number}${result.is_special ? " [special]" : ""}`

const RefetchPanel = ({
  podcasts,
  onFinished,
  onShowEpisode,
  onError,
}: Props) => {
  const [scope, setScope] = useState<Scope>("missing-cover")
  const [mode, setMode] = useState<Mode>("cover")
  const [from, setFrom] = useState("")
  const [to, setTo] = useState("")
  const [isRunning, setIsRunning] = useState(false)
  const [progress, setProgress] = useState({ done: 0, total: 0 })
  const [results, setResults] = useState<EpisodeResult[]>([])
  const [error, setError] = useState<string | null>(null)
  const [isOpen, setIsOpen] = useState(false)
  const bodyId = useId()
  const panelRef = useRef<HTMLDivElement>(null)
  // a ref rather than state: the loop has to see a stop that arrives mid-run
  const stopRequested = useRef(false)

  // an episode with no link has nothing to fetch from, so it is neither counted
  // here nor attempted: this list is also what the "without a cover" scope runs
  const withoutCover = podcasts.filter(
    (podcast) => !podcast.cover && !!podcast.podcast_link
  )

  const fromNumber = Number.parseInt(from, 10)
  const toNumber = Number.parseInt(to, 10)
  const hasRange = Number.isFinite(fromNumber) && Number.isFinite(toNumber)

  const selected = (
    scope === "missing-cover"
      ? withoutCover
      : hasRange
        ? podcasts.filter(
            (podcast) =>
              podcast.number >= fromNumber && podcast.number <= toNumber
          )
        : []
  )
    .slice()
    .sort((left, right) => left.number - right.number)

  const run = async () => {
    setError(null)
    setResults([])
    setProgress({ done: 0, total: selected.length })
    setIsRunning(true)
    stopRequested.current = false

    const episodes = selected.map((podcast) => ({
      number: podcast.number,
      is_special: podcast.is_special,
    }))
    const collected: EpisodeResult[] = []

    try {
      for (let index = 0; index < episodes.length; index += BATCH_SIZE) {
        if (stopRequested.current) {
          break
        }
        const response = await fetch("/api/admin/podcast/refetch", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            episodes: episodes.slice(index, index + BATCH_SIZE),
            mode,
          }),
        })
        const data = (await response.json()) as {
          results?: EpisodeResult[]
          error?: string
        }
        if (response.status === 401) {
          onError(sessionEndedError)
          break
        }
        if (!response.ok || !data.results) {
          setError(data.error ?? "the refetch request failed")
          break
        }
        collected.push(...data.results)
        setResults([...collected])
        setProgress({ done: collected.length, total: episodes.length })
      }
    } catch (runError) {
      setError(
        runError instanceof Error ? runError.message : "the refetch failed"
      )
    } finally {
      setIsRunning(false)
      onFinished()
    }
  }

  const counted = (status: EpisodeResult["status"]) =>
    results.filter((result) => result.status === status).length
  const notUpdated = results.filter((result) => result.status !== "updated")

  return (
    <div ref={panelRef} className={styles.panel}>
      <button
        type="button"
        className={styles.summary}
        aria-expanded={isOpen}
        aria-controls={bodyId}
        onClick={() => setIsOpen(!isOpen)}
      >
        re-fetch from soundcloud
        <MaskedIcon
          className={styles.arrow}
          src="/symbols/arrow-down.svg"
          width={18}
          height={10}
          color="var(--fp-accent-text, #19b8d0)"
        />
      </button>

      <div
        id={bodyId}
        inert={!isOpen}
        className={classnames(styles.collapse, isOpen && styles.open)}
        // opening reveals a panel taller than the space below the summary, so
        // bring it into view once it has grown: before, the page is too short
        // to scroll that far
        onTransitionEnd={(event) => {
          if (isOpen && event.target === event.currentTarget) {
            scrollToRef(panelRef)
          }
        }}
      >
        <div className={styles.collapseInner}>
          <div className={styles.body}>
            <fieldset className={styles.group} disabled={isRunning}>
              <legend className={styles.legend}>which episodes</legend>
              <label className={styles.choice}>
                <input
                  type="radio"
                  className={styles.radio}
                  name="refetch-scope"
                  checked={scope === "missing-cover"}
                  onChange={() => setScope("missing-cover")}
                />
                without a cover [{withoutCover.length}]
              </label>
              <label className={styles.choice}>
                <input
                  type="radio"
                  className={styles.radio}
                  name="refetch-scope"
                  checked={scope === "range"}
                  onChange={() => setScope("range")}
                />
                episodes
                <input
                  type="number"
                  min={1}
                  value={from}
                  onChange={(event) => setFrom(event.target.value)}
                  onFocus={() => setScope("range")}
                  className={classnames(formStyles.input, styles.numberInput)}
                />
                to
                <input
                  type="number"
                  min={1}
                  value={to}
                  onChange={(event) => setTo(event.target.value)}
                  onFocus={() => setScope("range")}
                  className={classnames(formStyles.input, styles.numberInput)}
                />
              </label>
            </fieldset>

            <fieldset className={styles.group} disabled={isRunning}>
              <legend className={styles.legend}>what to write</legend>
              <label className={styles.choice}>
                <input
                  type="radio"
                  className={styles.radio}
                  name="refetch-mode"
                  checked={mode === "cover"}
                  onChange={() => setMode("cover")}
                />
                the cover only
              </label>
              <label className={styles.choice}>
                <input
                  type="radio"
                  className={styles.radio}
                  name="refetch-mode"
                  checked={mode === "cover-and-text"}
                  onChange={() => setMode("cover-and-text")}
                />
                the cover, the description and the tracklist
              </label>
              {mode === "cover-and-text" && (
                <p className={styles.warning}>
                  this replaces the description and the tracklist of every
                  episode in the run with what soundcloud has now. anything
                  edited by hand in those two fields is lost. the recording
                  artist, the linked member, the special edition title and the
                  comment are not touched.
                </p>
              )}
            </fieldset>

            <div className={styles.actions}>
              <button
                type="button"
                className={formStyles.submitButton}
                onClick={run}
                disabled={isRunning || selected.length === 0}
              >
                {isRunning
                  ? `re-fetching ${progress.done} of ${progress.total}…`
                  : `re-fetch ${selected.length} ${selected.length === 1 ? "episode" : "episodes"}`}
              </button>
              {isRunning && (
                <button
                  type="button"
                  className={classnames(
                    formStyles.submitButton,
                    formStyles.warning,
                    formStyles.noTopMargin
                  )}
                  onClick={() => {
                    stopRequested.current = true
                  }}
                >
                  stop
                </button>
              )}
            </div>

            {error && (
              <p
                className={classnames(
                  formStyles.errorMessage,
                  formStyles.multiLine
                )}
              >
                {error}
              </p>
            )}

            {results.length > 0 && (
              <div className={styles.results}>
                <p className={styles.counts}>
                  {counted("updated")} updated, {counted("skipped")} skipped,{" "}
                  {counted("failed")} failed
                </p>
                {notUpdated.map((result) => (
                  <p
                    key={`${result.number}-${result.is_special}`}
                    className={classnames(
                      styles.resultRow,
                      result.status === "failed" && styles.resultFailed
                    )}
                  >
                    <button
                      type="button"
                      className={classnames(
                        formStyles.fieldLinkButton,
                        styles.episodeLink
                      )}
                      onClick={() =>
                        onShowEpisode({
                          number: result.number,
                          is_special: result.is_special,
                        })
                      }
                    >
                      {episodeLabel(result)}
                    </button>{" "}
                    {result.status}
                    {result.reason ? `: ${result.reason}` : ""}
                  </p>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default RefetchPanel
