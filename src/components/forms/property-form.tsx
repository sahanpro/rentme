'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { propertySchema } from '@/lib/validators/property';

export function PropertyForm({ initial, id }: { initial?: Partial<z.infer<typeof propertySchema>>; id?: string }) {
  const [uploading, setUploading] = useState(false);
  const { register, handleSubmit, setValue, watch, formState: { errors, isSubmitting } } = useForm<z.infer<typeof propertySchema>>({
    resolver: zodResolver(propertySchema),
    defaultValues: {
      title: '', description: '', propertyType: 'HOUSE', listingType: 'SALE', price: 0, currency: 'USD',
      address: '', city: '', district: '', country: '', ownerAgentName: '', contactPhone: '', contactEmail: '', amenities: [], imageUrls: [], ...initial,
    } as z.infer<typeof propertySchema>,
  });
  const images = watch('imageUrls');

  async function uploadFile(file: File) {
    setUploading(true);
    const form = new FormData();
    form.append('file', file);
    const res = await fetch('/api/upload', { method: 'POST', body: form });
    setUploading(false);
    if (!res.ok) return;
    const uploaded = await res.json();
    setValue('imageUrls', [...images, uploaded].slice(0, 10));
  }

  const onSubmit = async (values: z.infer<typeof propertySchema>) => {
    const res = await fetch(id ? `/api/properties/${id}` : '/api/properties', { method: id ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(values) });
    if (res.ok) window.location.href = '/dashboard/listings';
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className='space-y-3 rounded-lg border bg-white p-4'>
      <div className='grid gap-3 md:grid-cols-2'>
        <input className='rounded border p-2' placeholder='Title' {...register('title')} />
        <select className='rounded border p-2' {...register('listingType')}><option value='SALE'>Sale</option><option value='RENT'>Rent</option></select>
        <select className='rounded border p-2' {...register('propertyType')}><option value='HOUSE'>House</option><option value='APARTMENT'>Apartment</option><option value='VILLA'>Villa</option><option value='LAND'>Land</option><option value='COMMERCIAL'>Commercial</option><option value='OFFICE'>Office</option><option value='ROOM'>Room</option><option value='ANNEX'>Annex</option></select>
        <input className='rounded border p-2' type='number' placeholder='Price' {...register('price')} />
        <input className='rounded border p-2' placeholder='City' {...register('city')} />
        <input className='rounded border p-2' placeholder='District/State' {...register('district')} />
        <input className='rounded border p-2' placeholder='Country' {...register('country')} />
        <input className='rounded border p-2' placeholder='Address' {...register('address')} />
      </div>
      <textarea className='w-full rounded border p-2' placeholder='Description' {...register('description')} />
      <input className='w-full rounded border p-2' placeholder='Amenities comma-separated' onChange={(e) => setValue('amenities', e.target.value.split(',').map((s) => s.trim()).filter(Boolean))} defaultValue={initial?.amenities?.join(', ')} />
      <div className='rounded border p-3'>
        <label className='text-sm font-medium'>Images (max 10)</label>
        <input type='file' accept='image/*' onChange={(e) => e.target.files?.[0] && uploadFile(e.target.files[0])} className='mt-2' />
        <div className='mt-2 grid grid-cols-3 gap-2'>{images?.map((img, idx) => <div key={`${img.url}-${idx}`} className='relative'><img src={img.url} className='h-24 w-full rounded object-cover' /><button type='button' onClick={() => setValue('imageUrls', images.filter((_, i) => i !== idx))} className='absolute right-1 top-1 rounded bg-white px-1 text-xs'>x</button></div>)}</div>
      </div>
      {(Object.keys(errors).length > 0) && <p className='text-sm text-red-500'>Please fix form errors.</p>}
      <button disabled={isSubmitting || uploading} className='rounded bg-slate-900 px-4 py-2 text-white'>{isSubmitting ? 'Saving...' : 'Save listing'}</button>
    </form>
  );
}
