import React from "react"
import Link from "next/link"
import Image from "next/image"
import styles from "./Footer.module.scss"

const footerLinks = {
  siteNav: [
    { name: "search", page: "Search" },
    { name: "projects", page: "Projects" },
    { name: "merch", page: "Merch" },
    { name: "events", page: "Events" },
    { name: "links", page: "Links" },
    { name: "about", page: "About" },
    { name: "login", page: "Login" },
  ],
  resources: [
    { name: "interactive map", page: "/interactive-map" },
    { name: "code of conduct", page: "/code-of-conduct" },
    { name: "faq", page: "/faq" },
    { name: "blog", page: "/blog" },
    { name: "press review", page: "/press" },
    { name: "images", page: "/Images" },
    {
      name: "safe[r] space",
      link: "https://too-many.org/code-of-conduct/",
    },
  ],
  links: [
    {
      name: "twitter",
      icon: "/footer/twitter.svg",
      link: "https://twitter.com/female_pressure",
    },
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
      name: "currents",
      icon: "/footer/currents.svg",
      link: "https://a.currents.fm/g/femalepressure",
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

const Footer = () => (
  <footer className={styles.footer}>
    <div className={styles.links}>
      <div className={styles.linkBlock}>
        <div className={styles.linkHeading}>site navigation</div>
        {footerLinks.siteNav.map((item) => (
          <div key={item.name} className={styles.footerLink}>
            <Link className={styles.footerLink} href={`/${item.page}`}>
              {item.name}
            </Link>
          </div>
        ))}
      </div>

      <div className={styles.linkBlock}>
        <div className={styles.linkHeading}>resources</div>
        {footerLinks.resources.map((item) => (
          <div key={item.name} className={styles.footerLink}>
            <Link
              className={styles.footerLink}
              href={`${item.page || item.link}`}
            >
              {item.name}
            </Link>
          </div>
        ))}
      </div>

      <div className={styles.linkBlock}>
        <div>
          <div className={styles.linkHeading}>get in touch</div>
          <div className={styles.footerLink}>feedback</div>
          <div className={styles.footerLink}>info@femalepressure.net</div>
        </div>
        <div className={styles.iconContainer + " " + styles.footerLink}>
          {footerLinks.links.map((item) => (
            <div key={item.name}>
              <Link className={styles.footerLink} href={`${item.link}`}>
                <Image
                  src={item.icon}
                  width={24}
                  height={24}
                  alt={`icon for ${item.name}`}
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

export default Footer
