import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { AdminPropertyRow } from '@/components/dashboard/admin-property-row';

export default async function AdminPropertiesPage() {
  const session = await auth();
  if (session?.user?.role !== 'ADMIN') redirect('/');
  const properties = await prisma.property.findMany({ include: { owner: true }, orderBy: { createdAt: 'desc' } });

  return (
    <div className='space-y-4'>
      <h1 className='text-2xl font-bold'>Admin: Properties</h1>
      <div className='space-y-3'>{properties.map((p) => <AdminPropertyRow key={p.id} property={p} />)}</div>
    </div>
  );
}
