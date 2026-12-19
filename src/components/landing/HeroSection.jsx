import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Star } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';
import FloatingMathBackground from './FloatingMathBackground';
import HeroTrickCard from './HeroTrickCard';

export default function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="relative lg:min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A1628] via-[#0D2252] to-[#0A1628]">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#1E40AF]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#F97316]/10 rounded-full blur-3xl" />
      </div>
      <FloatingMathBackground />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-14 sm:pt-28 lg:py-32 w-full">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-heading text-[34px] leading-[1.15] sm:text-5xl lg:text-[56px] font-bold text-white sm:leading-tight">
              {t('heroHeading')}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#CBD5E1] leading-relaxed max-w-xl">
              {t('heroSubtitle')}
            </p>
            <p className="mt-3 text-base sm:text-lg text-blue-200 leading-relaxed max-w-lg">
              {t('heroDesc')}
            </p>

            {/* One main action. The demo stays as a quiet secondary link. */}
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link
                to="/auth?mode=signup"
                className="inline-flex items-center gap-2 h-12 px-7 rounded-xl bg-[#F97316] text-white font-bold hover:bg-[#EA580C] transition-colors shadow-lg shadow-orange-500/25"
              >
                {t('startFree')}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/demo"
                className="inline-flex items-center gap-1.5 text-white/85 font-semibold hover:text-white transition-colors"
                style={{ textDecoration: 'none' }}
              >
                {t('tryFreeDemo')}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              <a
                href="https://play.google.com/store/apps/details?id=in.vedicmindai.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 border border-white/20 bg-white/10"
                style={{ textDecoration: 'none' }}
              >
                <Star className="w-3.5 h-3.5" fill="#FBBF24" color="#FBBF24" aria-hidden="true" />
                <span className="text-white text-[13px] font-bold">5.0</span>
                <span className="text-white/65 text-xs">on Google Play · Android app</span>
              </a>
              {['CBSE', 'ICSE', 'IB', 'UP Board', 'Olympiad'].map(b => (
                <span key={b} className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white/[0.08] border border-white/15 text-white/75">{b}</span>
              ))}
            </div>
          </motion.div>

          {/* The product: a trick to try right here, on phones and laptops alike. */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="w-full max-w-md lg:justify-self-end"
          >
            <div className="lg:hidden"><HeroTrickCard compact /></div>
            <div className="hidden lg:block"><HeroTrickCard /></div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator (large screens only, where the hero fills the screen) */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:block"
        aria-hidden="true"
      >
        <ChevronDown className="w-6 h-6 text-white/40" />
      </motion.div>
    </section>
  );
}
