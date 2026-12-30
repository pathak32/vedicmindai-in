import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import LandingNavbar from '@/components/landing/LandingNavbar';
import BlogQuickTry from '@/components/BlogQuickTry';
import BlogFeatureCard from '@/components/BlogFeatureCard';
import BlogStickyCta from '@/components/BlogStickyCta';
import { track, rememberBlog, demoLink } from '@/lib/track';
import { useVedicAuth } from '@/lib/VedicAuthContext';
import Footer from '@/components/landing/Footer';
import { getSupabase } from '@/lib/supabaseClient';
import { useLanguage } from '@/lib/LanguageContext';
import ReactMarkdown from 'react-markdown';
import { vedicNeevCrossLinkFor } from '@/lib/vedicNeevCrossLink';

// The Sainik School 2027 series is published on vedicneev.com only (the copy
// autopilot here was removed so each site keeps its own job). If a copied row
// ever exists, it is Markdown (headings,
// lists, links to the ₹99 pack), so they are rendered as Markdown, and their
// canonical URL is the vedicneev.com original so search engines don't see
// two competing copies.
const SAINIK_CATEGORY = 'Sainik School 2027';
const isSainik = (p) => Boolean(p && p.category === SAINIK_CATEGORY);
const canonicalFor = (p) => isSainik(p)
  ? `https://www.vedicneev.com/blog/${p.slug}`
  : `https://www.vedicmindai.in/blog/${p.slug}`;

const CATEGORY_COLORS = {
  'Vedic Maths': { bg: '#DBEAFE', color: '#1E40AF' },
  'Reasoning': { bg: '#EDE9FE', color: '#5B21B6' },
  'Aptitude': { bg: '#FEF3C7', color: '#92400E' },
  'Sainik School 2027': { bg: '#FEF3C7', color: '#9A3412' },
};

// Creates the meta tag if it doesn't already exist (index.html only ships
// the homepage's default set), otherwise updates it in place.
function setMetaTag(attr, key, content) {
  let tag = document.querySelector(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export default function BlogPostPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { t, language } = useLanguage();
  const { user } = useVedicAuth() || {};
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [comments, setComments] = useState([]);
  const [relatedPosts, setRelatedPosts] = useState([]);
  const [relatedLoading, setRelatedLoading] = useState(true);
  const [commentName, setCommentName] = useState('');
  const [commentText, setCommentText] = useState('');
  const [submittingComment, setSubmittingComment] = useState(false);
  const [commentSubmitted, setCommentSubmitted] = useState(false);
  const [shareMenuOpen, setShareMenuOpen] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const [commentFormOpen, setCommentFormOpen] = useState(false);

  useEffect(() => {
    (async () => {
      setLoading(true);
      setNotFound(false);
      setRelatedPosts([]);
      setRelatedLoading(true);
      try {
        const sb = await getSupabase();
        const { data } = await sb.from('blog_posts')
          .select('*').eq('slug', slug).eq('status', 'published').maybeSingle();
        if (!data) {
          setNotFound(true);
        } else {
          setPost(data);
          rememberBlog(data.slug);
          track('blog_view', { slug: data.slug, category: data.category, from_blog: data.slug });
          setLikeCount(data.likes || 0);
          setLiked(localStorage.getItem(`vedicmind_blog_liked_${data.id}`) === '1');

          sb.from('blog_comments').select('*')
            .eq('post_id', data.id).eq('status', 'approved')
            .order('created_at', { ascending: false })
            .then(({ data: c }) => setComments(c || []));

          // Related posts: same category, current post excluded. Same
          // subcategory ranked first (e.g. another Percentages article
          // before a general Aptitude one), then filled out with the
          // rest of the category, capped at 3.
          sb.from('blog_posts').select('id, title, slug, category, subcategory')
            .eq('status', 'published').eq('category', data.category).neq('id', data.id)
            .order('published_at', { ascending: false }).limit(20)
            .then(({ data: candidates }) => {
              if (!candidates) { setRelatedLoading(false); return; }
              const sameSubcat = candidates.filter(p => p.subcategory === data.subcategory);
              const rest = candidates.filter(p => p.subcategory !== data.subcategory);
              setRelatedPosts([...sameSubcat, ...rest].slice(0, 3));
              setRelatedLoading(false);
            });

          const pageTitle = `${data.title} — VedicMindAI`;
          const description = data.content.slice(0, 155);
          const canonicalUrl = canonicalFor(data);

          document.title = pageTitle;
          setMetaTag('name', 'description', description);
          setMetaTag('property', 'og:title', data.title);
          setMetaTag('property', 'og:description', description);
          setMetaTag('property', 'og:url', canonicalUrl);
          setMetaTag('property', 'og:type', 'article');
          setMetaTag('name', 'twitter:title', data.title);
          setMetaTag('name', 'twitter:description', description);

          let canonical = document.querySelector('link[rel="canonical"]');
          if (!canonical) {
            canonical = document.createElement('link');
            canonical.setAttribute('rel', 'canonical');
            document.head.appendChild(canonical);
          }
          canonical.setAttribute('href', canonicalUrl);

          // Article structured data — helps eligibility for rich results in
          // Google Search (byline, publish date, etc.)
          let ld = document.getElementById('blog-post-jsonld');
          if (!ld) {
            ld = document.createElement('script');
            ld.type = 'application/ld+json';
            ld.id = 'blog-post-jsonld';
            document.head.appendChild(ld);
          }
          ld.textContent = JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Article',
                headline: data.title,
                description: description,
                datePublished: data.published_at || data.created_at,
                author: { '@type': 'Organization', name: 'VedicMindAI' },
                publisher: {
                  '@type': 'Organization',
                  name: 'VedicMindAI',
                  logo: { '@type': 'ImageObject', url: 'https://www.vedicmindai.in/icons/icon-512.png' },
                },
                mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
              },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.vedicmindai.in' },
                  { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.vedicmindai.in/blog' },
                  { '@type': 'ListItem', position: 3, name: data.title, item: canonicalUrl },
                ],
              },
            ],
          });
        }
      } catch (e) {
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    })();
    window.scrollTo(0, 0);

    // Clean up the JSON-LD tag when navigating away, so it doesn't leak
    // stale article data onto some other page.
    return () => {
      const ld = document.getElementById('blog-post-jsonld');
      if (ld) ld.remove();
    };
  }, [slug]);

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', background: '#F0F4FF' }}>
        <LandingNavbar />
        <div aria-busy="true" aria-label={t('loadingText')} style={{ maxWidth: 720, margin: '0 auto', padding: '104px 16px 64px' }}>
          <div style={{ height: 22, width: 120, background: '#E0E7FF', borderRadius: 100, marginBottom: 20 }} />
          <div style={{ height: 34, width: '90%', background: '#E0E7FF', borderRadius: 8, marginBottom: 12 }} />
          <div style={{ height: 34, width: '65%', background: '#E0E7FF', borderRadius: 8, marginBottom: 36 }} />
          {[100, 96, 92, 98, 70].map((w, i) => (
            <div key={i} style={{ height: 14, width: `${w}%`, background: '#E8EDFB', borderRadius: 4, marginBottom: 14 }} />
          ))}
        </div>
      </div>
    );
  }

  if (notFound) {
    return (
      <div style={{ minHeight: '100vh', background: '#F0F4FF' }}>
        <LandingNavbar />
        <div style={{ textAlign: 'center', padding: '120px 16px' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
          <h1 className="font-heading" style={{ fontSize: 22, fontWeight: 700, color: '#0A1628', marginBottom: 12 }}>
            {t('blogNotFoundTitle')}
          </h1>
          <button onClick={() => navigate('/blog')} style={{
            marginTop: 8, padding: '10px 24px', background: '#0A1628', color: 'white',
            border: 'none', borderRadius: 10, fontFamily: 'var(--font-body)', fontWeight: 600, cursor: 'pointer',
          }}>
            {t('blogBackToBlog')}
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  const colors = CATEGORY_COLORS[post.category] || CATEGORY_COLORS['Vedic Maths'];
  // Hindi fields are optional -- most posts don't have a translation yet,
  // so fall back to English automatically whenever content_hi/title_hi
  // is empty rather than showing a blank page.
  const displayTitle = (language === 'hi' && post.title_hi) ? post.title_hi : post.title;
  const displayContent = (language === 'hi' && post.content_hi) ? post.content_hi : post.content;
  const paragraphs = displayContent.split(/\n\s*\n/).filter(p => p.trim());
  // One signup card part-way through the article, so a reader who is
  // convinced half-way down doesn't have to scroll to the very end.
  // Short posts (fewer than 6 paragraphs) only get the end-of-post card.
  const midCtaAfter = paragraphs.length >= 6 ? Math.floor(paragraphs.length / 2) : -1;

  async function handleLike() {
    if (liked) return; // one like per browser per post, enforced client-side via localStorage
    setLiked(true);
    setLikeCount((c) => c + 1);
    localStorage.setItem(`vedicmind_blog_liked_${post.id}`, '1');
    try {
      const sb = await getSupabase();
      await sb.rpc('increment_blog_likes', { post_slug: post.slug });
    } catch (e) {
      console.warn('Like failed to save (non-critical):', e);
    }
  }

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareText = `${displayTitle} — VedicMindAI`;

  async function handleNativeShare() {
    // Web Share API pops up the phone's real OS share sheet -- every app
    // installed (WhatsApp, Instagram DM, Telegram, Email, etc.), not just
    // the handful we can build explicit buttons for. Falls back to our own
    // menu on desktop browsers that don't support it.
    if (navigator.share) {
      try {
        await navigator.share({ title: shareText, url: shareUrl });
      } catch (e) {
        // User cancelled the share sheet -- not an error, do nothing.
      }
    } else {
      setShareMenuOpen((v) => !v);
    }
  }

  function handleCopyLink() {
    navigator.clipboard.writeText(shareUrl).then(() => {
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    });
  }

  async function handleCommentSubmit(e) {
    e.preventDefault();
    if (!commentName.trim() || !commentText.trim()) return;
    setSubmittingComment(true);
    try {
      const sb = await getSupabase();
      const { error } = await sb.from('blog_comments').insert({
        post_id: post.id,
        name: commentName.trim().slice(0, 80),
        comment: commentText.trim().slice(0, 2000),
        status: 'pending',
      });
      if (error) throw error;
      setCommentSubmitted(true);
      setCommentName('');
      setCommentText('');
    } catch (e) {
      console.warn('Comment submit failed:', e);
    } finally {
      setSubmittingComment(false);
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: '#F0F4FF' }}>
      <LandingNavbar />
      <main style={{ maxWidth: 720, margin: '0 auto', padding: '96px 20px 60px' }}>
        <Link to="/blog" style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: '#3B82F6', textDecoration: 'none' }}>
          {t('blogBackToBlog')}
        </Link>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <div style={{ marginTop: 20, marginBottom: 16 }}>
            <span style={{
              display: 'inline-block', background: colors.bg, color: colors.color,
              borderRadius: 100, padding: '4px 14px', fontSize: 12, fontWeight: 700,
              fontFamily: 'var(--font-body)',
            }}>
              {post.category}{post.subcategory ? ` · ${post.subcategory}` : ''}
            </span>
          </div>

          <h1 className="font-heading" style={{ fontSize: 'clamp(26px,5vw,36px)', fontWeight: 700, color: '#0A1628', marginBottom: 12, lineHeight: 1.3 }}>
            {displayTitle}
          </h1>

          {post.target_audience && (
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: '#9CA3AF', marginBottom: 32 }}>
              {t('blogForAudience')}: {post.target_audience}
            </p>
          )}

          {isSainik(post) ? (
          <div className="sainik-md" style={{ fontFamily: 'var(--font-body)', fontSize: 16, color: '#1F2937', lineHeight: 1.8 }}>
            <ReactMarkdown
              components={{
                h2: (props) => <h2 style={{ fontSize: 22, fontWeight: 700, color: '#0A1628', margin: '28px 0 12px' }} {...props} />,
                h3: (props) => <h3 style={{ fontSize: 18, fontWeight: 700, color: '#0A1628', margin: '22px 0 10px' }} {...props} />,
                p: (props) => <p style={{ marginBottom: 20 }} {...props} />,
                ul: (props) => <ul style={{ margin: '0 0 20px', paddingLeft: 22, listStyle: 'disc' }} {...props} />,
                ol: (props) => <ol style={{ margin: '0 0 20px', paddingLeft: 22, listStyle: 'decimal' }} {...props} />,
                li: (props) => <li style={{ marginBottom: 6 }} {...props} />,
                a: ({ href, children }) => (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener"
                    onClick={() => track('blog_cta_click', { cta: href && href.includes('sainik-99') ? 'sainik_99_pack' : 'sainik_link', slug: post.slug })}
                    style={{ color: '#EA580C', fontWeight: 600, textDecoration: 'underline' }}
                  >
                    {children}
                  </a>
                ),
              }}
            >
              {displayContent}
            </ReactMarkdown>
          </div>
          ) : (
          <div style={{ fontFamily: 'var(--font-body)', fontSize: 16, color: '#1F2937', lineHeight: 1.8 }}>
            {paragraphs.map((para, i) => (
              <React.Fragment key={i}>
                <p style={{ marginBottom: 20 }}>{para.trim()}</p>
                {i === 0 && paragraphs.length >= 3 && <BlogQuickTry language={language} post={post} />}
                {i === midCtaAfter - 1 && (
                  <aside style={{
                    margin: '8px 0 28px', padding: '20px 22px', borderRadius: 16,
                    background: 'linear-gradient(135deg, #0A1628 0%, #1E3A8A 100%)', color: 'white',
                  }}>
                    <div style={{ fontFamily: 'var(--font-heading)', fontSize: 18, fontWeight: 700, marginBottom: 6 }}>
                      {t('blogMidCtaTitle')}
                    </div>
                    <p style={{ fontSize: 14, lineHeight: 1.6, color: 'rgba(255,255,255,0.8)', margin: '0 0 14px' }}>
                      {t('blogMidCtaText')}
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
                      <Link
                        to={user ? '/learn' : demoLink(post.category)}
                        onClick={() => track('blog_cta_click', { cta: 'mid_card_demo', slug: post.slug, category: post.category })}
                        style={{
                          display: 'inline-block', padding: '10px 22px', borderRadius: 10,
                          background: '#F97316', color: 'white', fontWeight: 700, fontSize: 14, textDecoration: 'none',
                        }}
                      >
                        {t('blogMidCtaTryBtn')}
                      </Link>
                      {!user && (
                        <Link
                          to="/auth?mode=signup"
                          onClick={() => track('blog_cta_click', { cta: 'mid_card_signup', slug: post.slug })}
                          style={{ color: 'rgba(255,255,255,0.85)', fontSize: 14, fontWeight: 600, textDecoration: 'underline' }}
                        >
                          {t('blogMidCtaSignupLink')}
                        </Link>
                      )}
                    </div>
                  </aside>
                )}
              </React.Fragment>
            ))}
          </div>
          )}

          <BlogFeatureCard post={post} />

          {vedicNeevCrossLinkFor(post, language) && (
            <aside style={{ margin: '4px 0 20px', padding: '12px 16px', borderRadius: 12, border: '1px solid #FED7AA', background: '#FFF7ED' }}>
              <p style={{ margin: 0, fontSize: 12, fontWeight: 700, letterSpacing: 0.5, textTransform: 'uppercase', color: '#9A3412' }}>
                {language === 'hi' ? 'इस पर और' : 'More on this'}
              </p>
              <a
                href={vedicNeevCrossLinkFor(post, language).href}
                target="_blank"
                rel="noopener"
                onClick={() => track('blog_cta_click', { cta: 'vedicneev_more_on_this', slug: post.slug, category: post.category })}
                style={{ display: 'block', marginTop: 4, fontSize: 15, fontWeight: 600, color: '#EA580C', textDecoration: 'underline' }}
              >
                {vedicNeevCrossLinkFor(post, language).label}
              </a>
            </aside>
          )}

          <div style={{ marginTop: 8, marginBottom: 8, display: 'flex', gap: 10, flexWrap: 'wrap', position: 'relative' }}>
            <button
              onClick={handleLike}
              disabled={liked}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                padding: '8px 18px', borderRadius: 100,
                background: liked ? '#EEF2FF' : 'white',
                border: `1px solid ${liked ? '#6366F1' : '#E5E7EB'}`,
                color: liked ? '#4338CA' : '#374151',
                fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 600,
                cursor: liked ? 'default' : 'pointer',
              }}
            >
              <span>{liked ? '👍' : '🤍'}</span>
              {liked ? t('blogLikedBtn') : t('blogLikeBtn')}
              {likeCount > 0 && <span style={{ opacity: 0.7 }}>· {likeCount}</span>}
            </button>

            <button
              onClick={handleNativeShare}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                padding: '8px 18px', borderRadius: 100,
                background: 'white', border: '1px solid #E5E7EB', color: '#374151',
                fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              <span>📤</span>{t('blogShareBtn')}
            </button>

            {shareMenuOpen && (
              <>
                <div
                  onClick={() => setShareMenuOpen(false)}
                  style={{ position: 'fixed', inset: 0, zIndex: 40 }}
                />
                <div style={{
                  position: 'absolute', top: '110%', left: 0, zIndex: 50,
                  background: 'white', borderRadius: 12, border: '1px solid #E5E7EB',
                  boxShadow: '0 8px 24px rgba(10,22,40,0.12)', padding: 8, minWidth: 220,
                }}>
                  {[
                    { label: t('blogShareWhatsapp'), icon: '💬', href: `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}` },
                    { label: t('blogShareFacebook'), icon: '📘', href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}` },
                    { label: t('blogShareTwitter'), icon: '𝕏', href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}` },
                    { label: t('blogShareLinkedin'), icon: '💼', href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}` },
                  ].map((opt) => (
                    <a
                      key={opt.label} href={opt.href} target="_blank" rel="noopener noreferrer"
                      onClick={() => setShareMenuOpen(false)}
                      style={{
                        display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px',
                        borderRadius: 8, textDecoration: 'none', color: '#374151',
                        fontFamily: 'var(--font-body)', fontSize: 14,
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.background = '#F9FAFB'}
                      onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                    >
                      <span style={{ fontSize: 16 }}>{opt.icon}</span>{opt.label}
                    </a>
                  ))}
                  {/* Instagram has no web link-share intent -- copy-link is the standard workaround every site uses */}
                  <button
                    onClick={() => { handleCopyLink(); setShareMenuOpen(false); }}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px',
                      borderRadius: 8, border: 'none', background: 'transparent', width: '100%', textAlign: 'left',
                      color: '#374151', fontFamily: 'var(--font-body)', fontSize: 14, cursor: 'pointer',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = '#F9FAFB'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                  >
                    <span style={{ fontSize: 16 }}>📸</span>{t('blogShareInstagram')}
                  </button>
                  <button
                    onClick={() => { handleCopyLink(); setShareMenuOpen(false); }}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px',
                      borderRadius: 8, border: 'none', background: 'transparent', width: '100%', textAlign: 'left',
                      color: '#374151', fontFamily: 'var(--font-body)', fontSize: 14, cursor: 'pointer',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = '#F9FAFB'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                  >
                    <span style={{ fontSize: 16 }}>🔗</span>{t('blogCopyLink')}
                  </button>
                </div>
              </>
            )}

            {linkCopied && (
              <span style={{ alignSelf: 'center', fontSize: 13, color: '#059669', fontFamily: 'var(--font-body)', fontWeight: 600 }}>
                {t('blogLinkCopied')}
              </span>
            )}
          </div>

          <div style={{ marginTop: 48, paddingTop: 24, borderTop: '1px solid #F0F4FF', textAlign: 'center' }}>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 15, color: '#4B5563', marginBottom: 16 }}>
              {t('blogCtaText')}
            </p>
            <button onClick={() => { track('blog_cta_click', { cta: 'end_signup', slug: post.slug }); navigate(user ? '/learn' : '/auth?mode=signup'); }} style={{
              padding: '12px 32px', background: '#F97316', color: 'white', border: 'none',
              borderRadius: 12, fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 15, cursor: 'pointer',
            }}>
              {t('blogCtaBtn')}
            </button>
          </div>

          {/* Parents: free printable Paper 1 in exchange for a WhatsApp number */}
          <div style={{ marginTop: 24, background: '#FFF4EA', border: '1px solid #FED7AA', borderRadius: 14, padding: '16px 18px', display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: 220 }}>
              <div style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 15, color: '#0A1628', marginBottom: 2 }}>{t('blogParentPaperTitle')}</div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: '#4B5563' }}>{t('blogParentPaperText')}</div>
            </div>
            <button onClick={() => { track('blog_cta_click', { cta: 'parent_paper', slug: post.slug }); navigate('/free-paper?from=blog'); }} style={{
              padding: '10px 18px', background: '#E8751A', color: 'white', border: 'none', borderRadius: 10,
              fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 14, cursor: 'pointer',
            }}>
              {t('blogParentPaperBtn')}
            </button>
          </div>

          {relatedLoading && (
            <div style={{ marginTop: 40, paddingTop: 32, borderTop: '1px solid #F0F4FF' }}>
              <div style={{ height: 24, width: 160, background: '#F0F4FF', borderRadius: 6, marginBottom: 20 }} />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
                {[0, 1, 2].map((i) => (
                  <div key={i} style={{ background: '#F9FAFB', borderRadius: 14, padding: 18, height: 84, border: '1px solid rgba(30,64,175,0.06)' }}>
                    <div style={{ height: 16, width: 70, background: '#EEF2FF', borderRadius: 100, marginBottom: 10 }} />
                    <div style={{ height: 14, width: '85%', background: '#EEF2FF', borderRadius: 4, marginBottom: 6 }} />
                    <div style={{ height: 14, width: '60%', background: '#EEF2FF', borderRadius: 4 }} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {!relatedLoading && relatedPosts.length > 0 && (
            <div style={{ marginTop: 40, paddingTop: 32, borderTop: '1px solid #F0F4FF' }}>
              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 20, fontWeight: 700, color: '#0A1628', marginBottom: 20 }}>
                {t('blogRelatedTitle')}
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
                {relatedPosts.map((rp) => {
                  const rpColors = CATEGORY_COLORS[rp.category] || CATEGORY_COLORS['Vedic Maths'];
                  return (
                    <Link key={rp.id} to={`/blog/${rp.slug}`} style={{ textDecoration: 'none' }}>
                      <div style={{
                        background: 'white', borderRadius: 14, padding: 18, height: '100%',
                        border: '1px solid rgba(30,64,175,0.1)', boxShadow: '0 2px 10px rgba(10,22,40,0.04)',
                      }}>
                        <span style={{
                          display: 'inline-block', background: rpColors.bg, color: rpColors.color,
                          borderRadius: 100, padding: '3px 10px', fontSize: 10, fontWeight: 700,
                          fontFamily: 'var(--font-body)', marginBottom: 8,
                        }}>
                          {rp.category}
                        </span>
                        <div style={{ fontFamily: 'var(--font-heading)', fontSize: 15, fontWeight: 700, color: '#0A1628', lineHeight: 1.4 }}>
                          {rp.title}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          <div style={{ marginTop: 40, paddingTop: 32, borderTop: '1px solid #F0F4FF' }}>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 20, fontWeight: 700, color: '#0A1628', marginBottom: 20 }}>
              {t('blogCommentsTitle')} {comments.length > 0 && `(${comments.length})`}
            </h2>

            {!commentSubmitted && comments.length === 0 && !commentFormOpen ? (
              <button
                type="button"
                onClick={() => setCommentFormOpen(true)}
                style={{
                  padding: '10px 20px', borderRadius: 10, border: '1px solid #E5E7EB', background: 'white',
                  color: '#0A1628', fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 14, cursor: 'pointer',
                }}
              >
                {t('blogCommentOpen')}
              </button>
            ) : commentSubmitted ? (
              <div style={{ padding: 16, borderRadius: 12, background: '#ECFDF5', border: '1px solid #A7F3D0', color: '#065F46', fontFamily: 'var(--font-body)', fontSize: 14, marginBottom: 24 }}>
                {t('blogCommentPendingMsg')}
              </div>
            ) : (
              <form onSubmit={handleCommentSubmit} style={{ marginBottom: 32 }}>
                <input
                  value={commentName}
                  onChange={(e) => setCommentName(e.target.value)}
                  placeholder={t('blogCommentNamePlaceholder')}
                  maxLength={80}
                  style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '1px solid #E5E7EB', fontFamily: 'var(--font-body)', fontSize: 14, marginBottom: 10, boxSizing: 'border-box', color: '#0A1628', background: 'white' }}
                />
                <textarea
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder={t('blogCommentTextPlaceholder')}
                  maxLength={2000}
                  style={{ width: '100%', minHeight: 90, padding: '10px 14px', borderRadius: 10, border: '1px solid #E5E7EB', fontFamily: 'var(--font-body)', fontSize: 14, resize: 'vertical', boxSizing: 'border-box', marginBottom: 10, color: '#0A1628', background: 'white' }}
                />
                <button
                  type="submit"
                  disabled={submittingComment || !commentName.trim() || !commentText.trim()}
                  style={{
                    padding: '10px 24px', borderRadius: 10, border: 'none',
                    background: (!commentName.trim() || !commentText.trim()) ? '#D1D5DB' : '#0A1628',
                    color: 'white', fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 14,
                    cursor: (submittingComment || !commentName.trim() || !commentText.trim()) ? 'not-allowed' : 'pointer',
                  }}
                >
                  {submittingComment ? t('blogCommentSubmitting') : t('blogCommentSubmit')}
                </button>
              </form>
            )}

            {comments.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {comments.map((c) => (
                  <div key={c.id} style={{ padding: 16, borderRadius: 12, background: 'white', border: '1px solid #F0F4FF' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                      <span style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 14, color: '#0A1628' }}>{c.name}</span>
                      <span style={{ fontFamily: 'var(--font-body)', fontSize: 12, color: '#9CA3AF' }}>
                        {new Date(c.created_at).toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </span>
                    </div>
                    <p style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: '#374151', margin: 0, lineHeight: 1.6 }}>{c.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </main>
      <div aria-hidden="true" style={{ height: 72 }} />
      <BlogStickyCta post={post} language={language} user={user} />
      <Footer />
    </div>
  );
}
