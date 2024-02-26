import React from 'react';

const LoginButton = (props: { onClick: () => void }) => (
  <button onClick={props.onClick}>Login</button>
);

export default LoginButton;
