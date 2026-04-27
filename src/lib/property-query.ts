import { Prisma } from '@prisma/client';

export function buildPropertyWhere(params: URLSearchParams): Prisma.PropertyWhereInput {
  const keyword = params.get('q') || undefined;
  const city = params.get('city') || undefined;
  const district = params.get('district') || undefined;
  const country = params.get('country') || undefined;
  const listingType = params.get('listingType') as 'SALE' | 'RENT' | null;
  const propertyType = params.get('propertyType') as Prisma.PropertyWhereInput['propertyType'];
  const minPrice = params.get('minPrice');
  const maxPrice = params.get('maxPrice');
  const bedrooms = params.get('bedrooms');
  const bathrooms = params.get('bathrooms');
  const furnishing = params.get('furnishing') as Prisma.PropertyWhereInput['furnishing'];
  const amenity = params.get('amenity');

  return {
    status: 'PUBLISHED',
    AND: [
      keyword
        ? {
            OR: [
              { title: { contains: keyword, mode: 'insensitive' } },
              { description: { contains: keyword, mode: 'insensitive' } },
              { address: { contains: keyword, mode: 'insensitive' } },
            ],
          }
        : {},
      city ? { city: { equals: city, mode: 'insensitive' } } : {},
      district ? { district: { equals: district, mode: 'insensitive' } } : {},
      country ? { country: { equals: country, mode: 'insensitive' } } : {},
      listingType ? { listingType } : {},
      propertyType ? { propertyType } : {},
      furnishing ? { furnishing } : {},
      minPrice ? { price: { gte: Number(minPrice) } } : {},
      maxPrice ? { price: { lte: Number(maxPrice) } } : {},
      bedrooms ? { bedrooms: { gte: Number(bedrooms) } } : {},
      bathrooms ? { bathrooms: { gte: Number(bathrooms) } } : {},
      amenity ? { amenities: { some: { amenity: { name: amenity } } } } : {},
    ],
  };
}

export function buildOrder(sort: string | null): Prisma.PropertyOrderByWithRelationInput {
  if (sort === 'price_asc') return { price: 'asc' };
  if (sort === 'price_desc') return { price: 'desc' };
  return { createdAt: 'desc' };
}
