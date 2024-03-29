import React from 'react';
import styles from './LinkButton.module.scss';

const LinkButton = (props: { to: string; children: React.ReactNode }) => (
  <a href={props.to} className={styles.LinkButton}>
    {props.children}
  </a>
);

export default LinkButton;
