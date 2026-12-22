import { useCallback, useEffect, useMemo, useState } from 'react';
import { publicSupabase } from '../lib/supabase';
import { buildCityLocationFilter, interleaveListingsByCity, mapListingToProperty, PUBLIC_LISTING_LEGACY_SELECT, PUBLIC_LISTING_SELECT } from '../lib/listings';
import { Property } from '../types';
import { AVAILABLE_CITIES } from '../lib/cities';

export type ListingSort = 'price-asc' | 'price-desc' | 'newest';
const PAGE_SIZE = 12;

const sortProperties = (properties: Property[], sort: ListingSort, mixCities: boolean) => {
  const sorted = [...properties].sort((a, b) => {
    if (sort === 'newest') return b.createdAt.getTime() - a.createdAt.getTime();
    return sort === 'price-desc' ? b.price - a.price : a.price - b.price;
  });

  if (!mixCities) return sorted;
  if (sort === 'price-desc') {
    return interleaveListingsByCity([...sorted].map((property) => ({ ...property, price: -property.price })))
      .map((property) => ({ ...property, price: -property.price }));
  }
  if (sort === 'newest') {
    const groups = AVAILABLE_CITIES.map((city) => sorted.filter((property) => property.city === city));
    return Array.from({ length: Math.max(0, ...groups.map((group) => group.length)) })
      .flatMap((_, index) => groups.map((group) => group[index]).filter(Boolean));
  }
  return interleaveListingsByCity(sorted);
};

const useShortStayListings = (city?: string, sort: ListingSort = 'price-asc') => {
  const [allProperties, setAllProperties] = useState<Property[]>([]);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    setVisibleCount(PAGE_SIZE);

    const buildQuery = (select: string) => {
      let query = publicSupabase
        .from('listings')
        .select(select)
        .eq('is_approved', true)
        .eq('property_type', 'shortstay')
        .order('price', { ascending: true })
        .limit(200);
      query = query.or(buildCityLocationFilter(city ? [city] : AVAILABLE_CITIES));
      return query;
    };

    const load = async () => {
      let { data, error: fetchError } = await buildQuery(PUBLIC_LISTING_SELECT);
      if (fetchError?.code === '42703' || fetchError?.code === 'PGRST204') {
        const legacy = await buildQuery(PUBLIC_LISTING_LEGACY_SELECT);
        data = legacy.data;
        fetchError = legacy.error;
      }

      if (!active) return;
      if (fetchError) {
        setAllProperties([]);
        setError('We could not load stays right now. Please try again shortly.');
      } else {
        setAllProperties((data || []).map(mapListingToProperty));
      }
      setLoading(false);
    };

    void load();
    return () => { active = false; };
  }, [city]);

  const sortedProperties = useMemo(
    () => sortProperties(allProperties, sort, !city),
    [allProperties, city, sort]
  );
  const properties = sortedProperties.slice(0, visibleCount);
  const hasMore = visibleCount < sortedProperties.length;
  const loadMore = useCallback(() => setVisibleCount((current) => current + PAGE_SIZE), []);

  return { properties, loading, loadingMore: false, hasMore, error, loadMore, total: sortedProperties.length };
};

export default useShortStayListings;
