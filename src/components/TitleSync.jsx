import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Keeps the browser tab title in step with the page. Before this, every
// page after the first showed the homepage's old "VedicMind — ..." title
// (the per-page titles were only sent to Google by middleware.js, never
// set in the app). Titles here mirror STATIC_META in middleware.js; keep
// the two in step when one changes.
//
// The blog list and blog posts set their own titles, and a page that sets
// document.title itself still wins, because its effect runs after this one.
const HOME_TITLE = 'VedicMindAI — Vedic Maths Tricks for Class 4 to 10, Practised Daily';

const TITLES = {
  '/': HOME_TITLE,
  '/pricing': 'Vedic Maths App Pricing — Free Plan + ₹499/mo | VedicMindAI',
  '/curriculum': 'Vedic Maths Curriculum — 50 Lessons for Class 1–12 & JEE/SSC | VedicMindAI',
  '/reviews': 'Reviews — VedicMindAI | What Students and Parents Say',
  '/collaborate': 'School & Educator Partnerships — VedicMindAI | Vedic Maths for Schools',
  '/screenless': 'Screenless Vedic Maths Learning — Practice Without a Screen | VedicMindAI',
  '/terms': 'Terms & Conditions — VedicMindAI',
  '/terms-of-service': 'Terms & Conditions — VedicMindAI',
  '/privacy': 'Privacy Policy — VedicMindAI',
  '/privacy-policy': 'Privacy Policy — VedicMindAI',
  '/demo': 'Free Vedic Maths Demo — No Signup | VedicMindAI',
  '/tools/vedic-square-calculator': 'Free Vedic Square Calculator — Square Any Number in Seconds | VedicMindAI',
  '/tools/speed-math-test': 'Free Online Speed Maths Test — Vedic Maths + Reasoning + Aptitude | VedicMindAI',
  '/tools': 'Free Vedic Maths Tools — Step-by-Step Calculators | VedicMindAI',
  '/tools/square-numbers-ending-in-5': 'Square Any Number Ending in 5 — Free Vedic Maths Checker | VedicMindAI',
  '/tools/multiply-by-11': 'Multiply Any Number by 11 — Free Vedic Maths Trick Calculator | VedicMindAI',
  '/tools/nikhilam-multiplication': 'Multiply Numbers Near 100 or 1000 — Free Nikhilam Calculator | VedicMindAI',
  '/tools/digit-sum-checker': 'Check a Maths Answer with Digit Sums — Free Navasesh Checker | VedicMindAI',
  '/sat-math-tricks': 'Vedic Maths for SAT — Master No-Calculator Section | VedicMindAI',
  '/for-schools': 'VedicMindAI for Schools — Vedic Maths Lab for CBSE, ICSE & Olympiad',
  '/about': 'About VedicMindAI — Built by Hitesh Pathak | Founder Story',
  '/vedic-science': 'Vedic Science — Ancient Physics, Chemistry & Biology | VedicMindAI',
  '/life-skills': 'Life Skills — VedicMindAI',
  '/auth': 'Sign in or start free — VedicMindAI',
  '/dashboard': 'Dashboard — VedicMindAI',
};

const SELF_TITLED_PREFIXES = ['/blog'];

export default function TitleSync() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
    if (SELF_TITLED_PREFIXES.some(p => path === p || path.startsWith(p + '/'))) return;
    document.title = TITLES[path] || 'VedicMindAI';
  }, [pathname]);

  return null;
}
