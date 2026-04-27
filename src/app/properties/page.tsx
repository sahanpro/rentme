import Link from 'next/link';
import { prisma } from '@/lib/db';
import { buildOrder, buildPropertyWhere } from '@/lib/property-query';
import { PropertyCard } from '@/components/property/property-card';

export default async function PropertiesPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const raw = await searchParams;
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(raw)) if (typeof v === 'string') params.set(k, v);

  const page = Number(params.get('page') || '1');
  const perPage = 9;
  const where = buildPropertyWhere(params);
  const orderBy = buildOrder(params.get('sort'));

  const [total, properties] = await Promise.all([
    prisma.property.count({ where }),
    prisma.property.findMany({ where, include: { images: true }, orderBy, skip: (page - 1) * perPage, take: perPage }),
  ]);
  const totalPages = Math.ceil(total / perPage);

  return (
    <div className="space-y-6">
      <form className="grid gap-3 rounded-lg border bg-white p-4 md:grid-cols-4">
        <input name="q" placeholder="Keyword" defaultValue={params.get('q') || ''} className="rounded border p-2" />
        <input name="city" placeholder="City" defaultValue={params.get('city') || ''} className="rounded border p-2" />
        <select name="listingType" defaultValue={params.get('listingType') || ''} className="rounded border p-2"><option value="">All types</option><option value="SALE">Sale</option><option value="RENT">Rent</option></select>
        <select name="propertyType" defaultValue={params.get('propertyType') || ''} className="rounded border p-2"><option value="">All property types</option><option value="HOUSE">House</option><option value="APARTMENT">Apartment</option><option value="VILLA">Villa</option><option value="LAND">Land</option><option value="COMMERCIAL">Commercial</option><option value="OFFICE">Office</option><option value="ROOM">Room</option><option value="ANNEX">Annex</option></select>
        <input name="minPrice" type="number" placeholder="Min price" defaultValue={params.get('minPrice') || ''} className="rounded border p-2" />
        <input name="maxPrice" type="number" placeholder="Max price" defaultValue={params.get('maxPrice') || ''} className="rounded border p-2" />
        <select name="sort" defaultValue={params.get('sort') || ''} className="rounded border p-2"><option value="">Newest</option><option value="price_asc">Price low-high</option><option value="price_desc">Price high-low</option></select>
        <div className="flex gap-2"><button className="rounded bg-slate-900 px-4 py-2 text-white">Apply</button><Link href="/properties" className="rounded border px-4 py-2">Clear</Link></div>
      </form>
      {properties.length ? <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{properties.map((p) => <PropertyCard key={p.id} property={p} />)}</div> : <p className="rounded bg-white p-6 text-center">No properties found.</p>}
      <div className="flex gap-2">
        {Array.from({ length: totalPages || 1 }, (_, i) => i + 1).map((p) => {
          params.set('page', String(p));
          return <Link key={p} href={`/properties?${params.toString()}`} className="rounded border px-3 py-1">{p}</Link>;
        })}
      </div>
    </div>
  );
}
