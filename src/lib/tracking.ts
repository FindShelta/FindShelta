import { Property } from '../types';
import { supabase } from './supabase';
import { getReferralCode } from './referrals';

export const trackBookTap = (property: Property) => {
  const referralCode = getReferralCode();
  const payload = {
    listing_id: property.id,
    city: property.city || property.location,
    agent_id: property.agentId || null,
    agent_name: property.agentName || null,
    referral_code: referralCode,
    timestamp: new Date().toISOString(),
  };

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: 'book_tap', ...payload });
  window.fbq?.('trackCustom', 'BookTap', payload);

  void supabase.rpc('log_book_tap', {
    p_listing_id: property.id,
    p_city: property.city || property.location,
    p_agent_id: property.agentId || null,
    p_agent_name: property.agentName || null,
    p_referral_code: referralCode,
  }).then(({ error }) => {
    if (error) console.warn('Book tap could not be recorded:', error.message);
  });
};
