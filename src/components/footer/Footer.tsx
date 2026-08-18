"use client"
import type { Route } from "next"

import React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import Image from "next/image"
import { useSession, signOut } from "@/lib/auth-client"
import { onProtectedPage } from "@/lib/app"
import PublicEmail from "@/components/shared/PublicEmail"
import { EMAILS } from "@/lib/publicEmail"
import styles from "./Footer.module.scss"

// MIGRATED: Moved Date calculation to module scope for Cache Components compatibility
// Copyright year captured at module load time (updates on redeploy)
const CURRENT_YEAR = new Date().getFullYear()

type OnNavigateEventHandler = { preventDefault: () => void }

type NavItem = {
  name: string
  page?: Route | URL
  link?: Route | string
  icon?: string
}

interface FooterLinks {
  siteNav: NavItem[]
  resources: NavItem[]
  links: NavItem[]
}

const footerLinks: FooterLinks = {
  siteNav: [
    { name: "search", page: "/search" },
    { name: "interactive globe", page: "/interactive-globe" },
    { name: "projects", page: "/projects" },
    { name: "events", page: "/events" },
    { name: "links", page: "/links" },
    { name: "about", page: "/about" },
    { name: "login", page: "/member/login" },
  ],
  resources: [
    { name: "join", page: "/join" },
    { name: "code of conduct", page: "/code-of-conduct" },
    { name: "faq", page: "/faq" },
    {
      name: "blog",
      link: "https://femalepressure.wordpress.com/category/related-content/",
    },
    { name: "press review", page: "/press-review" },
    { name: "pictures", page: "/pictures" },
    { name: "event guidelines", page: "/event-guidelines" },
  ],
  links: [
    {
      name: "instagram",
      icon: "/icons/instagram.svg",
      link: "https://www.instagram.com/femalepressure_official/",
    },
    {
      name: "facebook",
      icon: "/icons/facebook.svg",
      link: "https://www.facebook.com/femalepressure",
    },
    {
      name: "youtube",
      icon: "/icons/youtube.svg",
      link: "https://www.youtube.com/femalepressure",
    },
    {
      name: "soundcloud",
      icon: "/icons/soundcloud.svg",
      link: "https://soundcloud.com/femalepressure",
    },
    {
      name: "wordpress",
      icon: "/icons/wordpress.svg",
      link: "https://femalepressure.wordpress.com/",
    },
    {
      name: "bandcamp",
      icon: "/icons/bandcamp.svg",
      link: "https://femalepressure.bandcamp.com/",
    },
    {
      name: "bluesky",
      icon: "/icons/bluesky.svg",
      link: "https://bsky.app/profile/femalepressure.bsky.social",
    },
    {
      name: "currents",
      icon: "/icons/currents.fm.svg",
      link: "https://a.currents.fm/g/femalepressure",
    },
    {
      name: "ra",
      icon: "/icons/ra.svg",
      link: "https://ra.co/labels/16342",
    },
    {
      name: "mixcloud",
      icon: "/icons/mixcloud.svg",
      link: "https://www.mixcloud.com/female_pressure/",
    },
    {
      name: "vimeo",
      icon: "/icons/vimeo.svg",
      link: "https://vimeo.com/femalepressure",
    },
  ],
}

const Footer = () => {
  const pathname = usePathname()
  const { status } = useSession()
  const isLoggedIn = status === "authenticated"

  // footer is hidden on admin pages to set the admin area apart
  if (pathname?.startsWith("/admin")) {
    return null
  }

  function handleLogout(ev: OnNavigateEventHandler) {
    ev.preventDefault()
    if (onProtectedPage(pathname)) {
      signOut({ redirectTo: "/member/login" })
    } else {
      signOut()
    }
  }

  return (
    <footer className={styles.footer}>
      <div className={styles.links}>
        <div className={styles.linkBlock}>
          <div className={styles.linkHeading}>site navigation</div>
          {footerLinks.siteNav.map((item) => (
            <div key={item.name}>
              {item.name === "login" && isLoggedIn ? (
                <Link
                  href="/"
                  onNavigate={handleLogout}
                  className={styles.footerLink}
                >
                  logout
                </Link>
              ) : (
                <Link
                  scroll
                  className={styles.footerLink}
                  href={item.page as Route}
                >
                  {item.name}
                </Link>
              )}
            </div>
          ))}
        </div>

        <div className={styles.linkBlock}>
          <div className={styles.linkHeading}>resources</div>
          {footerLinks.resources.map((item) => {
            const href = (item.page ?? item.link)?.toString()
            const isExternal = typeof item.link === "string"

            if (!href) {
              return null
            }

            return (
              <div key={item.name}>
                {isExternal ? (
                  <a
                    href={href}
                    className={styles.footerLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.name}
                  </a>
                ) : (
                  <Link
                    scroll
                    className={styles.footerLink}
                    href={href as Route}
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            )
          })}
        </div>

        <div className={styles.linkBlock}>
          <div>
            <div className={styles.linkHeading}>get in touch</div>
            <div>
              <Link scroll href="/feedback" className={styles.footerLink}>
                feedback
              </Link>
            </div>
            <PublicEmail className={styles.footerLink} {...EMAILS.info} />
          </div>
          <div className={styles.iconContainer}>
            {footerLinks.links.map((item) => (
              <div key={item.name}>
                <a
                  className={styles.noHover}
                  href={item.link?.toString()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src={item.icon as string}
                    width={24}
                    height={24}
                    alt={`link to ${item.name}`}
                  />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.logoContainer}>
        <Image
          src="/fp-main-logo.svg"
          width={50}
          height={50}
          alt="female:pressure logo"
        />
        <div className={styles.copyrightText}>
          © {CURRENT_YEAR} -{" "}
          <Link scroll className={styles.hoverLink} href="/gdpr">
            GDPR
          </Link>{" "}
          -{" "}
          <Link scroll className={styles.hoverLink} href="/imprint">
            imprint
          </Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer
