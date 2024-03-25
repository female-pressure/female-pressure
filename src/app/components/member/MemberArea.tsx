'use client';
import React, { useState } from 'react';
import User from '@/interfaces/User';
import MemberAreaMenu from './MemberAreaMenu';
import LoginButton from './LoginButton';
import LoginForm from './LoginForm';
import styles from './MemberArea.module.scss';

interface Props {
  user: User | null;
}

const MemberArea = (props: Props) => {
  const [open, setOpen] = useState<boolean>(false);
  return (
    <div className={styles.MemberArea}>
      <LoginButton onClick={() => setOpen(!open)} />
      {open && (
        <div className={styles.dropDown}>
          {props.user ? <MemberAreaMenu /> : <LoginForm />}
        </div>
      )}
    </div>
  );
};

export default MemberArea;
