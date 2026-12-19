import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { LanguageToggle } from '@/components/LanguageToggle';
import { useLanguage } from '@/lib/LanguageContext';
import { useVedicAuth } from '@/lib/VedicAuthContext';
import { isRunningInTWA } from '@/lib/isTWA';

const ROOT_ROUTES = ['/', '/dashboard', '/learn', '/practice', '/games'];

// Public pages that already have the website's own top bar (LandingNavbar).
// On the website, the app-style "Back" bar sat on top of that bar and hid
// the logo and menu, so a new visitor on a phone saw "< Back" and nothing
// else. Inside the Android app the Back bar stays, because the app has no
// browser back button.
const WEBSITE_ROUTES = ['/blog', '/curriculum', '/demo', '/reviews'];
const WEBSITE_ROUTE_PREFIXES = ['/blog/', '/ref/'];

function isWebsitePage(pathname, user) {
  if (WEBSITE_ROUTES.includes(pathname)) return true;
  if (WEBSITE_ROUTE_PREFIXES.some(p => pathname.startsWith(p))) return true;
  // Pricing shows the website bar to logged-out visitors and the dashboard
  // bar to students, so the Back bar is only dropped for logged-out visitors.
  if (pathname === '/pricing' && !user) return true;
  return false;
}

export default function MobileAppHeader() {
  const { t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const auth = useVedicAuth();
  const user = auth?.user ?? null;

  if (ROOT_ROUTES.includes(location.pathname)) return null;
  if (!isRunningInTWA() && isWebsitePage(location.pathname, user)) return null;

  return (
    <>
      <div className="mobile-app-header safe-top" style={{
        display: 'none',
        position: 'sticky',
        top: 0,
        zIndex: 60,
        background: 'rgba(255,255,255,0.97)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(30,64,175,0.1)',
        paddingTop: 'env(safe-area-inset-top, 0px)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 48, padding: '0 8px' }}>
          <button
            onClick={() => navigate(-1)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 4,
              padding: '8px 12px',
              borderRadius: 8,
              fontFamily: 'var(--font-body)',
              fontSize: 15,
              color: '#0A1628',
              fontWeight: 500,
              minHeight: 44,
              userSelect: 'none',
              WebkitTapHighlightColor: 'transparent',
            }}
          >
            <ChevronLeft size={20} strokeWidth={2.5} style={{ flexShrink: 0 }} />
            {t('back')}
          </button>
          <LanguageToggle size="xs" />
        </div>
      </div>
      <style>{`
        @media (max-width: 640px) {
          .mobile-app-header { display: block !important; }
        }
      `}</style>
    </>
  );
}
