import React from 'react';
import styles from './Footer.module.scss';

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
      icon: 'twitter',
      link: 'https://twitter.com/female_pressure',
      fontAwesome: true,
    },
    {
      icon: 'instagram.svg',
      link: 'https://www.instagram.com/femalepressure_official/',
      fontAwesome: false,
    },
    {
      icon: 'facebook',
      link: 'https://www.facebook.com/femalepressure',
      fontAwesome: true,
    },
    {
      icon: 'youtube',
      link: 'https://www.youtube.com/femalepressure',
      fontAwesome: true,
    },
    {
      icon: 'soundcloud.svg',
      link: 'https://soundcloud.com/femalepressure',
      fontAwesome: false,
    },

    {
      icon: 'currents.svg',
      link: 'https://a.currents.fm/g/femalepressure',
      fontAwesome: false,
    },
    {
      icon: 'wordpress',
      link: 'https://femalepressure.wordpress.com/',
      fontAwesome: true,
    },
    {
      icon: 'bandcamp',
      link: 'https://femalepressure.bandcamp.com/',
      fontAwesome: true,
    },
    {
      icon: 'resident-advisor.svg',
      link: 'https://ra.co/labels/16342',
      fontAwesome: false,
    },
    {
      icon: 'mixcloud',
      link: 'https://www.mixcloud.com/female_pressure/',
      fontAwesome: true,
    },
  ],
};

const Footer = () => (
  <footer className={styles.footer}>
    <div>
      <div>
        <div>
          <b>site navigation</b>
        </div>
      </div>
      <div>
        <div>
          <b>resources</b>
        </div>
      </div>
      <div>
        <div>
          <b>get in touch</b>
        </div>
        <div>info@femalepressure.net</div>
      </div>
    </div>
  </footer>
);

export default Footer;
