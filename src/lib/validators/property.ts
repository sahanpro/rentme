import { z } from 'zod';
import { PROPERTY_TYPES, LISTING_TYPES, LISTING_STATUSES, FURNISHING_TYPES } from '@/lib/constants';

export const propertySchema = z.object({
  title: z.string().min(5).max(120),
  description: z.string().min(20),
  propertyType: z.enum(PROPERTY_TYPES),
  listingType: z.enum(LISTING_TYPES),
  status: z.enum(LISTING_STATUSES).optional(),
  price: z.coerce.number().positive(),
  currency: z.string().min(3).max(5),
  bedrooms: z.coerce.number().int().min(0).optional(),
  bathrooms: z.coerce.number().int().min(0).optional(),
  floorArea: z.coerce.number().min(0).optional(),
  landSize: z.coerce.number().min(0).optional(),
  parkingSpaces: z.coerce.number().int().min(0).optional(),
  furnishing: z.enum(FURNISHING_TYPES).optional(),
  address: z.string().min(3),
  city: z.string().min(2),
  district: z.string().min(2),
  country: z.string().min(2),
  zipCode: z.string().optional(),
  latitude: z.coerce.number().min(-90).max(90).optional(),
  longitude: z.coerce.number().min(-180).max(180).optional(),
  nearbyPlaces: z.string().optional(),
  amenities: z.array(z.string()).default([]),
  ownerAgentName: z.string().min(2),
  contactPhone: z.string().min(5),
  contactEmail: z.string().email(),
  whatsappNumber: z.string().optional(),
  availability: z.string().optional(),
  imageUrls: z.array(z.object({ url: z.string().url(), publicId: z.string().optional() })).max(10),
  featuredImageIndex: z.coerce.number().int().min(0).optional(),
});

export const inquirySchema = z.object({
  propertyId: z.string(),
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  message: z.string().min(10),
});
