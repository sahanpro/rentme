import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { sendEmail, templates } from '@/lib/email';

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (session?.user?.role !== 'ADMIN') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  const { id } = await params;
  const body = await req.json();
  const status = body.status as 'PUBLISHED' | 'REJECTED' | 'SOLD' | 'RENTED' | 'PENDING';

  const property = await prisma.property.update({ where: { id }, data: { status, isFeatured: !!body.isFeatured }, include: { owner: true } });
  await prisma.adminAction.create({ data: { adminId: session.user.id, action: `SET_STATUS_${status}`, targetId: property.id, notes: body.notes } });
  await sendEmail(property.owner.email, `Listing status updated: ${property.title}`, templates.listingReview(property.title, status));

  return NextResponse.json(property);
}
