import React from 'react';
import styles from './Header.module.scss';
import MemberArea from '../member/MemberArea';

const menuItems = [
  { id: 'search', name: 'Search' },
  { id: 'projects', name: 'Projects' },
  { id: 'events', name: 'Events' },
  { id: 'links', name: 'Links' },
  { id: 'about', name: 'About' },
];

const user = null;

const Header = () => (
  <header className={styles.header}>
    <nav>
      {menuItems.map((item) => (
        <div key={item.id}>
          <a href={`/${item.id}`}>{item.name}</a>
        </div>
      ))}
      <MemberArea user={user} />
    </nav>
  </header>
);

export default Header;
