import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/db';

export async function GET() {
  const session = await auth();
  if (session?.user?.role !== 'ADMIN') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

  const [totalProperties, totalUsers, pendingListings, saleListings, rentalListings] = await Promise.all([
    prisma.property.count(),
    prisma.user.count(),
    prisma.property.count({ where: { status: 'PENDING' } }),
    prisma.property.count({ where: { listingType: 'SALE' } }),
    prisma.property.count({ where: { listingType: 'RENT' } }),
  ]);

  return NextResponse.json({ totalProperties, totalUsers, pendingListings, saleListings, rentalListings });
}
