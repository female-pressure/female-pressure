import React, { FormEvent } from 'react';
import { useRouter } from 'next/navigation';

const LoginForm = () => {
  const router = useRouter();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const email = formData.get('email');
    const password = formData.get('password');

    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    if (response.ok) {
      router.push('/');
    } else {
      // Handle errors
      console.log(response.text);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="email" placeholder="email" required={true} />
      <input
        name="password"
        type="password"
        placeholder="password"
        required={true}
      />
      <a href="/forgot-password">forgot your password?</a>
      <input type="submit" value="login"></input>
    </form>
  );
};

export default LoginForm;
