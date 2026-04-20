"use client"

import { useEffect, useRef, useState } from "react"
import styles from "./CdTracklist.module.scss"
import PlayIcon from "@/components/vectors/PlayIcon"
import PauseIcon from "@/components/vectors/PauseIcon"
import ArtistLink from "@/components/opensounds/ArtistLink"
import {
  addListener,
  removeListener,
  notifyPlaying,
  type Listener,
} from "./TrackCoordinator"

export type Track = {
  n: string
  artist: string
  artistHref: string
  // optional second artist (for collabs like "Ravissa & Dunja")
  artist2?: string
  artist2Href?: string
  // optional featured artist (for "June feat. Suetoyou")
  feat?: string
  featHref?: string
  // optional prefix shown before the featured artist's link (e.g. "feat.")
  featPrefix?: string
  title: string
  // omit `audio` to render the track without a player
  audio?: string
}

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
    {track.audio && <TrackPlayer src={track.audio} />}
  </div>
)

export const CdTracklist = ({ tracks }: { tracks: Track[] }) => (
  <div className={styles.trackList}>
    {tracks.map((t) => (
      <TrackRow key={t.n} track={t} />
    ))}
  </div>
)

export const cd1Tracks: Track[] = [
  {
    n: "01",
    artist: "Catarina Pratter",
    artistHref: "https://www.discogs.com/artist/217199-Catarina-Pratter",
    title: "Let Me Go",
    audio: "/audio/opensounds/cd1/01-Catarina_Pratter-Let_Me_Go.mp3",
  },
  {
    n: "02",
    artist: "Ravissa",
    artistHref: "https://soundcloud.com/djravissa",
    title: "Track3",
    audio: "/audio/opensounds/cd1/02-Ravissa-Track_3.mp3",
  },
  {
    n: "03",
    artist: "Chra",
    artistHref: "https://www.trost.at/artist-chra.html",
    title: "land(of)mine",
    audio: "/audio/opensounds/cd1/03-Chra-land(of)mine.mp3",
  },
  {
    n: "04",
    artist: "Tibcurl",
    artistHref: "https://www.discogs.com/artist/476936-Tibcurl",
    title: "Uma",
    audio: "/audio/opensounds/cd1/04-Tibcurl-Uma.mp3",
  },
  {
    n: "05",
    artist: "Dunja",
    artistHref: "https://www.discogs.com/artist/293339-Dunja-2",
    title: "Pirol",
    audio: "/audio/opensounds/cd1/05-Dunja-Pirol.mp3",
  },
  {
    n: "06",
    artist: "Catarina Pratter",
    artistHref: "https://www.discogs.com/artist/217199-Catarina-Pratter",
    title: "Give It Up",
    audio: "/audio/opensounds/cd1/06-Catarina_Pratter-Give_It_Up.mp3",
  },
  {
    n: "07",
    artist: "Silly",
    artistHref: "http://skylla.klingt.org/",
    title: "Xylish",
    audio: "/audio/opensounds/cd1/07-Silly-Xylish.mp3",
  },
  {
    n: "08",
    artist: "irradiation",
    artistHref: "https://www.facebook.com/irradiationTEMP",
    title: "wunschtraum nr1",
    audio: "/audio/opensounds/cd1/08-irradiation-wunschtraum_nr1.mp3",
  },
  {
    n: "09",
    artist: "Shroombab",
    artistHref: "https://shroombab.at/",
    artist2: "Terra",
    title: "Oh Johnny",
    audio: "/audio/opensounds/cd1/09-Shroombab_Terra-Oh_Johnny.mp3",
  },
  {
    n: "10",
    artist: "Electric Indigo",
    artistHref: "https://indigo-inc.at/",
    feat: "Barca Baxant",
    featPrefix: "feat.",
    title: "Dirty Floor",
    audio:
      "/audio/opensounds/cd1/10-Electric_Indigo_Barca_Baxant-Dirty_Floor.mp3",
  },
  {
    n: "11",
    artist: "Ravissa",
    artistHref: "https://soundcloud.com/djravissa",
    artist2: "Dunja",
    artist2Href: "https://www.play.fm/dunja",
    title: "JF",
    audio: "/audio/opensounds/cd1/11-Ravissa_Dunja-JF.mp3",
  },
  {
    n: "12",
    artist: "Shroombab",
    artistHref: "https://shroombab.at/",
    title: "Night Owl",
    audio: "/audio/opensounds/cd1/12-Shroombab-Night_Owl.mp3",
  },
  {
    n: "13",
    artist: "Dunja",
    artistHref: "https://www.play.fm/dunja",
    title: "1000 Miles",
    audio: "/audio/opensounds/cd1/13-Dunja-1000_Miles.mp3",
  },
  {
    n: "14",
    artist: "Electric Indigo",
    artistHref: "https://indigo-inc.at/",
    title: "Beautiful Angelica",
    audio:
      "/audio/opensounds/cd1/14-Electric_Indigo-Beautiful_Angelica_(os_edit).mp3",
  },
  {
    n: "15",
    artist: "June",
    artistHref: "", // no link for June — handled by ArtistLink
    feat: "Suetoyou",
    featHref: "https://fm4.orf.at/soundpark/s/suetoyou/main",
    featPrefix: "feat.",
    title: "No Angel",
    audio: "/audio/opensounds/cd1/15-June_feat_Suetoyou-No_Angel.mp3",
  },
  {
    n: "16",
    artist: "Catarina Pratter",
    artistHref: "https://www.discogs.com/artist/217199-Catarina-Pratter",
    title: "Groove, Bastard!",
    audio: "/audio/opensounds/cd1/16-Catarina_Pratter-Groove_Bastard.mp3",
  },
]
