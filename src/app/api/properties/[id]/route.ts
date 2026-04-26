import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { propertySchema } from '@/lib/validators/property';

async function canManage(userId: string, propertyId: string) {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  const property = await prisma.property.findUnique({ where: { id: propertyId } });
  if (!user || !property) return false;
  return user.role === 'ADMIN' || property.ownerId === user.id;
}

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  if (!(await canManage(session.user.id, id))) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

  const parsed = propertySchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const data = parsed.data;
  const amenityRecords = await Promise.all(data.amenities.map((name) => prisma.amenity.upsert({ where: { name }, update: {}, create: { name } })));

  const updated = await prisma.property.update({
    where: { id },
    data: {
      ...data,
      images: { deleteMany: {}, create: data.imageUrls.map((image, idx) => ({ ...image, position: idx })) },
      amenities: { deleteMany: {}, create: amenityRecords.map((a) => ({ amenityId: a.id })) },
      status: session.user.role === 'ADMIN' ? data.status || 'PUBLISHED' : 'PENDING',
    },
  });

  return NextResponse.json(updated);
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  if (!(await canManage(session.user.id, id))) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  await prisma.property.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
