import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Users, School, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';

// Three clear doors under the hero, so a parent, a student and a school
// head each find "their" next step without reading the whole page.
export default function AudiencePaths() {
  const { t } = useLanguage();
  const paths = [
    { key: 'students', Icon: GraduationCap, to: '/auth?mode=signup', tint: '#F97316', bg: '#FFF7ED' },
    { key: 'parents', Icon: Users, to: '/demo', tint: '#1E40AF', bg: '#EFF6FF' },
    { key: 'schools', Icon: School, to: '/for-schools', tint: '#047857', bg: '#ECFDF5' },
  ];
  const cap = (k) => k.charAt(0).toUpperCase() + k.slice(1);

  return (
    <section aria-labelledby="paths-title" className="bg-white py-14 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="paths-title" className="font-heading text-2xl sm:text-3xl font-bold text-[#0A1628] text-center mb-8">
          {t('pathsTitle')}
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {paths.map(({ key, Icon, to, tint, bg }) => (
            <Link
              key={key}
              to={to}
              className="group rounded-2xl border border-[#E5E7EB] p-6 hover:shadow-lg hover:border-transparent transition-all"
              style={{ textDecoration: 'none' }}
            >
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl mb-4" style={{ background: bg }}>
                <Icon className="w-6 h-6" color={tint} aria-hidden="true" />
              </span>
              <h3 className="font-heading text-xl font-bold text-[#0A1628] mb-2">{t(`paths${cap(key)}Title`)}</h3>
              <p className="text-[#4B5563] text-[15px] leading-relaxed mb-4">{t(`paths${cap(key)}Text`)}</p>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: tint }}>
                {t(`paths${cap(key)}Link`)}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
