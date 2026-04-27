import crypto from 'crypto';
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { forgotPasswordSchema } from '@/lib/validators/auth';
import { sendEmail, templates } from '@/lib/email';

export async function POST(req: Request) {
  const form = await req.formData();
  const parsed = forgotPasswordSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return NextResponse.json({ ok: true });

  const user = await prisma.user.findUnique({ where: { email: parsed.data.email } });
  if (!user) return NextResponse.redirect(new URL('/login?reset=sent', req.url));

  const token = crypto.randomBytes(24).toString('hex');
  const expiry = new Date(Date.now() + 1000 * 60 * 30);
  await prisma.user.update({ where: { id: user.id }, data: { resetToken: token, resetTokenExpiry: expiry } });

  const resetUrl = `${process.env.NEXT_PUBLIC_APP_URL}/reset-password?token=${token}`;
  await sendEmail(user.email, 'Reset your password', templates.resetPassword(user.name || 'User', resetUrl));

  return NextResponse.redirect(new URL('/login?reset=sent', req.url));
}
