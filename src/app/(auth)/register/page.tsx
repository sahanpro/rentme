export default function RegisterPage() {
  return (
    <form action='/api/auth/register' method='post' className='mx-auto max-w-md space-y-3 rounded-lg border bg-white p-6'>
      <h1 className='text-2xl font-bold'>Register</h1>
      <input className='w-full rounded border p-2' name='name' placeholder='Name' required />
      <input className='w-full rounded border p-2' name='email' type='email' placeholder='Email' required />
      <input className='w-full rounded border p-2' name='password' type='password' placeholder='Password' required />
      <button className='w-full rounded bg-slate-900 py-2 text-white'>Create account</button>
    </form>
  );
}
