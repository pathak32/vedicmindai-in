import { useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';

// /ref/:code — saves referral code to localStorage and redirects.
// Default target is /demo: the visitor tries 3 questions before signing up,
// a much stronger start than the homepage cold.
// Partner links (from /partners) add ?to=free-paper, so parents a school or
// tutor sends land on the free Paper 1 page with the partner's code saved.
const TARGETS = { 'free-paper': '/free-paper?from=partner', demo: '/demo' };

export default function ReferralLandingPage() {
  const { code } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (code) {
      localStorage.setItem('vedicmind_ref', code.toUpperCase());
    }
    navigate(TARGETS[params.get('to')] || '/demo', { replace: true });
  }, [code]);

  return null;
}
