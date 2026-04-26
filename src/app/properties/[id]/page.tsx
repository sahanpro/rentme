import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/db';
import { formatPrice } from '@/lib/utils';
import { InquiryForm } from '@/components/forms/inquiry-form';
import { FavoriteButton } from '@/components/property/favorite-button';
import { PropertyCard } from '@/components/property/property-card';

const MapView = dynamic(() => import('@/components/property/map-view').then((m) => m.MapView), { ssr: false });

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const property = await prisma.property.findUnique({ where: { id } });
  if (!property) return { title: 'Property Not Found' };
  return { title: `${property.title} | RentMe`, description: property.description.slice(0, 140) };
}

export default async function PropertyDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const property = await prisma.property.findUnique({
    where: { id },
    include: { images: { orderBy: { position: 'asc' } }, amenities: { include: { amenity: true } }, owner: true },
  });
  if (!property || property.status !== 'PUBLISHED') notFound();

  const similar = await prisma.property.findMany({
    where: { id: { not: property.id }, city: property.city, listingType: property.listingType, status: 'PUBLISHED' },
    include: { images: true },
    take: 3,
  });

  return (
    <div className='space-y-6'>
      <h1 className='text-3xl font-bold'>{property.title}</h1>
      <div className='grid gap-2 md:grid-cols-2'>
        {property.images.slice(0, 10).map((img) => <img key={img.id} src={img.url} alt={property.title} className='h-64 w-full rounded object-cover' />)}
      </div>
      <div className='flex items-center justify-between rounded-lg border bg-white p-4'>
        <p className='text-2xl font-bold'>{formatPrice(property.price, property.currency)}</p>
        <FavoriteButton propertyId={property.id} />
      </div>
      <p>{property.description}</p>
      <p className='text-sm text-slate-700'>{property.address}, {property.city}, {property.district}, {property.country}</p>
      {!!property.latitude && !!property.longitude && <MapView lat={property.latitude} lng={property.longitude} title={property.title} />}
      <div className='rounded-lg border bg-white p-4'>
        <h3 className='font-semibold'>Amenities</h3>
        <div className='mt-2 flex flex-wrap gap-2'>{property.amenities.map((a) => <span key={a.amenityId} className='rounded bg-slate-100 px-2 py-1 text-sm'>{a.amenity.name}</span>)}</div>
      </div>
      <div className='grid gap-4 md:grid-cols-2'>
        <div className='rounded-lg border bg-white p-4'><h3 className='font-semibold'>Contact owner/agent</h3><p>{property.ownerAgentName}</p><p>{property.contactPhone}</p><p>{property.contactEmail}</p></div>
        <InquiryForm propertyId={property.id} />
      </div>
      <section className='space-y-2'><h2 className='text-xl font-semibold'>Similar properties</h2><div className='grid gap-4 md:grid-cols-3'>{similar.map((s) => <PropertyCard key={s.id} property={s} />)}</div></section>
    </div>
  );
}
