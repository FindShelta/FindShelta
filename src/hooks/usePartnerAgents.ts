import { useEffect, useState } from 'react';
import { publicSupabase } from '../lib/supabase';
import { getListingCity, ListingRow } from '../lib/listings';

export interface PartnerAgent {
  id: string;
  name: string;
  whatsapp: string;
  cities: string[];
  areas: string[];
  photoUrl?: string;
  listingCount: number;
}

type PartnerListing = Pick<ListingRow, 'id' | 'agent_id' | 'agent_name' | 'agent_whatsapp' | 'location_address' | 'location_city' | 'location_state'>;

const usePartnerAgents = () => {
  const [partners, setPartners] = useState<PartnerAgent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const load = async () => {
      const { data, error } = await publicSupabase
        .from('listings')
        .select('id,agent_id,agent_name,agent_whatsapp,location_address,location_city,location_state')
        .eq('is_approved', true)
        .eq('property_type', 'shortstay');

      if (!active) return;
      if (!error && data) {
        const grouped = new Map<string, PartnerAgent>();
        (data as PartnerListing[]).forEach((listing) => {
          if (!listing.agent_whatsapp) return;
          const key = listing.agent_id || `${listing.agent_name}-${listing.agent_whatsapp}`;
          const city = getListingCity(listing);
          const area = listing.location_city && listing.location_city !== city ? listing.location_city.trim() : '';
          const existing = grouped.get(key) || {
            id: key,
            name: listing.agent_name || 'FindShelta partner',
            whatsapp: listing.agent_whatsapp,
            cities: [],
            areas: [],
            listingCount: 0,
          };
          if (city && !existing.cities.includes(city)) existing.cities.push(city);
          if (area && !existing.areas.some((item) => item.toLowerCase() === area.toLowerCase())) existing.areas.push(area);
          existing.listingCount += 1;
          grouped.set(key, existing);
        });
        setPartners([...grouped.values()].sort((a, b) => b.listingCount - a.listingCount || a.name.localeCompare(b.name)));
      }
      setLoading(false);
    };
    void load();
    return () => { active = false; };
  }, []);

  return { partners, loading };
};

export default usePartnerAgents;
