import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/db';
import { resetPasswordSchema } from '@/lib/validators/auth';

export async function POST(req: Request) {
  const form = await req.formData();
  const parsed = resetPasswordSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return NextResponse.json({ error: 'Invalid data' }, { status: 400 });

  const user = await prisma.user.findFirst({ where: { resetToken: parsed.data.token, resetTokenExpiry: { gt: new Date() } } });
  if (!user) return NextResponse.json({ error: 'Invalid token' }, { status: 400 });

  await prisma.user.update({ where: { id: user.id }, data: { passwordHash: await bcrypt.hash(parsed.data.password, 10), resetToken: null, resetTokenExpiry: null } });
  return NextResponse.redirect(new URL('/login?reset=done', req.url));
}
