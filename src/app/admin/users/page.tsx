import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/db';

export default async function AdminUsersPage() {
  const session = await auth();
  if (session?.user?.role !== 'ADMIN') redirect('/');
  const users = await prisma.user.findMany({ include: { _count: { select: { properties: true } } } });
  return <div><h1 className='mb-4 text-2xl font-bold'>Users</h1><div className='space-y-2'>{users.map((u) => <div key={u.id} className='rounded border bg-white p-3'>{u.email} - {u.role} - Listings: {u._count.properties}</div>)}</div></div>;
}
