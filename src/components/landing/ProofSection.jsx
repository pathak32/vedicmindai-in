import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Zap, MessageSquareText, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';

// One honest "proof" section that replaces the two earlier testimonial
// blocks (FamiliesReviewsSection + TestimonialsSection). Those showed
// hard-coded names and quotes that were not real reviews, which made the
// whole page look made up to careful parents.
//
// Everything here can be checked by a visitor right now:
//   1. The real Google Play rating (linked, so they can read the reviews).
//   2. The no-signup demo.
//   3. The reviews page, where real users can write their own.
//
// When real, permissioned quotes exist (a teacher, a school pilot, a
// parent who agreed to be named), add them here as a fourth card.

const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=in.vedicmindai.app&showAllReviews=true';

// Last checked on the Play Store page on 19 Dec 2026: 5.0 stars, 16 reviews.
// The count only goes up, so this stays true; refresh it now and then.
const PLAY_RATING = '5.0';
const PLAY_REVIEW_COUNT = 16;

export default function ProofSection() {
  const { t } = useLanguage();

  const cards = [
    {
      key: 'play',
      icon: Star,
      tint: '#F59E0B',
      title: t('proofPlayTitle'),
      body: (
        <>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, margin: '4px 0 6px' }}>
            <span style={{ fontFamily: 'var(--font-heading)', fontSize: 34, fontWeight: 800, color: '#0A1628', lineHeight: 1 }}>
              {PLAY_RATING}
            </span>
            <span style={{ color: '#F59E0B', fontSize: 16, letterSpacing: 1 }} aria-hidden="true">★★★★★</span>
          </div>
          <div style={{ fontSize: 13, color: '#6B7280', marginBottom: 10 }}>
            {PLAY_REVIEW_COUNT} reviews · {t('proofPlayText')}
          </div>
        </>
      ),
      link: { href: PLAY_STORE_URL, external: true, label: t('proofPlayLink') },
    },
    {
      key: 'demo',
      icon: Zap,
      tint: '#3B82F6',
      title: t('proofDemoTitle'),
      body: <p style={{ fontSize: 14, color: '#4B5563', lineHeight: 1.6, margin: '6px 0 12px' }}>{t('proofDemoText')}</p>,
      link: { to: '/demo', label: t('proofDemoLink') },
    },
    {
      key: 'reviews',
      icon: MessageSquareText,
      tint: '#10B981',
      title: t('proofReviewsTitle'),
      body: <p style={{ fontSize: 14, color: '#4B5563', lineHeight: 1.6, margin: '6px 0 12px' }}>{t('proofReviewsText')}</p>,
      link: { to: '/reviews', label: t('proofReviewsLink') },
    },
  ];

  const linkStyle = {
    display: 'inline-flex', alignItems: 'center', gap: 6,
    fontSize: 14, fontWeight: 700, color: '#1E40AF', textDecoration: 'none',
  };

  return (
    <section id="testimonials" style={{ background: '#F0F4FF', padding: '72px 16px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 700, color: '#3B82F6', textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 10px' }}>
            {t('proofBadge')}
          </p>
          <h2 className="font-heading" style={{ fontSize: 'clamp(26px,4vw,36px)', fontWeight: 700, color: '#0A1628', margin: '0 0 10px' }}>
            {t('proofTitle')}
          </h2>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 16, color: '#4B5563', maxWidth: 560, margin: '0 auto' }}>
            {t('proofSubtitle')}
          </p>
        </div>

        <style>{`@media(min-width:768px){ .proof-grid{ grid-template-columns: repeat(3,1fr) !important; } }`}</style>
        <div className="proof-grid" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 20 }}>
          {cards.map(({ key, icon: Icon, tint, title, body, link }) => (
            <div key={key} style={{
              background: 'white', borderRadius: 18, padding: '24px 22px',
              border: '1px solid rgba(30,64,175,0.10)', boxShadow: '0 4px 20px rgba(10,22,40,0.05)',
              display: 'flex', flexDirection: 'column',
            }}>
              <div style={{
                width: 40, height: 40, borderRadius: 12, marginBottom: 14,
                background: `${tint}1A`, color: tint,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Icon size={20} strokeWidth={2.2} />
              </div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: 18, fontWeight: 700, color: '#0A1628' }}>{title}</div>
              <div style={{ flex: 1 }}>{body}</div>
              {link.external ? (
                <a href={link.href} target="_blank" rel="noopener noreferrer" style={linkStyle}>
                  {link.label} <ArrowRight size={15} />
                </a>
              ) : (
                <Link to={link.to} style={linkStyle}>
                  {link.label} <ArrowRight size={15} />
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
