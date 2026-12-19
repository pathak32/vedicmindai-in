import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import LandingNavbar from '@/components/landing/LandingNavbar';
import Footer from '@/components/landing/Footer';
import { getSupabase } from '@/lib/supabaseClient';
import { useLanguage } from '@/lib/LanguageContext';
import { useCanonical } from '@/lib/useCanonical';
import BlogCover from '@/components/blog/BlogCover';

// Show the newest posts first and the rest on demand. The page used to put
// every post (200+) on screen at once, which made it slow on phones.
const PAGE_SIZE = 24;

const CATEGORY_COLORS = {
  'Vedic Maths': { bg: '#DBEAFE', color: '#1E40AF' },
  'Reasoning': { bg: '#EDE9FE', color: '#5B21B6' },
  'Aptitude': { bg: '#FEF3C7', color: '#92400E' },
};

export default function BlogListPage() {
  const { t, language } = useLanguage();
  useCanonical('/blog');
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [visible, setVisible] = useState(PAGE_SIZE);

  useEffect(() => {
    document.title = 'Vedic Maths Blog — Shortcuts, Tricks & Study Tips | VedicMindAI';

    // Blog + BreadcrumbList structured data -- helps Google understand
    // this is a blog index page and can surface breadcrumbs in search
    // results. Individual posts already carry their own Article schema
    // (set in BlogPostPage.jsx); this is the equivalent for the list page.
    let ld = document.getElementById('blog-list-jsonld');
    if (!ld) {
      ld = document.createElement('script');
      ld.type = 'application/ld+json';
      ld.id = 'blog-list-jsonld';
      document.head.appendChild(ld);
    }
    ld.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Blog',
          name: 'VedicMindAI Blog',
          url: 'https://www.vedicmindai.in/blog',
          publisher: { '@type': 'Organization', name: 'VedicMindAI' },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.vedicmindai.in' },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.vedicmindai.in/blog' },
          ],
        },
      ],
    });

    (async () => {
      try {
        const sb = await getSupabase();
        const { data } = await sb.from('blog_posts')
          .select('*').eq('status', 'published')
          .order('published_at', { ascending: false });
        setPosts(data || []);
      } catch (e) {
        console.error('Failed to load blog posts:', e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const categories = ['All', 'Vedic Maths', 'Reasoning', 'Aptitude'];
  const filtered = filter === 'All' ? posts : posts.filter(p => p.category === filter);

  return (
    <div style={{ minHeight: '100vh', background: '#F0F4FF' }}>
      <LandingNavbar />
      <main style={{ maxWidth: 1000, margin: '0 auto', padding: '96px 16px 60px' }}>
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <h1 className="font-heading" style={{ fontSize: 'clamp(28px,5vw,38px)', fontWeight: 700, color: '#0A1628', marginBottom: 10 }}>
            {t('blogPageTitle')}
          </h1>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 16, color: '#4B5563' }}>
            {t('blogPageSubtitle')}
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 32 }}>
          {categories.map(c => (
            <button
              key={c}
              onClick={() => { setFilter(c); setVisible(PAGE_SIZE); }}
              style={{
                padding: '8px 18px', borderRadius: 100,
                border: filter === c ? 'none' : '1.5px solid rgba(30,64,175,0.15)',
                background: filter === c ? '#0A1628' : 'white',
                color: filter === c ? 'white' : '#4B5563',
                fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 13, cursor: 'pointer',
              }}
            >
              {c}
            </button>
          ))}
        </div>

        {loading && (
          <div aria-busy="true" aria-label={t('loadingText')} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            {[0, 1, 2, 3, 4, 5].map(i => (
              <div key={i} style={{ background: 'white', borderRadius: 16, overflow: 'hidden', border: '1px solid rgba(30,64,175,0.08)' }}>
                <div style={{ height: 110, background: '#E0E7FF' }} />
                <div style={{ padding: 22 }}>
                  <div style={{ height: 16, width: 120, background: '#EEF2FF', borderRadius: 100, marginBottom: 14 }} />
                  <div style={{ height: 16, width: '90%', background: '#EEF2FF', borderRadius: 4, marginBottom: 8 }} />
                  <div style={{ height: 16, width: '70%', background: '#EEF2FF', borderRadius: 4 }} />
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 0' }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>📝</div>
            <p style={{ fontFamily: 'var(--font-body)', color: '#6B7280' }}>{t('blogEmptyState')}</p>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
          {filtered.slice(0, visible).map((post, i) => {
            const colors = CATEGORY_COLORS[post.category] || CATEGORY_COLORS['Vedic Maths'];
            const displayTitle = (language === 'hi' && post.title_hi) ? post.title_hi : post.title;
            const displayContent = (language === 'hi' && post.content_hi) ? post.content_hi : post.content;
            return (
              <motion.div key={post.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i % PAGE_SIZE, 8) * 0.04 }}>
                <Link to={`/blog/${post.slug}`} style={{ textDecoration: 'none' }}>
                  <div style={{
                    background: 'white', borderRadius: 16, height: '100%', overflow: 'hidden',
                    border: '1px solid rgba(30,64,175,0.1)', boxShadow: '0 4px 16px rgba(10,22,40,0.05)',
                  }}>
                    <BlogCover post={post} height={110} iconSize={30} rounded={0} />
                    <div style={{ padding: 22 }}>
                    <span style={{
                      display: 'inline-block', background: colors.bg, color: colors.color,
                      borderRadius: 100, padding: '3px 12px', fontSize: 11, fontWeight: 700,
                      fontFamily: 'var(--font-body)', marginBottom: 12,
                    }}>
                      {post.category}{post.subcategory ? ` · ${post.subcategory}` : ''}
                    </span>
                    <h3 className="font-heading" style={{ fontSize: 17, fontWeight: 700, color: '#0A1628', marginBottom: 8, lineHeight: 1.4 }}>
                      {displayTitle}
                    </h3>
                    <p style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: '#6B7280', lineHeight: 1.6, margin: 0 }}>
                      {displayContent.slice(0, 130)}…
                    </p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {!loading && filtered.length > visible && (
          <div style={{ textAlign: 'center', marginTop: 32 }}>
            <button
              type="button"
              onClick={() => setVisible(v => v + PAGE_SIZE)}
              style={{
                padding: '12px 28px', borderRadius: 12, border: '1.5px solid rgba(30,64,175,0.2)', background: 'white',
                color: '#0A1628', fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 14, cursor: 'pointer',
              }}
            >
              {t('blogShowMore')} ({filtered.length - visible})
            </button>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
