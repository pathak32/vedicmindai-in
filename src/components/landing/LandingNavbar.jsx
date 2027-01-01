import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { LanguageToggle } from '@/components/LanguageToggle';
import { useLanguage } from '@/lib/LanguageContext';

export default function LandingNavbar() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [bannerDismissed, setBannerDismissed] = useState(
    () => typeof window !== 'undefined' && localStorage.getItem('webSignupBannerDismissed') === '1'
  );
  const dismissBanner = () => {
    setBannerDismissed(true);
    localStorage.setItem('webSignupBannerDismissed', '1');
  };
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fixed: previously this only did document.getElementById(id) directly,
  // which silently did nothing on any page other than the homepage since
  // those section IDs only exist there. Now it navigates home first (with
  // the target section passed via router state) if we're elsewhere.
  const scrollTo = (id) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: id } });
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const linkCls = 'text-sm font-medium text-[#4B5563] hover:text-[#0A1628] transition-colors whitespace-nowrap';
  const menuCls = 'text-left py-4 text-lg font-medium text-[#0A1628] border-b border-[#F0F4FF]';

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/90 backdrop-blur-xl shadow-sm' : 'bg-white/70 backdrop-blur-xl'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          {/* Logo never shrinks or truncates -- it used to be cut to "VedicMi..." on laptop widths. */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0" aria-label="VedicMindAI home">
            <img src="/icons/icon-64.png" alt="" className="w-8 h-8 rounded-lg flex-shrink-0" />
            <span className="font-heading text-lg sm:text-xl font-bold text-[#0A1628] whitespace-nowrap">
              VedicMindAI
            </span>
          </Link>

          {/* Four links and one main button. Reviews, FAQ, About and the demo stay in the menu and footer. */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            <button onClick={() => scrollTo('features')} className={linkCls}>{t('features')}</button>
            <Link to="/curriculum" className={linkCls}>{t('curriculum')}</Link>
            <Link to="/pricing" className={linkCls}>{t('pricingNav')}</Link>
            <Link to="/blog" className={linkCls}>{t('blogNavLabel')}</Link>
            <Link to="/free-paper?from=nav" className={linkCls}>{t('navFreePaper')}</Link>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            <LanguageToggle size="xs" />
            <Link to="/auth" className={`hidden md:inline ${linkCls} px-2`}>
              {t('signIn')}
            </Link>
            <Link
              to="/auth?mode=signup"
              className="hidden md:inline-flex items-center justify-center h-10 px-5 rounded-xl bg-[#F97316] text-white text-sm font-semibold hover:bg-[#EA580C] transition-colors whitespace-nowrap"
            >
              {t('startFree')}
            </Link>
            <button
              onClick={() => setMobileOpen(true)}
              className="md:hidden p-2 text-[#0A1628]"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25 }}
            className="fixed inset-0 z-[100] bg-white flex flex-col overflow-y-auto"
          >
            <div className="flex items-center justify-between px-4 h-16 flex-shrink-0">
              <span className="flex items-center gap-2">
                <img src="/icons/icon-64.png" alt="" className="w-7 h-7 rounded-lg" />
                <span className="font-heading text-xl font-bold text-[#0A1628]">VedicMindAI</span>
              </span>
              <button onClick={() => setMobileOpen(false)} className="p-2" aria-label="Close menu">
                <X className="w-6 h-6 text-[#0A1628]" />
              </button>
            </div>
            <div className="flex flex-col px-6 pt-4 pb-10 gap-1">
              <button onClick={() => scrollTo('features')} className={menuCls}>{t('features')}</button>
              <Link to="/curriculum" onClick={() => setMobileOpen(false)} className={menuCls} style={{ textDecoration: 'none' }}>{t('curriculum')}</Link>
              <Link to="/pricing" onClick={() => setMobileOpen(false)} className={menuCls} style={{ textDecoration: 'none' }}>{t('pricingNav')}</Link>
              <Link to="/blog" onClick={() => setMobileOpen(false)} className={menuCls} style={{ textDecoration: 'none' }}>{t('blogNavLabel')}</Link>
              <Link to="/free-paper?from=nav" onClick={() => setMobileOpen(false)} className={menuCls} style={{ textDecoration: 'none' }}>{t('navFreePaper')}</Link>
              <Link to="/reviews" onClick={() => setMobileOpen(false)} className={menuCls} style={{ textDecoration: 'none' }}>{t('reviews')}</Link>
              <button onClick={() => scrollTo('faq')} className={menuCls}>{t('faqSectionLabel')}</button>
              <Link to="/about" onClick={() => setMobileOpen(false)} className={menuCls} style={{ textDecoration: 'none' }}>About</Link>
              <Link to="/demo" onClick={() => setMobileOpen(false)} className={menuCls} style={{ textDecoration: 'none', color: '#1E40AF' }}>{t('tryFreeDemo')}</Link>
              <Link
                to="/auth?mode=signup"
                onClick={() => setMobileOpen(false)}
                className="mt-6 flex items-center justify-center h-14 rounded-xl bg-[#F97316] text-white text-base font-semibold"
                style={{ textDecoration: 'none' }}
              >
                {t('startFree')}
              </Link>
              <Link
                to="/auth"
                onClick={() => setMobileOpen(false)}
                className="mt-3 flex items-center justify-center h-12 rounded-xl border border-[#0A1628]/20 text-[#0A1628] text-base font-semibold"
                style={{ textDecoration: 'none' }}
              >
                {t('signIn')}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile sticky banner — sends visitors to web signup, where paid plans work.
          The Play Store stays as a small secondary link. */}
      {!bannerDismissed && (
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-[90] bg-white border-t border-[#E5E7EB] shadow-lg px-4 py-3 flex items-center gap-3">
          <img src="/icons/icon-64.png" alt="VedicMindAI" className="w-10 h-10 rounded-xl flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <div style={{fontSize:'13px',fontWeight:'700',color:'#0A1628'}}>Vedic Maths practice, free</div>
            <div style={{fontSize:'11px',color:'#6B7280'}}>
              Vedic Maths + Reasoning ·{' '}
              <a
                href="https://play.google.com/store/apps/details?id=in.vedicmindai.app"
                target="_blank"
                rel="noopener noreferrer"
                style={{color:'#3B82F6',textDecoration:'underline'}}
              >
                Get the app
              </a>
            </div>
          </div>
          <Link
            to="/auth?mode=signup"
            className="flex-shrink-0 h-9 px-4 rounded-xl bg-[#F97316] text-white flex items-center"
            style={{fontSize:'13px',fontWeight:'700',textDecoration:'none'}}
          >
            Start free
          </Link>
          <button
            onClick={dismissBanner}
            className="flex-shrink-0 p-1 text-[#9CA3AF] hover:text-[#374151]"
            aria-label="Dismiss"
            style={{fontSize:'18px',lineHeight:1}}
          >×</button>
        </div>
      )}
    </>
  );
}