export const getSafeNextPath = (value: string | null | undefined, fallback = '/dashboard') => {
  if (!value || !value.startsWith('/') || value.startsWith('//')) return fallback;
  return value;
};

export const OAUTH_RETURN_KEY = 'findshelta_auth_return';
