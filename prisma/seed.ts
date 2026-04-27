import { PrismaClient, Role, ListingType, PropertyType, ListingStatus, Furnishing } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const pwd = await bcrypt.hash('Password123!', 10);

  const [admin, user] = await Promise.all([
    prisma.user.upsert({
      where: { email: 'admin@rentme.local' },
      update: {},
      create: { email: 'admin@rentme.local', name: 'Admin User', role: Role.ADMIN, passwordHash: pwd },
    }),
    prisma.user.upsert({
      where: { email: 'owner@rentme.local' },
      update: {},
      create: { email: 'owner@rentme.local', name: 'Property Owner', role: Role.USER, passwordHash: pwd },
    }),
  ]);

  const amenityNames = ['Pool', 'Gym', 'Garden', 'Security', 'Air Conditioning', 'WiFi', 'Parking'];
  const amenities = await Promise.all(
    amenityNames.map((name) => prisma.amenity.upsert({ where: { name }, update: {}, create: { name } }))
  );

  await prisma.property.create({
    data: {
      title: 'Modern Family Villa',
      description: 'Beautiful villa in a prime location with modern amenities.',
      propertyType: PropertyType.VILLA,
      listingType: ListingType.SALE,
      status: ListingStatus.PUBLISHED,
      price: 350000,
      currency: 'USD',
      bedrooms: 4,
      bathrooms: 3,
      floorArea: 240,
      landSize: 420,
      parkingSpaces: 2,
      furnishing: Furnishing.FURNISHED,
      address: '123 Palm Street',
      city: 'Austin',
      district: 'TX',
      country: 'USA',
      zipCode: '73301',
      latitude: 30.2672,
      longitude: -97.7431,
      nearbyPlaces: 'School, Mall, Hospital',
      ownerAgentName: user.name || 'Owner',
      contactPhone: '+1 555 123 0001',
      contactEmail: user.email,
      whatsappNumber: '+1 555 123 0001',
      availability: 'Available now',
      isFeatured: true,
      ownerId: user.id,
      images: {
        create: [
          { url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200', position: 0 },
          { url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200', position: 1 }
        ],
      },
      amenities: {
        create: amenities.slice(0, 4).map((a) => ({ amenityId: a.id })),
      },
    },
  });

  console.log('Seed complete.', { admin: admin.email, user: user.email, password: 'Password123!' });
}

main().finally(() => prisma.$disconnect());
