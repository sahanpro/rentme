'use client';

import { useState } from 'react';

export function AdminPropertyRow({ property }: { property: { id: string; title: string; owner: { email: string }; status: string; isFeatured: boolean } }) {
  const [status, setStatus] = useState(property.status);
  const [featured, setFeatured] = useState(property.isFeatured);

  async function update() {
    await fetch(`/api/admin/properties/${property.id}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status, isFeatured: featured }),
    });
    window.location.reload();
  }

  return (
    <div className='grid gap-2 rounded border bg-white p-3 md:grid-cols-6'>
      <p className='md:col-span-2'>{property.title}</p><p>{property.owner.email}</p>
      <select value={status} onChange={(e) => setStatus(e.target.value)} className='rounded border p-1'>
        <option value='PENDING'>PENDING</option><option value='PUBLISHED'>PUBLISHED</option><option value='REJECTED'>REJECTED</option><option value='SOLD'>SOLD</option><option value='RENTED'>RENTED</option>
      </select>
      <label className='flex items-center gap-1 text-sm'><input type='checkbox' checked={featured} onChange={(e) => setFeatured(e.target.checked)} /> Featured</label>
      <button onClick={update} className='rounded bg-slate-900 px-2 py-1 text-white'>Update</button>
    </div>
  );
}
