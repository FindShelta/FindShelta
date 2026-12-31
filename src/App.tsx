import React, { useEffect, useRef } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';
import { ComparisonProvider } from './contexts/ComparisonContext';
import { AlertProvider } from './contexts/AlertContext';
import { FavoritesProvider } from './contexts/FavoritesContext';
import HomePage from './components/Landing/HomePage';
import CityLandingPage from './components/Landing/CityLandingPage';
import RegistrationFlow from './components/Auth/RegistrationFlow';
import LoginForm from './components/Auth/LoginForm';
import ResetPassword from './components/Auth/ResetPassword';
import EmailVerification from './components/Auth/EmailVerification';
import HomeSeekerDashboard from './components/Dashboard/HomeSeekerDashboard';
import AgentDashboard from './components/Dashboard/AgentDashboard';
import AdminPortal from './components/Admin/AdminPortal';
import SubscriptionPlans from './components/Subscription/SubscriptionPlans';
import DatabaseTest from './components/Debug/DatabaseTest';
import SiteFooter from './components/Layout/SiteFooter';
import MobileBottomNav from './components/Layout/MobileBottomNav';
import PublicListingPage from './components/Properties/PublicListingPage';
import OAuthCallback from './components/Auth/OAuthCallback';
import { getSafeNextPath } from './lib/authNavigation';
import { captureReferralCode } from './lib/referrals';
import { initializeMetaPixel, trackMetaPageView } from './lib/metaPixel';
import PartnerAgentsPage from './components/Partners/PartnerAgentsPage';
import LegalPage from './components/Legal/LegalPage';
import './utils/makeAdmin';

const FullScreenLoader: React.FC<{ label?: string }> = ({ label = 'Loading...' }) => (
  <div className="min-h-screen flex items-center justify-center p-6">
    <div className="glass-card rounded-2xl px-8 py-7 text-center">
      <div className="w-8 h-8 border-4 border-teal-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
      <p className="text-[color:var(--text-muted)]">{label}</p>
    </div>
  </div>
);

const DashboardRoute: React.FC = () => {
  const { user } = useAuth();

  if (user?.role === 'agent') {
    return <AgentDashboard />;
  }

  return (
    <ComparisonProvider>
      <AlertProvider>
        <FavoritesProvider>
          <HomeSeekerDashboard />
        </FavoritesProvider>
      </AlertProvider>
    </ComparisonProvider>
  );
};

const LandingRoute: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <HomePage
      onGetStarted={() => navigate('/register')}
      onSignIn={() => navigate('/login')}
      onCitySearch={(city) => navigate(`/short-stay-${city.toLowerCase()}`)}
    />
  );
};

const LoginRoute: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const nextPath = getSafeNextPath(new URLSearchParams(location.search).get('next'));

  if (user) {
    return <Navigate to={nextPath} replace />;
  }

  return (
    <LoginForm
      onBack={() => navigate('/')}
      onSwitchToRegister={() => navigate(`/register${location.search}`)}
    />
  );
};

const RegisterRoute: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const nextPath = getSafeNextPath(new URLSearchParams(location.search).get('next'));

  if (user) {
    return <Navigate to={nextPath} replace />;
  }

  return <RegistrationFlow onBack={() => navigate(`/login${location.search}`)} />;
};

const VerifyEmailRoute: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const nextPath = getSafeNextPath(new URLSearchParams(location.search).get('next'));

  return (
    <EmailVerification
      onContinue={() => navigate(nextPath, { replace: true })}
      onSignIn={() => navigate('/login', { replace: true })}
      onRegister={() => navigate('/register', { replace: true })}
    />
  );
};

const NotFoundRoute: React.FC = () => <Navigate to="/" replace />;

function AppRoutes() {
  const location = useLocation();
  const initialMetaPageViewTracked = useRef(false);
  const isAuthRoute = ['/login', '/register', '/reset-password', '/verify-email', '/auth/callback'].includes(location.pathname);
  const isAppRoute = ['/dashboard', '/admin', '/debug'].includes(location.pathname);

  useEffect(() => {
    captureReferralCode(location.search);
    initializeMetaPixel();
    if (initialMetaPageViewTracked.current) {
      trackMetaPageView();
    } else {
      initialMetaPageViewTracked.current = true;
    }
  }, [location.pathname, location.search]);

  return (
    <>
      <div key={location.pathname} className="app-screen">
        <Routes location={location}>
          <Route path="/" element={<LandingRoute />} />
          <Route path="/short-stay-:city" element={<CityLandingPage />} />
          <Route path="/listing/:id" element={<PublicListingPage />} />
          <Route path="/partner-agents" element={<PartnerAgentsPage />} />
          <Route path="/privacy" element={<LegalPage kind="privacy" />} />
          <Route path="/terms" element={<LegalPage kind="terms" />} />
          <Route path="/login" element={<LoginRoute />} />
          <Route path="/register" element={<RegisterRoute />} />
          <Route path="/verify-email" element={<VerifyEmailRoute />} />
          <Route path="/auth/callback" element={<OAuthCallback />} />
          <Route path="/dashboard" element={<DashboardRoute />} />
          <Route path="/admin" element={<AdminPortal />} />
          <Route path="/subscription" element={<SubscriptionPlans />} />
          <Route path="/debug" element={<DatabaseTest />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="*" element={<NotFoundRoute />} />
        </Routes>
      </div>
      {!isAuthRoute && !isAppRoute && <SiteFooter />}
      {!isAuthRoute && <MobileBottomNav />}
    </>
  );
}

function App() {
  const { loading } = useAuth();

  if (loading) {
    return <FullScreenLoader />;
  }

  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
