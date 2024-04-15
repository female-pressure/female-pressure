import React from 'react';
import styles from './Footer.module.scss';
import Link from 'next/link';
import Image from 'next/image';
/* 
import twitter from "../../../../public/footer/twitter.svg"
import instagram from "../../../../public/footer/instagram.svg"
import facebook from "../../../../public/footer/facebook.svg"
import youtube from "../../../../public/footer/youtube.svg"
import soundcloud from "../../../../public/footer/soundcloud.svg"
import currents from "../../../../public/footer/currents.svg"
import wordpress from "../../../../public/footer/wordpress.svg"
import bandcamp from "../../../../public/footer/bandcamp.svg"
import ra from "../../../../public/footer/resident-advisor.svg"
import ra from "../../../../public/footer/resident-advisor.svg"

import fpLogo from "../../../../public/fp-main-logo-outline.svg"
import fpLogo from "../../../../public/fp-main-logo-outline.svg"
import fpLogo from "../../../../public/fp-main-logo-outline.svg"
import fpLogo from "../../../../public/fp-main-logo-outline.svg"
import fpLogo from "../../../../public/fp-main-logo-outline.svg"
import fpLogo from "../../../../public/fp-main-logo-outline.svg"

 */
const footerLinks = {
  siteNav: [
    { name: 'search', page: 'Search' },
    { name: 'projects', page: 'Projects' },
    { name: 'events', page: 'Events' },
    { name: 'links', page: 'Links' },
    { name: 'about', page: 'About' },
    { name: 'home', page: 'Home' },
  ],
  resources: [
    { name: 'code of conduct', page: 'CoC' },
    { name: 'blog', page: 'Blog' },
    { name: 'merch', page: 'Merch' },
    { name: 'faq', page: 'FAQ' },
    {
      name: 'safe[r] space',
      link: 'https://too-many.org/code-of-conduct/',
    },
    { name: 'feedback', page: 'Feedback' },
    { name: 'explore', page: 'Explore' },
  ],
  links: [
    {
      name: 'twitter',
      icon: 'twitter.svg',
      link: 'https://twitter.com/female_pressure',
      fontAwesome: true,
    },
    {
      name: 'instagram',
      icon: 'instagram.svg',
      link: 'https://www.instagram.com/femalepressure_official/',
      fontAwesome: false,
    },
    {
      name: 'facebook',
      icon: 'facebook.svg',
      link: 'https://www.facebook.com/femalepressure',
      fontAwesome: true,
    },
    {
      name: 'youtube',
      icon: 'youtube.svg',
      link: 'https://www.youtube.com/femalepressure',
      fontAwesome: true,
    },
    {
      name: 'soundcloud',
      icon: 'soundcloud.svg',
      link: 'https://soundcloud.com/femalepressure',
      fontAwesome: false,
    },

    {
      name: 'currents',
      icon: 'currents.svg',
      link: 'https://a.currents.fm/g/femalepressure',
      fontAwesome: false,
    },
    {
      name: 'wordpress',
      icon: 'wordpress.svg',
      link: 'https://femalepressure.wordpress.com/',
      fontAwesome: true,
    },
    {
      name: 'bandcamp',
      icon: 'bandcamp.svg',
      link: 'https://femalepressure.bandcamp.com/',
      fontAwesome: true,
    },
    {
      name: 'ra',
      icon: 'ra.svg',
      link: 'https://ra.co/labels/16342',
      fontAwesome: false,
    },
    {
      name: 'mixcloud',
      icon: 'mixcloud.svg',
      link: 'https://www.mixcloud.com/female_pressure/',
      fontAwesome: true,
    },
  ],
};

const Footer = () => (
  <footer className={styles.footer}>
    <div className="styles.footerNav">
      site navigation
      {footerLinks.siteNav.map((item) => (
        <div key={item.name}>
          <Link className="p-0 m-0 footer-link" href={`/${item.name}`}>
            {item.page}
          </Link>
        </div>
      ))}
    </div>

    <div className="styles.footerNav">
      resources
      {footerLinks.resources.map((item) => (
        <div key={item.name}>
          <Link className="p-0 m-0 footer-link" href={`/${item.name}`}>
            {item.page}
          </Link>
        </div>
      ))}
    </div>

    <div className="styles.footerNav">
      get in touch
      {footerLinks.links.map((item) => (
        <div key={item.name}>
          <Link className="p-0 m-0 footer-link" href={`/${item.link}`}>
            {item.name}
            <Image
              src={`../../../../public/footer/${item.icon}`}
              width={24}
              height={24}
              alt={`icon for ${item.name}`}
            />
          </Link>
        </div>
      ))}
    </div>
  </footer>
);

export default Footer;
