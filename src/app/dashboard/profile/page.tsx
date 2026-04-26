import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/db';

export default async function ProfilePage() {
  const session = await auth();
  if (!session?.user?.id) redirect('/login');
  const user = await prisma.user.findUnique({ where: { id: session.user.id } });
  if (!user) redirect('/login');

  return (
    <form action='/api/profile' method='post' className='max-w-xl space-y-3 rounded border bg-white p-4'>
      <h1 className='text-2xl font-bold'>Profile settings</h1>
      <input className='w-full rounded border p-2' name='name' defaultValue={user.name || ''} />
      <input className='w-full rounded border p-2' name='phone' defaultValue={user.phone || ''} />
      <input className='w-full rounded border p-2' name='whatsapp' defaultValue={user.whatsapp || ''} />
      <button className='rounded bg-slate-900 px-4 py-2 text-white'>Save</button>
    </form>
  );
}
