import Link from 'next/link';
import { auth, signOut } from '@/lib/auth';

export async function Header() {
  const session = await auth();

  return (
    <header className="border-b bg-white">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="font-bold text-xl">RentMe</Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/properties">Properties</Link>
          {session?.user ? (
            <>
              <Link href="/dashboard/listings">Dashboard</Link>
              {session.user.role === 'ADMIN' && <Link href="/admin/properties">Admin</Link>}
              <form action={async () => { 'use server'; await signOut({ redirectTo: '/' }); }}>
                <button className="rounded bg-slate-900 px-3 py-1 text-white">Logout</button>
              </form>
            </>
          ) : (
            <>
              <Link href="/login">Login</Link>
              <Link href="/register" className="rounded bg-slate-900 px-3 py-1 text-white">Sign up</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
