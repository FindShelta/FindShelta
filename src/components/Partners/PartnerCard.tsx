import { BadgeCheck, MapPin, MessageCircle } from 'lucide-react';
import { PartnerAgent } from '../../hooks/usePartnerAgents';

const PartnerCard: React.FC<{ partner: PartnerAgent }> = ({ partner }) => {
  const initials = partner.name.split(' ').filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase();
  const number = partner.whatsapp.replace(/[^0-9]/g, '');
  const message = encodeURIComponent('Hi, I saw FindShelta online and wanted to confirm you are a listed partner.');

  return (
    <article className="overflow-hidden border border-[color:var(--border)] bg-[color:var(--surface-solid)]">
      <div className="flex aspect-[4/3] items-center justify-center bg-[linear-gradient(135deg,var(--brand-strong),#2563eb)]">
        {partner.photoUrl ? <img src={partner.photoUrl} alt={partner.name} loading="lazy" className="h-full w-full object-contain" /> : <span className="text-5xl font-extrabold tracking-[-0.06em] text-white">{initials}</span>}
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-xl font-extrabold text-[color:var(--text)]">{partner.name}</h3>
            <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-[color:var(--text-muted)]"><MapPin className="h-4 w-4 text-[color:var(--brand)]" /> {partner.cities.join(', ') || 'Nigeria'}</p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.08em] text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"><BadgeCheck className="h-3.5 w-3.5" /> Verified</span>
        </div>
        <p className="mt-4 min-h-10 text-sm leading-5 text-[color:var(--text-muted)]">{partner.areas.length || partner.cities.length ? `Areas covered: ${partner.areas.slice(0, 3).join(', ') || partner.cities.join(', ')}` : 'Contact this partner for locations and availability.'}</p>
        <a href={`https://wa.me/${number}?text=${message}`} target="_blank" rel="noreferrer" className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 bg-emerald-700 px-4 text-sm font-extrabold text-white hover:bg-emerald-800"><MessageCircle className="h-4 w-4" /> Confirm this partner</a>
      </div>
    </article>
  );
};

export default PartnerCard;
