"use client"

import type { HTMLAttributeReferrerPolicy } from "react"
import { useSyncExternalStore } from "react"
import Image from "next/image"
import Link from "next/link"
import type { Route } from "next"

import styles from "./EmbedConsentPlayer.module.scss"

export type EmbedProvider = "bandcamp" | "soundcloud" | "vimeo" | "youtube"

/*
 * One component, two states: it renders a placeholder until the visitor
 * consents, then the provider's player in its place.
 *
 * Nothing is requested from the provider until the visitor clicks. The privacy
 * notice states exactly that, so the placeholder must never pull a thumbnail
 * from the provider either: any cover passed in has to come from our own assets.
 *
 * Consent is per provider and per tab. It lives in sessionStorage, so it is gone
 * when the tab closes and nothing about it reaches our server. The notice
 * describes that too, so do not move it to localStorage or to a cookie.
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
 * A page can hold many embeds from one provider (the pussy riot page has 17
 * bandcamp players for one album). Consent is given per provider, so one click
 * has to load all of them: every mounted player subscribes here and re-reads
 * its provider's consent whenever any of them grants it.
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
   * className sizes the embed and is the caller's existing wrapper class, so
   * the loaded player keeps exactly the dimensions it has today. It wraps the
   * placeholder too, so the facade occupies the same box as the player it
   * replaces instead of collapsing to its own height.
   */
  className?: string
  iframeClassName?: string
  /*
   * "row" is a left-aligned flow row, right for an audio player, with the cover
   * beside the text. "overlay" covers the caller's ratio box instead, so a 16:9
   * video keeps its shape and reads as a video player rather than a strip of
   * text.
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
