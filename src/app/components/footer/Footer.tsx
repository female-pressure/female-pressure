"use client"

import React from "react"
import Link from "next/link"
import Image from "next/image"
import type { Route } from "next"
import { useSession, signOut } from "next-auth/react"

import styles from "./Footer.module.scss"

type navItems = {
  name: string
  page?: Route | URL
  link?: Route | URL
  icon?: string
}
interface FooterLinks {
  siteNav: navItems[]
  resources: navItems[]
  links: navItems[]
}
const footerLinks: FooterLinks = {
  siteNav: [
    { name: "search", page: "/search" },
    { name: "projects", page: "/projects" },
    { name: "merch", page: "/merch" },
    { name: "events", page: "/events" },
    { name: "links", page: "/links" },
    { name: "about", page: "/about" },
    { name: "login", page: "/login" },
  ],
  resources: [
    { name: "interactive map", page: "/interactive-map" },
    { name: "code of conduct", page: "/code-of-conduct" },
    { name: "faq", page: "/faq" },
    {
      name: "blog",
      link: "https://femalepressure.wordpress.com/category/related-content/",
    },
    {
      name: "press review",
      link: "https://femalepressure.wordpress.com/press-review/",
    },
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

const Footer: React.FC = () => {
  const { data: session, status } = useSession()
  const isLoggedIn = status === "authenticated"

  const handleLogout = async () => {
    await signOut({ callbackUrl: "/login" })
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
                  href={"/login"}
                  onClick={handleLogout}
                  className={styles.footerLink}
                >
                  logout
                </Link>
              ) : (
                <Link
                  scroll={true}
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
          {footerLinks.resources.map((item) => (
            <div key={item.name}>
              <Link
                className={styles.footerLink}
                href={`${item.page || item.link}` as Route}
                {...(item.page ? { scroll: true } : {})}
                target={item.link ? "_blank" : ""}
              >
                {item.name}
              </Link>
            </div>
          ))}
        </div>

        <div className={styles.linkBlock}>
          <div>
            <div className={styles.linkHeading}>get in touch</div>
            <div>
              <Link
                scroll={true}
                href={"/feedback" as Route}
                className={styles.footerLink}
              >
                feedback
              </Link>
            </div>
            <Link
              href="mailto:info@femalepressure.net"
              className={styles.footerLink}
            >
              info@femalepressure.net
            </Link>
          </div>
          <div className={styles.iconContainer}>
            {footerLinks.links.map((item) => (
              <div key={item.name}>
                <Link
                  className={styles.noHover}
                  href={`${item.link}` as Route}
                  target={item.link ? "_blank" : ""}
                >
                  <Image
                    src={item.icon as Route}
                    width={24}
                    height={24}
                    alt={`link to ${item.name}`}
                  />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.logoContainer}>
        <Image
          src={`/fp-main-logo.svg`}
          width={50}
          height={50}
          alt={`female:pressure logo`}
        />
        <div className={styles.copyrightText}>
          © {new Date().getFullYear()} female:pressure -{" "}
          <Link scroll={true} className={styles.hoverLink} href={`/gdpr`}>
            GDPR
          </Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer
