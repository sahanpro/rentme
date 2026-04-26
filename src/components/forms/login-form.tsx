'use client';

import { signIn } from 'next-auth/react';
import { useState } from 'react';

export function LoginForm() {
  const [error, setError] = useState('');

  async function onSubmit(formData: FormData) {
    setError('');
    const res = await signIn('credentials', { email: String(formData.get('email')), password: String(formData.get('password')), redirect: false });
    if (res?.error) setError('Invalid credentials');
    else window.location.href = '/dashboard/listings';
  }

  return (
    <form action={onSubmit} className='space-y-3 rounded-lg border bg-white p-6'>
      <input className='w-full rounded border p-2' name='email' type='email' placeholder='Email' required />
      <input className='w-full rounded border p-2' name='password' type='password' placeholder='Password' required />
      {error && <p className='text-sm text-red-500'>{error}</p>}
      <button className='w-full rounded bg-slate-900 py-2 text-white'>Login</button>
    </form>
  );
}
