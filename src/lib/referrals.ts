const REFERRAL_KEY = 'findshelta_ref';

const normalizeReferral = (value: string | null) => {
  const normalized = value?.trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
  return normalized || null;
};

export const captureReferralCode = (search: string) => {
  const referral = normalizeReferral(new URLSearchParams(search).get('ref'));
  if (referral) window.localStorage.setItem(REFERRAL_KEY, referral);
  return referral;
};

export const getReferralCode = () => normalizeReferral(window.localStorage.getItem(REFERRAL_KEY));
