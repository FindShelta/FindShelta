import { useEffect, useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { publicSupabase } from '../../lib/supabase';
import { mapListingToProperty, PUBLIC_LISTING_LEGACY_SELECT, PUBLIC_LISTING_SELECT } from '../../lib/listings';
import { Property } from '../../types';
import Seo from '../common/Seo';
import PropertyDetailsModal from './PropertyDetailsModal';

const PublicListingPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!id) return;
    let active = true;

    const loadListing = async () => {
      const buildQuery = (select: string) => publicSupabase
        .from('listings')
        .select(select)
        .eq('id', id)
        .eq('is_approved', true)
        .single();

      let { data, error } = await buildQuery(PUBLIC_LISTING_SELECT);
      if (error?.code === '42703' || error?.code === 'PGRST204') {
        const legacy = await buildQuery(PUBLIC_LISTING_LEGACY_SELECT);
        data = legacy.data;
        error = legacy.error;
      }

      if (!active) return;
      if (error || !data) setNotFound(true);
      else setProperty(mapListingToProperty(data));
      setLoading(false);
    };

    void loadListing();
    return () => { active = false; };
  }, [id]);

  if (!id || notFound) return <Navigate to="/" replace />;
  if (loading || !property) {
    return <div className="flex min-h-screen items-center justify-center gap-2 text-sm text-[color:var(--text-muted)]"><Loader2 className="h-5 w-5 animate-spin text-[color:var(--brand)]" /> Loading listing...</div>;
  }

  const price = new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 }).format(property.price);
  const nextPath = `/listing/${property.id}`;

  return (
    <>
      <Seo
        title={`${property.title} · ${price}/night | FindShelta`}
        description={`${price}/night in ${property.location}. ${property.bedrooms ?? '—'} bedrooms, ${property.bathrooms ?? '—'} bathrooms. View photos and full details on FindShelta.`}
        canonicalPath={nextPath}
        image={property.images[0]}
      />
      <PropertyDetailsModal
        property={property}
        onClose={() => navigate('/')}
        onRequireAuth={!user ? () => navigate(`/register?next=${encodeURIComponent(nextPath)}&action=book`) : undefined}
      />
    </>
  );
};

export default PublicListingPage;
