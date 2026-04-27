import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { PropertyForm } from '@/components/forms/property-form';

export default async function NewListingPage() {
  const session = await auth();
  if (!session?.user?.id) redirect('/login');
  return <div className='space-y-2'><h1 className='text-2xl font-bold'>Create Listing</h1><PropertyForm /></div>;
}
