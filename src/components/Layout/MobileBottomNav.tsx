import { Building2, Home, MapPin } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const MobileBottomNav: React.FC = () => {
  const location = useLocation();
  const isPublicRoute = location.pathname === '/' || location.pathname.startsWith('/short-stay-');

  if (!isPublicRoute) return null;

  const items = [
    { label: 'Home', href: '/', icon: Home, active: location.pathname === '/' },
    { label: 'Lagos', href: '/short-stay-lagos', icon: Building2, active: location.pathname === '/short-stay-lagos' },
    { label: 'Abuja', href: '/short-stay-abuja', icon: MapPin, active: location.pathname === '/short-stay-abuja' },
    { label: 'Enugu', href: '/short-stay-enugu', icon: MapPin, active: location.pathname === '/short-stay-enugu' },
    { label: 'Calabar', href: '/short-stay-calabar', icon: MapPin, active: location.pathname === '/short-stay-calabar' },
  ];

  return (
    <nav className="mobile-bottom-nav md:hidden" aria-label="Mobile navigation">
      <div className="mobile-bottom-nav__inner mobile-bottom-nav__inner--five">
        {items.map(({ label, href, icon: Icon, active }) => (
          <Link key={label} to={href} className={`mobile-bottom-nav__item ${active ? 'is-active' : ''}`} aria-current={active ? 'page' : undefined}>
            <span className="mobile-bottom-nav__icon"><Icon className="h-5 w-5" strokeWidth={active ? 2.6 : 2} /></span>
            <span>{label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default MobileBottomNav;
