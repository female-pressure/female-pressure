"use client"

import type { HTMLAttributeReferrerPolicy } from "react"
import { useSyncExternalStore } from "react"
import Image from "next/image"
import Link from "next/link"
import type { Route } from "next"

import styles from "./EmbedConsentPlayer.module.scss"

export type EmbedProvider = "bandcamp" | "soundcloud" | "vimeo" | "youtube"

/*
 * A placeholder until the visitor consents, then the provider's player.
 *
 * Nothing is requested from the provider before the click — the privacy notice
 * says so, which is why a cover has to come from our own assets rather than
 * from a provider thumbnail.
 *
 * Consent is per provider and per tab, in sessionStorage: gone when the tab
 * closes, never reaching our server. The notice describes that too, so it must
 * not move to localStorage or a cookie.
 */
const consentKey = (provider: EmbedProvider) => `fp-${provider}-embed-consent`

const readConsent = (provider: EmbedProvider): boolean => {
  try {
    return window.sessionStorage.getItem(consentKey(provider)) === "1"
  } catch {
    // storage can be unavailable, for example in a locked-down browser
    return false
  }
}

/*
 * A page can hold many embeds of one provider [17 bandcamp players on the pussy
 * riot page], and consent is per provider, so one click loads all of them:
 * every mounted player subscribes here and re-reads on any grant.
 */
const listeners = new Set<() => void>()

const subscribe = (onChange: () => void) => {
  listeners.add(onChange)
  return () => {
    listeners.delete(onChange)
  }
}

const grantConsent = (provider: EmbedProvider) => {
  try {
    window.sessionStorage.setItem(consentKey(provider), "1")
  } catch {
    // if it cannot be stored the player still loads, it just asks again later
  }
  listeners.forEach((onChange) => onChange())
}

const providerName: Record<EmbedProvider, string> = {
  bandcamp: "bandcamp",
  soundcloud: "soundcloud",
  vimeo: "vimeo",
  youtube: "youtube",
}

const classes = (...values: (string | undefined)[]) =>
  values.filter(Boolean).join(" ")

type Props = {
  provider: EmbedProvider
  /* the finished embed url, already built by the caller */
  src: string | null
  title: string
  /*
   * The caller's own wrapper class, which sizes the embed. It wraps the
   * placeholder too, so the facade fills the same box as the player.
   */
  className?: string
  iframeClassName?: string
  /*
   * "row": a left-aligned row with the cover beside the text, for audio.
   * "overlay": covers the caller's ratio box, so a 16:9 video keeps its shape.
   */
  variant?: "row" | "overlay"
  /* absolute url of a cover image on our own assets domain, never the provider's */
  cover?: string | null
  coverAlt?: string
  externalHref?: string
  allow?: string
  allowFullScreen?: boolean
  referrerPolicy?: HTMLAttributeReferrerPolicy
}

const EmbedConsentPlayer = ({
  provider,
  src,
  title,
  className,
  iframeClassName,
  variant = "row",
  cover,
  coverAlt,
  externalHref,
  allow,
  allowFullScreen,
  referrerPolicy,
}: Props) => {
  // the server snapshot is always false, so nothing is ever embedded in the html
  const activated = useSyncExternalStore(
    subscribe,
    () => readConsent(provider),
    () => false
  )

  if (!src) {
    return null
  }

  const load = () => grantConsent(provider)

  if (activated) {
    return (
      <div className={classes(styles.player, className)}>
        <iframe
          className={iframeClassName}
          src={src}
          title={title}
          loading="lazy"
          allow={allow}
          allowFullScreen={allowFullScreen}
          referrerPolicy={referrerPolicy}
        />
      </div>
    )
  }

  const body = (
    <>
      {cover && (
        <button
          type="button"
          className={styles.coverButton}
          onClick={load}
          aria-label={`load ${title}`}
        >
          <Image
            src={cover}
            alt={coverAlt ?? ""}
            width={146}
            height={146}
            unoptimized
            className={styles.cover}
          />
        </button>
      )}
      <div className={styles.facadeContent}>
        <button type="button" className={styles.loadButton} onClick={load}>
          click to load player
        </button>
        <p className={styles.disclosure}>
          loads content from {providerName[provider]}, which may set cookies.
          see our{" "}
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
              {providerName[provider]}
            </Link>
          </p>
        )}
      </div>
    </>
  )

  const isOverlay = variant === "overlay"

  return (
    <div
      className={classes(
        styles.player,
        isOverlay ? undefined : styles.rowBox,
        className
      )}
    >
      <div
        className={classes(
          styles.facade,
          isOverlay ? styles.facadeOverlay : undefined
        )}
      >
        {body}
      </div>
    </div>
  )
}

export default EmbedConsentPlayer
