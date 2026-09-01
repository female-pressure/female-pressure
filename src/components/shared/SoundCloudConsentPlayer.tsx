"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import type { Route } from "next"
import { buildPodcastCoverUrl } from "@/lib/app"
import { getPodcastEmbedSrc } from "@/lib/podcastSoundcloud"
import styles from "./SoundCloudConsentPlayer.module.scss"

const CONSENT_KEY = "fp-soundcloud-embed-consent"
const DEFAULT_EXTERNAL_HREF =
  "https://soundcloud.com/femalepressure/sets/podcast"

type Props = {
  embed: string
  title?: string
  externalHref?: string
  cover?: string | null
}

const readConsent = (): boolean => {
  try {
    return window.sessionStorage.getItem(CONSENT_KEY) === "1"
  } catch {
    return false
  }
}

const writeConsent = () => {
  try {
    window.sessionStorage.setItem(CONSENT_KEY, "1")
  } catch {
    // Ignore unavailable storage, for example in restricted browser contexts.
  }
}

const SoundCloudConsentPlayer = ({
  embed,
  title = "soundcloud player",
  externalHref = DEFAULT_EXTERNAL_HREF,
  cover,
}: Props) => {
  const src = getPodcastEmbedSrc(embed)
  const coverSrc = cover ? buildPodcastCoverUrl(cover) : null
  const [activated, setActivated] = useState(false)

  useEffect(() => {
    setActivated(readConsent())
  }, [])

  if (!src) {
    return null
  }

  const handleLoad = () => {
    writeConsent()
    setActivated(true)
  }

  if (activated) {
    return (
      <div className={styles.player}>
        <iframe allow="autoplay" src={src} title={title} />
      </div>
    )
  }

  return (
    <div className={styles.facade}>
      {coverSrc && (
        <button
          type="button"
          className={styles.coverButton}
          onClick={handleLoad}
          aria-label={`load ${title}`}
        >
          <Image
            src={coverSrc}
            alt={`${title} cover`}
            width={166}
            height={166}
            unoptimized
            className={styles.cover}
          />
        </button>
      )}
      <div className={styles.facadeContent}>
        <button
          type="button"
          className={styles.loadButton}
          onClick={handleLoad}
        >
          click to load player
        </button>
        <p className={styles.disclosure}>
          loads content from soundcloud, which may set cookies. see our{" "}
          <Link href="/privacy" className="clickLink">
            privacy notice
          </Link>
          .
        </p>
        {externalHref && (
          <p className={styles.externalLink}>
            open on{" "}
            <Link
              href={externalHref as Route}
              target="_blank"
              rel="noopener noreferrer"
              className="clickLink"
              title={externalHref}
            >
              soundcloud
            </Link>
          </p>
        )}
      </div>
    </div>
  )
}

export default SoundCloudConsentPlayer
