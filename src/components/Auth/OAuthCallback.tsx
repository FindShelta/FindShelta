import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';
import { getSafeNextPath, OAUTH_RETURN_KEY } from '../../lib/authNavigation';
import { getReferralCode } from '../../lib/referrals';

const OAuthCallback = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    const finish = async () => {
      const nextPath = getSafeNextPath(window.sessionStorage.getItem(OAUTH_RETURN_KEY));
      if (user) {
        window.sessionStorage.removeItem(OAUTH_RETURN_KEY);
        navigate(nextPath, { replace: true });
        return;
      }

      const { data, error } = await supabase.auth.getSession();
      if (!active) return;
      if (!error && data.session?.user) {
        const referralCode = getReferralCode();
        if (referralCode && !data.session.user.user_metadata?.referral_code) {
          await supabase.auth.updateUser({ data: { referral_code: referralCode, role: data.session.user.user_metadata?.role || 'home_seeker' } });
        }
        window.sessionStorage.removeItem(OAUTH_RETURN_KEY);
        navigate(nextPath, { replace: true });
      } else {
        window.setTimeout(() => { if (active) setFailed(true); }, 1600);
      }
    };
    void finish();
    return () => { active = false; };
  }, [navigate, user]);

  if (failed) return <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center"><h1 className="text-2xl font-extrabold text-[color:var(--text)]">Google sign-in could not be completed</h1><button type="button" onClick={() => navigate('/login', { replace: true })} className="brand-button px-6 py-3 font-bold">Return to sign in</button></div>;
  return <div className="flex min-h-screen items-center justify-center gap-2 text-sm font-bold text-[color:var(--text-muted)]"><Loader2 className="h-5 w-5 animate-spin text-[color:var(--brand)]" /> Completing secure sign-in...</div>;
};

export default OAuthCallback;
