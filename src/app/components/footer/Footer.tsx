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
    { name: "blog", page: "/blog" },
    { name: "press review", page: "/press" },
    { name: "images", page: "/images" },
    {
      name: "safe[r] space",
      link: "https://too-many.org/code-of-conduct/",
    },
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
      name: "x",
      icon: "/footer/x.svg",
      link: "https://x.com/female_pressure",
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
      console.log(window.innerWidth);
      
    }

    handleResize()
    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    const linkElement = e.currentTarget
    linkElement.classList.add(styles.clicked)
    setTimeout(() => {
      linkElement.classList.remove(styles.clicked)
    }, 300)
  }

  return (
    <footer className={styles.footer}>
      <div className={styles.links}>
        <div className={styles.linkBlock}>
          <div className={styles.linkHeading}>site navigation</div>
          {footerLinks.siteNav.map((item) => (
            <div key={item.name}>
              <Link
                className={
                  isMobile ? styles.footerLinkMobile : styles.footerLink
                }
                href={`/${item.page}`}
                onClick={handleClick}
              >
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
                className={
                  isMobile ? styles.footerLinkMobile : styles.footerLink
                }
                href={`${item.page || item.link}`}
                onClick={handleClick}
              >
                {item.name}
              </Link>
            </div>
          ))}
        </div>

        <div className={styles.linkBlock}>
          <div>
            <div className={styles.linkHeading}>get in touch</div>
            <div
              className={isMobile ? styles.footerLink : styles.footerLinkMobile}
            >
              feedback
            </div>
            <div
              className={isMobile ? styles.footerLink : styles.footerLinkMobile}
            >
              info@femalepressure.net
            </div>
          </div>
          <div className={styles.iconContainer}>
            {footerLinks.links.map((item) => (
              <div key={item.name}>
                <Link
                  className={
                    isMobile ? styles.footerLink : styles.footerLinkMobile
                  }
                  href={`${item.link}`}
                  onClick={handleClick}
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
