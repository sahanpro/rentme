export default function ResetPasswordPage({ searchParams }: { searchParams: { token?: string } }) {
  return <form action='/api/auth/reset-password' method='post' className='mx-auto max-w-md space-y-3 rounded-lg border bg-white p-6'><h1 className='text-2xl font-bold'>Reset Password</h1><input type='hidden' name='token' defaultValue={searchParams.token} /><input className='w-full rounded border p-2' name='password' type='password' required /><button className='w-full rounded bg-slate-900 py-2 text-white'>Reset password</button></form>;
}
