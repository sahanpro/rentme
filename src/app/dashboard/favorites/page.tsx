import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { PropertyCard } from '@/components/property/property-card';

export default async function FavoritesPage() {
  const session = await auth();
  if (!session?.user?.id) redirect('/login');
  const favorites = await prisma.favorite.findMany({ where: { userId: session.user.id }, include: { property: { include: { images: true } } } });
  return <div><h1 className='mb-4 text-2xl font-bold'>Saved Properties</h1><div className='grid gap-4 md:grid-cols-2 lg:grid-cols-3'>{favorites.map((f) => <PropertyCard key={f.id} property={f.property} />)}</div></div>;
}
