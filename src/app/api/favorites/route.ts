import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/db';

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { propertyId } = await req.json();
  const favorite = await prisma.favorite.upsert({
    where: { userId_propertyId: { userId: session.user.id, propertyId } },
    update: {},
    create: { userId: session.user.id, propertyId },
  });
  return NextResponse.json(favorite);
}

export async function DELETE(req: Request) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { propertyId } = await req.json();
  await prisma.favorite.deleteMany({ where: { userId: session.user.id, propertyId } });
  return NextResponse.json({ ok: true });
}
