import Link from 'next/link';
import { LoginForm } from '@/components/forms/login-form';

export default function LoginPage() {
  return <div className='mx-auto max-w-md space-y-3'><h1 className='text-2xl font-bold'>Login</h1><LoginForm /><div className='flex justify-between text-sm'><Link href='/forgot-password'>Forgot password?</Link><Link href='/register'>Create account</Link></div></div>;
}
