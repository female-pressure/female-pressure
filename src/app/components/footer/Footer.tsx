"use client"

import React from "react"
import Link from "next/link"
import Image from "next/image"
import styles from "./Footer.module.scss"
import { useEffect, useState } from "react"

const footerLinks = {
  siteNav: [
    { name: "search", page: "search" },
    { name: "projects", page: "projects" },
    { name: "merch", page: "merch" },
    { name: "events", page: "events" },
    { name: "links", page: "links" },
    { name: "about", page: "about" },
    { name: "login", page: "login" },
  ],
  resources: [
    { name: "interactive map", page: "/interactive-map" },
    { name: "code of conduct", page: "/code-of-conduct" },
    { name: "faq", page: "/faq" },
    {
      name: "blog",
      link: "https://femalepressure.wordpress.com/category/related-content/",
    },
    { name: "press review", page: "/press" },
    { name: "images", page: "/images" },
    { name: "event guidelines", page: "/event-guidelines" },
  ],
  links: [
    {
      name: "instagram",
      icon: "/footer/instagram.svg",
      link: "https://www.instagram.com/femalepressure_official/",
    },
    {
      name: "facebook",
      icon: "/footer/facebook.svg",
      link: "https://www.facebook.com/femalepressure",
    },
    {
      name: "youtube",
      icon: "/footer/youtube.svg",
      link: "https://www.youtube.com/femalepressure",
    },
    {
      name: "soundcloud",
      icon: "/footer/soundcloud.svg",
      link: "https://soundcloud.com/femalepressure",
    },
    {
      name: "wordpress",
      icon: "/footer/wordpress.svg",
      link: "https://femalepressure.wordpress.com/",
    },
    {
      name: "bandcamp",
      icon: "/footer/bandcamp.svg",
      link: "https://femalepressure.bandcamp.com/",
    },
    {
      name: "bluesky",
      icon: "/footer/bluesky.svg",
      link: "https://bsky.app/profile/femalepressure.bsky.social",
    },
    {
      name: "currents",
      icon: "/footer/currents.svg",
      link: "https://a.currents.fm/g/femalepressure",
    },
    {
      name: "ra",
      icon: "/footer/ra.svg",
      link: "https://ra.co/labels/16342",
    },
    {
      name: "mixcloud",
      icon: "/footer/mixcloud.svg",
      link: "https://www.mixcloud.com/female_pressure/",
    },
    {
      name: "vimeo",
      icon: "/footer/vimeo.svg",
      link: "https://vimeo.com/femalepressure",
    },
  ],
}

const mobileBreakpoint = 880

const Footer: React.FC = () => {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= mobileBreakpoint)
    }

    handleResize()
    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  return (
    <footer className={styles.footer}>
      <div className={styles.links}>
        <div className={styles.linkBlock}>
          <div className={styles.linkHeading}>site navigation</div>
          {footerLinks.siteNav.map((item) => (
            <div key={item.name}>
              <Link className={styles.footerLink} href={`/${item.page}`}>
                {item.name}
              </Link>
            </div>
          ))}
        </div>

        <div className={styles.linkBlock}>
          <div className={styles.linkHeading}>resources</div>
          {footerLinks.resources.map((item) => (
            <div key={item.name}>
              <Link
                className={styles.footerLink}
                href={`${item.page || item.link}`}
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
            <p className={styles.noHover}>feedback</p>
            <div className={styles.noHover}>info@femalepressure.net</div>
          </div>
          <div className={styles.iconContainer}>
            {footerLinks.links.map((item) => (
              <div key={item.name}>
                <Link
                  className={styles.noHover}
                  href={`${item.link}`}
                  target={item.link ? "_blank" : ""}
                >
                  <Image
                    src={item.icon}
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
          <Link href={`/gdpr`}>GDPR</Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer
