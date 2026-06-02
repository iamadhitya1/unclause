import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SignedIn, SignedOut, UserButton, SignInButton } from '@clerk/clerk-react';
import { usePro } from '../hooks/usePro';
import PricingModal from './PricingModal';

const links = [
  { to: '/',           label: 'Home' },
  { to: '/app',        label: 'Analyze' },
  { to: '/how-to-use', label: 'How it Works' },
  { to: '/about',      label: 'About' },
  { to: '/legal',      label: 'Legal' },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const { isPro, loading, activatePro } = usePro();
  const [showPricing, setShowPricing] = useState(false);

  return (
    <>
    <nav style={{
      position: 'sticky', top: 0, zIndex: 50,
      borderBottom: '1px solid var(--uc-border)',
      background: 'rgba(11,11,13,0.92)',
      backdropFilter: 'blur(14px)',
      WebkitBackdropFilter: 'blur(14px)',
    }}>
      <div className="max-w-5xl mx-auto px-4 flex items-center justify-between" style={{ height: 56 }}>

        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <div style={{
            width: 30, height: 30, borderRadius: 8,
            background: 'var(--uc-gold-10)',
            border: '1px solid var(--uc-gold-20)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
              stroke="var(--uc-gold)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
          </div>
          <span style={{ fontWeight: 700, fontSize: '1.05rem', letterSpacing: '-0.01em', color: 'var(--uc-text)' }}>
            Un<span style={{ color: 'var(--uc-gold)' }}>clause</span>
          </span>
        </Link>

        {/* Nav links + auth */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          {links.map(({ to, label }) => {
            const active = pathname === to;
            return (
              <Link key={to} to={to} style={{
                padding: '5px 12px', borderRadius: 8,
                fontSize: '0.8rem', fontWeight: 500,
                textDecoration: 'none',
                color:      active ? 'var(--uc-gold)' : 'var(--uc-muted)',
                background: active ? 'var(--uc-gold-10)' : 'transparent',
                border:     active ? '1px solid var(--uc-gold-20)' : '1px solid transparent',
                transition: 'all 0.15s',
              }}>
                {label}
              </Link>
            );
          })}

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginLeft: 8 }}>
            <SignedIn>
              {!isPro && !loading && (
                <button onClick={() => setShowPricing(true)} style={{
                  padding: '5px 14px', borderRadius: 8,
                  fontSize: '0.8rem', fontWeight: 600,
                  background: 'var(--uc-gold)',
                  border: 'none',
                  color: '#0b0b0d', cursor: 'pointer',
                  transition: 'opacity 0.15s',
                }}>
                  Upgrade to Pro
                </button>
              )}
              <UserButton afterSignOutUrl="/" />
            </SignedIn>
            <SignedOut>
              <SignInButton mode="modal">
                <button style={{
                  padding: '5px 14px', borderRadius: 8,
                  fontSize: '0.8rem', fontWeight: 600,
                  background: 'var(--uc-gold-10)',
                  border: '1px solid var(--uc-gold-20)',
                  color: 'var(--uc-gold)', cursor: 'pointer',
                  transition: 'all 0.15s',
                }}>
                  Sign In
                </button>
              </SignInButton>
            </SignedOut>
          </div>
        </div>

      </div>
    </nav>

    {showPricing && (
      <PricingModal
        onClose={() => setShowPricing(false)}
        onUpgrade={(subId) => { activatePro(subId); setShowPricing(false); }}
      />
    )}
  </>
  );
}
