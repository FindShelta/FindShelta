import { Loader2 } from 'lucide-react';

interface GoogleButtonProps {
  onClick: () => void;
  loading?: boolean;
}

const GoogleButton: React.FC<GoogleButtonProps> = ({ onClick, loading = false }) => (
  <>
  <button type="button" onClick={onClick} disabled={loading} className="inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-xl border-2 border-[color:var(--border)] bg-[color:var(--surface-solid)] px-5 text-base font-extrabold text-[color:var(--text)] transition hover:border-[color:var(--brand)] hover:bg-[color:var(--surface-strong)] disabled:cursor-not-allowed disabled:opacity-60">
    {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <path fill="#4285F4" d="M21.6 12.23c0-.71-.06-1.4-.18-2.07H12v3.92h5.38a4.6 4.6 0 0 1-2 3.02v2.54h3.24c1.9-1.75 2.98-4.33 2.98-7.41Z" />
        <path fill="#34A853" d="M12 22c2.7 0 4.98-.9 6.64-2.36l-3.24-2.54c-.9.6-2.05.96-3.4.96-2.61 0-4.82-1.76-5.61-4.13H3.04v2.62A10 10 0 0 0 12 22Z" />
        <path fill="#FBBC05" d="M6.39 13.93A6.02 6.02 0 0 1 6.08 12c0-.67.11-1.32.31-1.93V7.45H3.04A10 10 0 0 0 2 12c0 1.63.39 3.17 1.04 4.55l3.35-2.62Z" />
        <path fill="#EA4335" d="M12 5.94c1.47 0 2.79.5 3.83 1.5l2.87-2.87A9.62 9.62 0 0 0 12 2a10 10 0 0 0-8.96 5.45l3.35 2.62C7.18 7.7 9.39 5.94 12 5.94Z" />
      </svg>
    )}
    Continue with Google
  </button>
  <p className="mt-3 text-center text-xs leading-5 text-[color:var(--text-muted)]">By continuing, you agree to our <a href="/terms" target="_blank" rel="noreferrer" className="font-bold underline">Terms of Service</a>. Read our <a href="/privacy" target="_blank" rel="noreferrer" className="font-bold underline">Privacy Policy</a> to learn how we use your information.</p>
  </>
);

export default GoogleButton;
