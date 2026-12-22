import { Property } from '../types';

export const getListingPath = (listingId: string) => `/listing/${encodeURIComponent(listingId)}`;

export const getListingUrl = (listingId: string) => {
  const configuredOrigin = (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, '');
  const origin = configuredOrigin || 'https://findshelta.com';
  return `${origin}${getListingPath(listingId)}`;
};

const formatListingPrice = (price: number, type: Property['type']) => {
  const amount = new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(price || 0);

  if (type === 'rent') return `${amount}/year`;
  if (type === 'shortstay') return `${amount}/night`;
  return amount;
};

export const buildListingWhatsAppUrl = (property: Property) => {
  const sanitizedNumber = (property.agentWhatsapp || '').replace(/[^0-9]/g, '');
  if (!sanitizedNumber) {
    return null;
  }
  const lines = [
    `Hi, I'm interested in this listing on FindShelta:`,
    `${property.title}`,
    `Price: ${formatListingPrice(property.price, property.type)}`,
    `Location: ${property.location}`,
    `Listing ID: ${property.id}`,
    `View listing: ${getListingUrl(property.id)}`,
  ];

  const text = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${sanitizedNumber}?text=${text}`;
};
