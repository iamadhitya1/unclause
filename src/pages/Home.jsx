import { Link } from 'react-router-dom';

const features = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
        stroke="var(--uc-gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
        <line x1="16" y1="13" x2="8" y2="13"/>
        <line x1="16" y1="17" x2="8" y2="17"/>
        <polyline points="10 9 9 9 8 9"/>
      </svg>
    ),
    title: 'Plain English Summary',
    desc:  'Understand any legal document in minutes — no law degree required.',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
        stroke="var(--uc-gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        <line x1="12" y1="8" x2="12" y2="12"/>
        <line x1="12" y1="16" x2="12.01" y2="16"/>
      </svg>
    ),
    title: 'Risky Clause Detection',
    desc:  'Flags unusual, one-sided, or potentially harmful clauses — rated HIGH, MEDIUM, or LOW.',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
        stroke="var(--uc-gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      </svg>
    ),
    title: 'Ask Anything',
    desc:  'Chat with your document — ask specific questions and get direct answers.',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
        stroke="var(--uc-gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
      </svg>
    ),
    title: 'No Document Storage',
    desc:  'Your document is analyzed through a secure pipeline and never saved — nothing is stored after your session ends.',
  },
];

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-4 text-center" style={{ paddingTop: '5rem', paddingBottom: '4rem' }}>

        {/* Badge */}
        <div className="uc-in inline-flex items-center gap-2 mb-6" style={{
          background: 'var(--uc-gold-10)',
          border: '1px solid var(--uc-gold-20)',
          borderRadius: 99, padding: '5px 14px',
          fontSize: '0.78rem', color: 'var(--uc-gold)', fontWeight: 500,
        }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--uc-gold)', display: 'inline-block' }} />
          Supports PDF &amp; DOCX · Works in your browser
        </div>

        <h1 className="uc-in-1" style={{
          fontSize: 'clamp(2.4rem, 6vw, 4rem)',
          fontWeight: 800,
          letterSpacing: '-0.03em',
          lineHeight: 1.1,
          marginBottom: '1.25rem',
          color: 'var(--uc-text)',
        }}>
          Legal documents,{' '}
          <span style={{ color: 'var(--uc-gold)' }}>finally clear.</span>
        </h1>

        <p className="uc-in-2" style={{
          fontSize: '1.05rem',
          color: 'var(--uc-muted)',
          maxWidth: 480,
          margin: '0 auto 2.5rem',
          lineHeight: 1.7,
        }}>
          Upload any contract, lease, or terms of service. Unclause breaks it
          down in plain English, flags risky clauses, and answers your questions
          — all without leaving your browser.
        </p>

        <div className="uc-in-3 flex items-center justify-center gap-3 flex-wrap">
          <Link to="/app" style={{
            padding: '11px 24px', borderRadius: 10,
            background: 'var(--uc-gold)', color: '#0b0b0d',
            fontWeight: 700, fontSize: '0.9rem',
            textDecoration: 'none',
            boxShadow: '0 4px 20px rgba(200,169,110,0.3)',
            transition: 'all 0.15s',
          }}>
            Analyze a Document →
          </Link>
          <Link to="/how-to-use" style={{
            padding: '11px 24px', borderRadius: 10,
            background: 'var(--uc-surface)',
            border: '1px solid var(--uc-border-hi)',
            color: 'var(--uc-text)',
            fontWeight: 500, fontSize: '0.9rem',
            textDecoration: 'none',
            transition: 'all 0.15s',
          }}>
            How it Works
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-4xl mx-auto px-4" style={{ paddingBottom: '4rem' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 12,
        }}>
          {features.map(({ icon, title, desc }) => (
            <div key={title} style={{
              background: 'var(--uc-surface)',
              border: '1px solid var(--uc-border)',
              borderRadius: 16, padding: '1.4rem',
              transition: 'border-color 0.2s',
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: 9,
                background: 'var(--uc-gold-10)',
                border: '1px solid var(--uc-gold-20)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '0.9rem',
              }}>
                {icon}
              </div>
              <p style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.4rem', color: 'var(--uc-text)' }}>
                {title}
              </p>
              <p style={{ fontSize: '0.82rem', color: 'var(--uc-muted)', lineHeight: 1.6 }}>
                {desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Privacy banner */}
      <section style={{ borderTop: '1px solid var(--uc-border)' }}>
        <div className="max-w-4xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ padding: '2.5rem 1rem' }}>
          <div>
            <p style={{ fontWeight: 600, marginBottom: 4, color: 'var(--uc-text)' }}>
              Your documents are never stored.
            </p>
            <p style={{ fontSize: '0.85rem', color: 'var(--uc-muted)', maxWidth: 420, lineHeight: 1.6 }}>
              Document text is processed through a secure AI pipeline for analysis
              and is never saved or reused afterward.
            </p>
          </div>
          <Link to="/app" style={{
            flexShrink: 0, padding: '9px 20px', borderRadius: 10,
            background: 'var(--uc-gold-10)',
            border: '1px solid var(--uc-gold-20)',
            color: 'var(--uc-gold)',
            fontWeight: 600, fontSize: '0.85rem',
            textDecoration: 'none', transition: 'all 0.15s',
          }}>
            Get Started →
          </Link>
        </div>
      </section>
    </main>
  );
}
