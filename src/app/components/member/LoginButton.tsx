import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUserCircle } from '@fortawesome/free-solid-svg-icons';

const LoginButton = (props: { onClick: () => void }) => (
  <div onClick={props.onClick}>
    Login
    <FontAwesomeIcon
      style={{ fontSize: '25px', marginLeft: '10px' }}
      icon={faUserCircle}
    />
  </div>
);

export default LoginButton;
