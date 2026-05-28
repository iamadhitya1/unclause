import { useState } from 'react';
import { useUser } from '@clerk/clerk-react';

const MONTHLY_PLAN = 'plan_Su2g4N2qmVv46T';
const YEARLY_PLAN = 'plan_Su2geDXjbwTM3h';
const RAZORPAY_KEY = 'rzp_live_Su2jLoq41gHXd0';

const FEATURES = [
  'Full risky clauses list — every clause flagged',
  'Unlimited Q&A questions per document',
  'Copy summary to clipboard',
];

function loadRazorpay() {
  return new Promise((resolve, reject) => {
    if (window.Razorpay) return resolve();
    const s = document.createElement('script');
    s.src = 'https://checkout.razorpay.com/v1/checkout.js';
    s.onload = resolve;
    s.onerror = () => reject(new Error('Could not load Razorpay. Check your connection.'));
    document.body.appendChild(s);
  });
}

export default function PricingModal({ onClose, onUpgrade }) {
  const { user } = useUser();
  const [plan, setPlan] = useState('yearly');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleUpgrade() {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/create-subscription', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planId: plan === 'monthly' ? MONTHLY_PLAN : YEARLY_PLAN }),
      });
      const { subscriptionId, error: apiErr } = await res.json();
      if (apiErr || !subscriptionId) throw new Error(apiErr || 'Could not start checkout');

      await loadRazorpay();

      const rzp = new window.Razorpay({
        key: RAZORPAY_KEY,
        subscription_id: subscriptionId,
        name: 'Unclause',
        description: plan === 'monthly' ? 'Pro Monthly' : 'Pro Yearly',
        prefill: {
          email: user?.emailAddresses?.[0]?.emailAddress || '',
          name: user?.fullName || '',
        },
        theme: { color: '#c9a84c' },
        handler: async ({ razorpay_payment_id, razorpay_subscription_id, razorpay_signature }) => {
          const v = await fetch('/api/verify-payment', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ razorpay_payment_id, razorpay_subscription_id, razorpay_signature }),
          });
          const vd = await v.json();
          if (vd.valid) {
            onUpgrade(vd.subscriptionId);
          } else {
            setError('Payment could not be verified. Please contact support.');
          }
        },
      });
      rzp.open();
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 1000,
      background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '1rem',
    }}>
      <div style={{
        background: 'var(--uc-surface)', border: '1px solid var(--uc-border)',
        borderRadius: 20, padding: '2rem', maxWidth: 420, width: '100%',
        position: 'relative',
      }}>
        <button onClick={onClose} style={{
          position: 'absolute', top: 16, right: 16,
          background: 'none', border: 'none', cursor: 'pointer',
          color: 'var(--uc-muted)', fontSize: '1.1rem', lineHeight: 1, padding: 4,
        }}>✕</button>

        <div style={{ marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--uc-text)', marginBottom: 4 }}>
            Upgrade to <span style={{ color: 'var(--uc-gold)' }}>Unclause Pro</span>
          </h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--uc-muted)' }}>
            See every risky clause. Ask unlimited questions.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8, marginBottom: '1.5rem' }}>
          {[
            { key: 'monthly', label: 'Monthly', price: '₹199', sub: 'per month' },
            { key: 'yearly',  label: 'Yearly',  price: '₹1,499', sub: 'per year · Save 37%' },
          ].map(({ key, label, price, sub }) => (
            <button key={key} onClick={() => setPlan(key)} style={{
              flex: 1, padding: '12px', borderRadius: 12, cursor: 'pointer',
              background: plan === key ? 'var(--uc-gold-10)' : 'var(--uc-surface2)',
              border: plan === key ? '1.5px solid var(--uc-gold-20)' : '1.5px solid var(--uc-border)',
              textAlign: 'center', transition: 'all 0.15s',
            }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 600, color: plan === key ? 'var(--uc-gold)' : 'var(--uc-muted)', marginBottom: 4 }}>{label}</div>
              <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--uc-text)' }}>{price}</div>
              <div style={{ fontSize: '0.72rem', color: 'var(--uc-muted)', marginTop: 2 }}>{sub}</div>
            </button>
          ))}
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          {FEATURES.map(f => (
            <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--uc-gold)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              <span style={{ fontSize: '0.85rem', color: 'var(--uc-text)' }}>{f}</span>
            </div>
          ))}
        </div>

        {error && (
          <div style={{ fontSize: '0.8rem', color: '#fca5a5', marginBottom: '1rem', padding: '8px 12px', background: 'rgba(220,38,38,0.08)', borderRadius: 8 }}>
            {error}
          </div>
        )}

        <button onClick={handleUpgrade} disabled={loading} style={{
          width: '100%', padding: '13px', borderRadius: 10, border: 'none',
          background: loading ? 'var(--uc-surface2)' : 'var(--uc-gold)',
          color: loading ? 'var(--uc-muted)' : '#0b0b0d',
          fontWeight: 700, fontSize: '0.95rem',
          cursor: loading ? 'not-allowed' : 'pointer',
          transition: 'all 0.15s',
        }}>
          {loading ? 'Loading…' : `Upgrade for ${plan === 'monthly' ? '₹199/mo' : '₹1,499/yr'}`}
        </button>

        <p style={{ textAlign: 'center', fontSize: '0.72rem', color: 'var(--uc-muted)', marginTop: '0.75rem' }}>
          Secure payment via Razorpay · Cancel anytime
        </p>
      </div>
    </div>
  );
}
