import { ArrowRight, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import usePartnerAgents from '../../hooks/usePartnerAgents';
import PartnerCard from './PartnerCard';

const PartnersSection = () => {
  const { partners, loading } = usePartnerAgents();
  if (!loading && partners.length === 0) return null;

  return (
    <section className="border-y border-[color:var(--border)] bg-[color:var(--surface-solid)] py-16 sm:py-24">
      <div className="section-shell">
        <div className="mb-9 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div><p className="text-sm font-extrabold uppercase tracking-[0.14em] text-[color:var(--brand)]">Meet our partners</p><h2 className="mt-3 text-4xl font-extrabold tracking-[-0.04em] text-[color:var(--text)] sm:text-5xl">Real people. Local knowledge.</h2></div>
          <Link to="/partner-agents" className="inline-flex items-center gap-2 text-sm font-extrabold text-[color:var(--brand)]">View all partners <ArrowRight className="h-4 w-4" /></Link>
        </div>
        {loading ? <div className="flex justify-center py-16"><Loader2 className="h-6 w-6 animate-spin text-[color:var(--brand)]" /></div> : <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{partners.slice(0, 4).map((partner) => <PartnerCard key={partner.id} partner={partner} />)}</div>}
      </div>
    </section>
  );
};

export default PartnersSection;
