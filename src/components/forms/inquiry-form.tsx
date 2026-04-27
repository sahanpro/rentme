'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { inquirySchema } from '@/lib/validators/property';
import { z } from 'zod';

export function InquiryForm({ propertyId }: { propertyId: string }) {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<z.infer<typeof inquirySchema>>({
    resolver: zodResolver(inquirySchema),
    defaultValues: { propertyId, name: '', email: '', phone: '', message: '' },
  });

  const onSubmit = async (values: z.infer<typeof inquirySchema>) => {
    const res = await fetch('/api/inquiries', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(values) });
    if (res.ok) reset({ propertyId, name: '', email: '', phone: '', message: '' });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className='space-y-2 rounded-lg border bg-white p-4'>
      <h3 className='font-semibold'>Send inquiry</h3>
      <input type='hidden' {...register('propertyId')} />
      <input className='w-full rounded border p-2' placeholder='Your name' {...register('name')} />
      <p className='text-xs text-red-500'>{errors.name?.message}</p>
      <input className='w-full rounded border p-2' placeholder='Your email' {...register('email')} />
      <textarea className='w-full rounded border p-2' placeholder='Message' {...register('message')} />
      <button disabled={isSubmitting} className='rounded bg-slate-900 px-4 py-2 text-white'>{isSubmitting ? 'Sending...' : 'Send'}</button>
    </form>
  );
}
