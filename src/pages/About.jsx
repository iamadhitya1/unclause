const products = [
  { name: 'DataPulse', url: 'https://datapulse-rwl.vercel.app/' },
  { name: 'Rewrite OS', url: 'https://rewriteos-rwl.vercel.app/' },
  { name: 'FocusVision', url: 'https://focusvision-rwl.vercel.app/' },
];

const tags = ['RAG Systems', 'Autonomous AI Agents', 'Python', 'Java', 'C++', 'Tech Scriptwriting'];

export default function About() {
  return (
    <main style={{ maxWidth: 720, margin: '0 auto', padding: '2.5rem 1rem 4rem' }}>

      {/* Rewrite Labs */}
      <section style={{
        background: 'var(--uc-surface)',
        border: '1px solid var(--uc-border)',
        borderRadius: 16, padding: '2rem', marginBottom: '1rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: '1.25rem' }}>
          <div style={{
            width: 40, height: 40, borderRadius: 10, flexShrink: 0,
            background: 'var(--uc-gold-10)', border: '1px solid var(--uc-gold-20)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
              stroke="var(--uc-gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
            </svg>
          </div>
          <h1 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--uc-text)', letterSpacing: '-0.02em', margin: 0 }}>
            Rewrite Labs
          </h1>
        </div>
        <p style={{ color: 'var(--uc-muted)', lineHeight: 1.75, fontSize: '0.9rem', marginBottom: '1.5rem' }}>
          Rewrite Labs is an AI-focused product studio building practical,
          intelligent tools for everyday problems. Founded with a belief that
          technology should simplify life — not complicate it — Rewrite Labs
          ships products at the intersection of AI, productivity, and
          accessibility. Unclause is one of many tools built under this vision.
        </p>
        <div style={{ borderTop: '1px solid var(--uc-border)', paddingTop: '1.25rem' }}>
          <p style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--uc-muted)', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Other products
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {products.map(({ name, url }) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 6,
                  padding: '7px 14px', borderRadius: 10,
                  background: 'var(--uc-surface2)', border: '1px solid var(--uc-border-hi)',
                  color: 'var(--uc-text)', fontSize: '0.85rem', fontWeight: 500,
                  textDecoration: 'none', transition: 'border-color 0.15s',
                }}
              >
                {name}
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none"
                  stroke="var(--uc-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="7" y1="17" x2="17" y2="7"/>
                  <polyline points="7 7 17 7 17 17"/>
                </svg>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* M. Adhitya */}
      <section style={{
        background: 'var(--uc-surface)',
        border: '1px solid var(--uc-border)',
        borderRadius: 16, padding: '2rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: '1.25rem' }}>
          <div style={{
            width: 40, height: 40, borderRadius: 10, flexShrink: 0,
            background: 'var(--uc-gold-10)', border: '1px solid var(--uc-gold-20)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
              stroke="var(--uc-gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
          </div>
          <div>
            <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--uc-text)', letterSpacing: '-0.02em', margin: 0 }}>
              M. Adhitya
            </h2>
            <p style={{ fontSize: '0.8rem', color: 'var(--uc-gold)', margin: '2px 0 0' }}>
              AI Specialist &amp; Tech Scriptwriter
            </p>
          </div>
        </div>
        <p style={{ color: 'var(--uc-muted)', lineHeight: 1.75, fontSize: '0.9rem', marginBottom: '1.25rem' }}>
          M. Adhitya is an AI Specialist &amp; Tech Scriptwriter and the founder
          of Rewrite Labs. He specializes in RAG systems and autonomous AI
          agents, with hands-on experience in Python, Java, and C++. He is also
          the author of <em style={{ color: 'var(--uc-text)' }}>The Rewrite</em> — a
          life-improvement manual written for a general audience. Through
          Rewrite Labs, Adhitya builds AI-powered products that are practical,
          accessible, and built for real-world use.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {tags.map((tag) => (
            <span
              key={tag}
              style={{
                background: 'var(--uc-surface2)', border: '1px solid var(--uc-border)',
                color: 'var(--uc-muted)', fontSize: '0.78rem',
                borderRadius: 99, padding: '4px 12px',
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </section>

      <p style={{ textAlign: 'center', color: 'var(--uc-muted)', fontSize: '0.8rem', marginTop: '2rem' }}>
        Unclause is a product of Rewrite Labs · Built by M. Adhitya
      </p>
    </main>
  );
}
