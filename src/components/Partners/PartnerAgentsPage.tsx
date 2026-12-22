import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { AVAILABLE_CITIES } from '../../lib/cities';
import usePartnerAgents from '../../hooks/usePartnerAgents';
import PartnerCard from './PartnerCard';
import FindSheltaLogo from '../common/FindShelterLogo';
import Seo from '../common/Seo';

const PartnerAgentsPage = () => {
  const { partners, loading } = usePartnerAgents();
  const [city, setCity] = useState('All');
  const filtered = city === 'All' ? partners : partners.filter((partner) => partner.cities.includes(city));

  return <div className="min-h-screen bg-[color:var(--bg)]"><Seo title="Verified Partner Agents | FindShelta" description="Meet the verified local partners behind FindShelta listings across Lagos, Abuja, Enugu and Calabar." canonicalPath="/partner-agents" /><header className="border-b border-[color:var(--border)] bg-[color:var(--surface-solid)]"><div className="section-shell flex h-20 items-center justify-between"><Link to="/" className="flex items-center gap-2.5"><FindSheltaLogo size={40} /><span className="text-xl font-extrabold text-[color:var(--text)]">FindShelta</span></Link><Link to="/dashboard" className="brand-button px-5 py-3 text-sm font-extrabold">Browse stays</Link></div></header><main className="section-shell py-14 sm:py-20"><div className="max-w-3xl"><p className="text-sm font-extrabold uppercase tracking-[0.14em] text-[color:var(--brand)]">Verified local network</p><h1 className="mt-4 text-5xl font-extrabold leading-[0.95] tracking-[-0.055em] text-[color:var(--text)] sm:text-7xl">Meet our partner agents.</h1><p className="mt-6 text-lg leading-8 text-[color:var(--text-muted)]">Confirm who you are speaking with before arranging a stay. Phone numbers stay private until you open WhatsApp.</p></div><div className="mt-10 flex flex-wrap gap-2">{['All', ...AVAILABLE_CITIES].map((item) => <button key={item} type="button" onClick={() => setCity(item)} className={`min-h-11 rounded-full px-5 text-sm font-extrabold ${city === item ? 'bg-[color:var(--brand-strong)] text-white' : 'border border-[color:var(--border)] bg-[color:var(--surface-solid)] text-[color:var(--text)]'}`}>{item}</button>)}</div>{loading ? <div className="flex justify-center py-24"><Loader2 className="h-7 w-7 animate-spin text-[color:var(--brand)]" /></div> : filtered.length > 0 ? <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{filtered.map((partner) => <PartnerCard key={partner.id} partner={partner} />)}</div> : <div className="mt-10 border border-dashed border-[color:var(--border)] px-6 py-16 text-center"><h2 className="text-2xl font-extrabold text-[color:var(--text)]">Partner profiles are being prepared</h2><p className="mt-2 text-sm text-[color:var(--text-muted)]">Bennett’s approved photos and profile details can be added here without changing this page.</p></div>}</main></div>;
};

export default PartnerAgentsPage;
