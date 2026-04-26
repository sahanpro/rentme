'use client';

import { useState } from 'react';

export function FavoriteButton({ propertyId }: { propertyId: string }) {
  const [saved, setSaved] = useState(false);

  async function toggle() {
    const method = saved ? 'DELETE' : 'POST';
    const res = await fetch('/api/favorites', { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ propertyId }) });
    if (res.ok) setSaved(!saved);
  }

  return <button onClick={toggle} className='rounded border px-3 py-2 text-sm'>{saved ? 'Saved' : 'Save property'}</button>;
}
