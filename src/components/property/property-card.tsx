import Link from 'next/link';
import { formatPrice } from '@/lib/utils';

type CardProps = {
  property: {
    id: string;
    title: string;
    city: string;
    district: string;
    price: number;
    currency: string;
    listingType: string;
    images: { url: string }[];
  };
};

export function PropertyCard({ property }: CardProps) {
  return (
    <Link href={`/properties/${property.id}`} className="overflow-hidden rounded-lg border bg-white">
      <img src={property.images[0]?.url || '/placeholder.jpg'} alt={property.title} className="h-52 w-full object-cover" />
      <div className="space-y-1 p-4">
        <p className="text-xs font-medium text-blue-700">{property.listingType}</p>
        <h3 className="line-clamp-1 text-lg font-semibold">{property.title}</h3>
        <p className="text-sm text-slate-600">{property.city}, {property.district}</p>
        <p className="font-bold">{formatPrice(property.price, property.currency)}</p>
      </div>
    </Link>
  );
}
