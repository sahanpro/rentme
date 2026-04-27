export default function ForgotPasswordPage() {
  return <form action='/api/auth/forgot-password' method='post' className='mx-auto max-w-md space-y-3 rounded-lg border bg-white p-6'><h1 className='text-2xl font-bold'>Forgot Password</h1><input className='w-full rounded border p-2' name='email' type='email' required /><button className='w-full rounded bg-slate-900 py-2 text-white'>Send reset link</button></form>;
}
