import Link from 'next/link';
import { prisma } from '@/lib/db';
import { PropertyCard } from '@/components/property/property-card';

export default async function HomePage() {
  const [featured, latestSale, latestRent] = await Promise.all([
    prisma.property.findMany({ where: { isFeatured: true, status: 'PUBLISHED' }, include: { images: true }, take: 6, orderBy: { createdAt: 'desc' } }),
    prisma.property.findMany({ where: { listingType: 'SALE', status: 'PUBLISHED' }, include: { images: true }, take: 6, orderBy: { createdAt: 'desc' } }),
    prisma.property.findMany({ where: { listingType: 'RENT', status: 'PUBLISHED' }, include: { images: true }, take: 6, orderBy: { createdAt: 'desc' } }),
  ]);

  return (
    <div className="space-y-10">
      <section className="rounded-2xl bg-slate-900 p-8 text-white">
        <h1 className="text-3xl font-bold">Find your next property</h1>
        <p className="mt-2 text-slate-200">Buy or rent homes with advanced filtering.</p>
        <Link href="/properties" className="mt-4 inline-block rounded bg-white px-4 py-2 text-slate-900">Start Searching</Link>
      </section>
      <Section title="Featured properties" items={featured} />
      <Section title="Latest for sale" items={latestSale} />
      <Section title="Latest rentals" items={latestRent} />
    </div>
  );
}

function Section({ title, items }: { title: string; items: any[] }) {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-semibold">{title}</h2>
      {items.length ? <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{items.map((p) => <PropertyCard key={p.id} property={p} />)}</div> : <p>No items yet.</p>}
    </section>
  );
}
