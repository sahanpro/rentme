import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/db';

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const form = await req.formData();
  await prisma.user.update({ where: { id: session.user.id }, data: { name: String(form.get('name') || ''), phone: String(form.get('phone') || ''), whatsapp: String(form.get('whatsapp') || '') } });
  return NextResponse.redirect(new URL('/dashboard/profile?saved=1', req.url));
}
