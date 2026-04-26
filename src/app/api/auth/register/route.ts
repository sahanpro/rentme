import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/db';
import { registerSchema } from '@/lib/validators/auth';

export async function POST(req: Request) {
  const form = await req.formData();
  const parsed = registerSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  const existing = await prisma.user.findUnique({ where: { email: parsed.data.email } });
  if (existing) return NextResponse.json({ error: 'Email already exists' }, { status: 409 });
  const passwordHash = await bcrypt.hash(parsed.data.password, 10);
  await prisma.user.create({ data: { name: parsed.data.name, email: parsed.data.email, passwordHash } });
  return NextResponse.redirect(new URL('/login', req.url));
}
