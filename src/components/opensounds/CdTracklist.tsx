"use client"

import type Track from "@/interfaces/Track.ts"

import { useEffect, useRef, useState } from "react"
import { buildAssetUrl } from "@/lib/app"
import PlayIcon from "@/components/vectors/PlayIcon"
import PauseIcon from "@/components/vectors/PauseIcon"
import ArtistLink from "@/components/opensounds/ArtistLink"
import {
  addListener,
  removeListener,
  notifyPlaying,
  type Listener,
} from "./TrackCoordinator"

import styles from "./CdTracklist.module.scss"

const TrackPlayer = ({ src }: { src: string }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0) // 0..1

  useEffect(() => {
    const listener: Listener = (playingEl) => {
      if (playingEl !== audioRef.current && audioRef.current) {
        audioRef.current.pause()
      }
    }
    addListener(listener)
    return () => {
      removeListener(listener)
    }
  }, [])

  const toggle = () => {
    const el = audioRef.current
    if (!el) {
      return
    }
    if (el.paused) {
      notifyPlaying(el)
      el.play().catch(() => {
        // swallow autoplay/decoding errors silently
      })
    } else {
      el.pause()
    }
  }

  return (
    <span className={styles.trackPlayer}>
      <button
        type="button"
        className={styles.trackPlayBtn}
        onClick={toggle}
        aria-label={playing ? "pause" : "play"}
        aria-pressed={playing}
      >
        {playing ? <PauseIcon /> : <PlayIcon />}
      </button>
      <span
        className={styles.trackProgress}
        role="slider"
        aria-label="Seek"
        aria-valuenow={Math.round(progress * 100)}
        aria-valuemin={0}
        aria-valuemax={100}
        data-active={playing ? "true" : "false"}
        onClick={(e) => {
          const el = audioRef.current
          if (!el || !el.duration) {
            return
          }
          const rect = e.currentTarget.getBoundingClientRect()
          el.currentTime =
            Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)) *
            el.duration
          if (el.paused) {
            notifyPlaying(el)
            el.play().catch(() => {})
          }
        }}
      >
        <span
          className={styles.trackProgressFill}
          style={{ transform: `scaleX(${progress})` }}
        />
      </span>
      <audio
        ref={audioRef}
        src={src}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          setPlaying(false)
          setProgress(0)
        }}
        onTimeUpdate={(e) => {
          const el = e.currentTarget
          if (el.duration > 0) {
            setProgress(el.currentTime / el.duration)
          }
        }}
      />
    </span>
  )
}

const TrackRow = ({ track }: { track: Track }) => (
  <div className={styles.trackRow}>
    {track.n}. <ArtistLink name={track.artist} href={track.artistHref} />
    {track.artist2 && (
      <>
        {" "}
        &amp; <ArtistLink name={track.artist2} href={track.artist2Href ?? ""} />
      </>
    )}
    {track.feat && (
      <>
        {" "}
        {track.featPrefix ?? "feat."}{" "}
        <ArtistLink name={track.feat} href={track.featHref ?? ""} />
      </>
    )}
    {" - "}
    {track.title}
    {track.audio && <TrackPlayer src={buildAssetUrl(track.audio, "audio")} />}
  </div>
)

export const CdTracklist = ({ tracks }: { tracks: Track[] }) => (
  <div className={styles.trackList}>
    {tracks.map((t) => (
      <TrackRow key={t.n} track={t} />
    ))}
  </div>
)
