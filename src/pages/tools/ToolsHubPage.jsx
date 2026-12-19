import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import LandingNavbar from '@/components/landing/LandingNavbar';
import Footer from '@/components/landing/Footer';
import { useCanonical } from '@/lib/useCanonical';
import { TOOLS, NAVY } from '@/components/tools/ToolLayout';

export default function ToolsHubPage() {
  useCanonical('/tools');
  return (
    <div style={{ minHeight: '100vh', background: '#F0F4FF' }}>
      <LandingNavbar />
      <main style={{ maxWidth: 900, margin: '0 auto', padding: '96px 16px 60px' }}>
        <h1 className="font-heading" style={{ fontSize: 'clamp(28px,5vw,40px)', fontWeight: 700, color: NAVY, marginBottom: 8 }}>Free Vedic Maths Tools</h1>
        <p style={{ fontSize: 16, color: '#4B5563', marginBottom: 28 }}>Type a number, see the trick worked out step by step. No signup needed.</p>
        <div style={{ display: 'grid', gap: 14, gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
          {TOOLS.map((t) => (
            <Link key={t.path} to={t.path} style={{ textDecoration: 'none', background: 'white', border: '1px solid #E5E7EB', borderRadius: 16, padding: 18, display: 'block' }}>
              <div style={{ fontWeight: 700, fontSize: 17, color: NAVY, marginBottom: 6 }}>{t.name}</div>
              <div style={{ fontSize: 14, color: '#4B5563', marginBottom: 10 }}>{t.blurb}</div>
              <span style={{ fontSize: 14, color: '#1E40AF', display: 'inline-flex', alignItems: 'center', gap: 4 }}>Open <ArrowRight size={14} /></span>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
