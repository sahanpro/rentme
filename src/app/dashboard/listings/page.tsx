import Link from 'next/link';
import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/db';

export default async function DashboardListingsPage() {
  const session = await auth();
  if (!session?.user?.id) redirect('/login');
  const listings = await prisma.property.findMany({ where: { ownerId: session.user.id }, orderBy: { createdAt: 'desc' } });

  return (
    <div className='space-y-4'>
      <div className='flex items-center justify-between'><h1 className='text-2xl font-bold'>My Listings</h1><Link href='/dashboard/new' className='rounded bg-slate-900 px-3 py-2 text-white'>Add listing</Link></div>
      <div className='rounded-lg border bg-white'>
        <table className='w-full text-sm'><thead><tr className='border-b text-left'><th className='p-3'>Title</th><th>Status</th><th>Price</th><th /></tr></thead><tbody>{listings.map((l) => <tr key={l.id} className='border-b'><td className='p-3'>{l.title}</td><td>{l.status}</td><td>{l.price}</td><td><Link href={`/properties/${l.id}`} className='text-blue-600'>View</Link></td></tr>)}</tbody></table>
      </div>
    </div>
  );
}
