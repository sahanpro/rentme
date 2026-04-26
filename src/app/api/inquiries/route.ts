import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { inquirySchema } from '@/lib/validators/property';
import { sendEmail, templates } from '@/lib/email';

export async function POST(req: Request) {
  const session = await auth();
  const parsed = inquirySchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const property = await prisma.property.findUnique({ where: { id: parsed.data.propertyId }, include: { owner: true } });
  if (!property) return NextResponse.json({ error: 'Property not found' }, { status: 404 });

  const inquiry = await prisma.inquiry.create({
    data: {
      propertyId: property.id,
      inquirerId: session?.user?.id,
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone,
      message: parsed.data.message,
    },
  });

  await Promise.all([
    sendEmail(property.contactEmail, `New inquiry: ${property.title}`, templates.inquiryToOwner(property.title, parsed.data.name, parsed.data.message)),
    sendEmail(parsed.data.email, 'Inquiry received', templates.inquiryConfirmation(property.title)),
  ]);

  return NextResponse.json(inquiry, { status: 201 });
}
