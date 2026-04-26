import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { propertySchema } from '@/lib/validators/property';
import { sanitizeInput } from '@/lib/sanitize';
import { buildOrder, buildPropertyWhere } from '@/lib/property-query';
import { sendEmail, templates } from '@/lib/email';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const where = buildPropertyWhere(searchParams);
  const orderBy = buildOrder(searchParams.get('sort'));
  const page = Number(searchParams.get('page') || '1');
  const perPage = Number(searchParams.get('perPage') || '9');

  const [items, total] = await Promise.all([
    prisma.property.findMany({ where, orderBy, include: { images: true, amenities: { include: { amenity: true } } }, take: perPage, skip: (page - 1) * perPage }),
    prisma.property.count({ where }),
  ]);

  return NextResponse.json({ items, total, page, perPage });
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json();
  const parsed = propertySchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  const data = parsed.data;

  const amenityRecords = await Promise.all(data.amenities.map((name) => prisma.amenity.upsert({ where: { name }, update: {}, create: { name } })));

  const created = await prisma.property.create({
    data: {
      ...data,
      title: sanitizeInput(data.title),
      description: sanitizeInput(data.description),
      ownerId: session.user.id,
      status: 'PENDING',
      featuredImageId: undefined,
      images: {
        create: data.imageUrls.map((image, i) => ({ url: image.url, publicId: image.publicId, position: i })),
      },
      amenities: { create: amenityRecords.map((a) => ({ amenityId: a.id })) },
    },
    include: { images: true },
  });

  const admins = await prisma.user.findMany({ where: { role: 'ADMIN' }, select: { email: true } });
  await Promise.all(admins.map((a) => sendEmail(a.email, 'New listing submitted', templates.newListingAdmin(created.title))));

  return NextResponse.json(created, { status: 201 });
}
