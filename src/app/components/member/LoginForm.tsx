import React, { useEffect } from 'react';

const LoginForm = () => {
  return (
    <form onSubmit={console.log}>
      <input name="email" placeholder="email" />
      <input name="password" type="password" placeholder="password" />
      <button>login</button>
    </form>
  );
};

export default LoginForm;
