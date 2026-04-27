import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/db';

export default async function MessagesPage() {
  const session = await auth();
  if (!session?.user?.id) redirect('/login');
  const myPropertyIds = await prisma.property.findMany({ where: { ownerId: session.user.id }, select: { id: true } });
  const inquiries = await prisma.inquiry.findMany({ where: { propertyId: { in: myPropertyIds.map((i) => i.id) } }, include: { property: true }, orderBy: { createdAt: 'desc' } });
  return <div><h1 className='mb-4 text-2xl font-bold'>Inquiries Received</h1><div className='space-y-3'>{inquiries.map((i) => <div key={i.id} className='rounded border bg-white p-3'><p className='font-semibold'>{i.property.title}</p><p>{i.name} ({i.email})</p><p>{i.message}</p></div>)}</div></div>;
}
