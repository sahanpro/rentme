import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/db';

export default async function AdminInquiriesPage() {
  const session = await auth();
  if (session?.user?.role !== 'ADMIN') redirect('/');
  const inquiries = await prisma.inquiry.findMany({ include: { property: true }, orderBy: { createdAt: 'desc' } });
  return <div><h1 className='mb-4 text-2xl font-bold'>All inquiries</h1><div className='space-y-2'>{inquiries.map((i) => <div key={i.id} className='rounded border bg-white p-3'><p className='font-semibold'>{i.property.title}</p><p>{i.name} ({i.email})</p><p>{i.message}</p></div>)}</div></div>;
}
