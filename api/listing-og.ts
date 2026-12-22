type RequestLike = { query?: Record<string, string | string[] | undefined> };
type ResponseLike = {
  status: (code: number) => ResponseLike;
  setHeader: (name: string, value: string) => void;
  send: (body: string) => void;
};

const escapeHtml = (value: unknown) => String(value ?? '')
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#039;');

const first = (value: string | string[] | undefined) => Array.isArray(value) ? value[0] : value;

export default async function handler(request: RequestLike, response: ResponseLike) {
  const id = first(request.query?.id);
  const supabaseUrl = process.env.VITE_SUPABASE_URL || 'https://vvtldnyxnqmfhlpascel.supabase.co';
  const anonKey = process.env.SUPABASE_SECRET_KEY
    || process.env.SUPABASE_SERVICE_ROLE_KEY
    || process.env.SUPABASE_ANON_KEY
    || process.env.VITE_SUPABASE_ANON_KEY;

  if (!id || !anonKey) {
    response.status(404).send('Listing not found');
    return;
  }

  const fields = 'id,title,description,price,location_address,location_city,location_state,bedrooms,bathrooms,images,cover_image_url';
  const result = await fetch(`${supabaseUrl}/rest/v1/listings?select=${fields}&id=eq.${encodeURIComponent(id)}&is_approved=eq.true&limit=1`, {
    headers: { apikey: anonKey, Authorization: `Bearer ${anonKey}` },
  });
  const listings = result.ok ? await result.json() as Array<Record<string, unknown>> : [];
  const listing = listings[0];

  if (!listing) {
    response.status(404).send('Listing not found');
    return;
  }

  const price = new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 }).format(Number(listing.price) || 0);
  const images = Array.isArray(listing.images) ? listing.images : [];
  const image = listing.cover_image_url || images[0] || '';
  const location = listing.location_address || [listing.location_city, listing.location_state].filter(Boolean).join(', ');
  const title = `${listing.title} · ${price}/night | FindShelta`;
  const description = `${price}/night in ${location}. ${listing.bedrooms ?? '—'} bedrooms, ${listing.bathrooms ?? '—'} bathrooms. View all photos and full listing details.`;
  const canonical = `https://findshelta.com/listing/${encodeURIComponent(id)}`;

  response.setHeader('Content-Type', 'text/html; charset=utf-8');
  response.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=3600');
  response.status(200).send(`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${escapeHtml(title)}</title><meta name="description" content="${escapeHtml(description)}"><link rel="canonical" href="${canonical}"><meta property="og:type" content="website"><meta property="og:site_name" content="FindShelta"><meta property="og:title" content="${escapeHtml(title)}"><meta property="og:description" content="${escapeHtml(description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${escapeHtml(image)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escapeHtml(title)}"><meta name="twitter:description" content="${escapeHtml(description)}"><meta name="twitter:image" content="${escapeHtml(image)}"></head><body><p><a href="${canonical}">View this listing on FindShelta</a></p></body></html>`);
}
