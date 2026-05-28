const steps = [
  {
    num: 1,
    title: 'Sign in',
    body: [
      'Click "Sign In" in the top right and create a free account using Google or email.',
      'Your account lets you access the app and keeps track of your plan.',
    ],
  },
  {
    num: 2,
    title: 'Upload your document',
    body: [
      'Go to the Analyze page, then click the upload area or drag and drop your file.',
      'Supported formats: PDF (.pdf) and Word documents (.docx).',
      'The file is parsed entirely in your browser — it never leaves your device.',
      'Very large documents are automatically trimmed to fit within the AI context window.',
    ],
  },
  {
    num: 3,
    title: 'Analyze',
    body: [
      'Click "Analyze Document" — no API key needed, it\'s all handled for you.',
      'The Summary tab shows a plain English overview of the document.',
      'The Risky Clauses tab highlights concerning sections, each rated HIGH / MEDIUM / LOW.',
      'HIGH = you should speak to a lawyer before signing.',
      'MEDIUM = worth understanding before agreeing.',
      'LOW = minor or fairly standard but worth noting.',
    ],
  },
  {
    num: 4,
    title: 'Ask questions',
    body: [
      'Switch to the "Ask a Question" tab.',
      'Type any question about the document in plain English.',
      'Examples: "Can I cancel this contract?", "What are the late fees?", "Who owns the intellectual property?"',
      'Free accounts get 2 questions per document. Upgrade to Pro for unlimited.',
    ],
  },
  {
    num: 5,
    title: 'Upgrade to Pro for full access',
    body: [
      'Free accounts see the first 2 risky clauses and get 2 Q&A questions per document.',
      'Unclause Pro unlocks every risky clause, unlimited questions, and copy-to-clipboard.',
      'Plans start at ₹199/month or ₹1,499/year — cancel anytime.',
      'Click "Upgrade to Pro" in the top navigation to get started.',
    ],
  },
];

const privacyPoints = [
  'Documents are parsed entirely in your browser using PDF.js and Mammoth.js.',
  'Only the extracted plain text is sent to our AI — and only when you click "Analyze".',
  'Your document is never stored on any server.',
  'Closing the tab removes all document data permanently.',
];

export default function HowToUse() {
  return (
    <main style={{ maxWidth: 720, margin: '0 auto', padding: '2.5rem 1rem 4rem' }}>
      <h1 style={{ fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--uc-text)', marginBottom: '0.4rem' }}>
        How to Use Unclause
      </h1>
      <p style={{ color: 'var(--uc-muted)', fontSize: '0.875rem', lineHeight: 1.7, marginBottom: '2.5rem' }}>
        Follow these steps to go from a confusing legal document to a clear understanding in under two minutes.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {steps.map(({ num, title, body }) => (
          <div key={num} style={{
            background: 'var(--uc-surface)',
            border: '1px solid var(--uc-border)',
            borderRadius: 16, padding: '1.5rem',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: '1rem' }}>
              <span style={{
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                width: 32, height: 32, borderRadius: '50%', flexShrink: 0,
                background: 'var(--uc-gold-10)', border: '1px solid var(--uc-gold-20)',
                color: 'var(--uc-gold)', fontSize: '0.8rem', fontWeight: 700,
              }}>
                {num}
              </span>
              <h2 style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--uc-text)', margin: 0 }}>{title}</h2>
            </div>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 8, margin: 0, padding: 0, listStyle: 'none' }}>
              {body.map((line, i) => (
                <li key={i} style={{ display: 'flex', gap: 10, fontSize: '0.875rem', lineHeight: 1.65, color: 'var(--uc-muted)' }}>
                  <span style={{ color: 'var(--uc-gold)', marginTop: 1, flexShrink: 0 }}>›</span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Privacy note */}
      <div style={{
        marginTop: '2rem',
        background: 'var(--uc-gold-10)',
        border: '1px solid var(--uc-gold-20)',
        borderRadius: 16, padding: '1.5rem',
      }}>
        <h2 style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--uc-text)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: 10 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
            stroke="var(--uc-gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
          Your privacy is protected
        </h2>
        <ul style={{ display: 'flex', flexDirection: 'column', gap: 8, margin: 0, padding: 0, listStyle: 'none' }}>
          {privacyPoints.map((line, i) => (
            <li key={i} style={{ display: 'flex', gap: 10, fontSize: '0.875rem', lineHeight: 1.65, color: 'var(--uc-muted)' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                stroke="var(--uc-gold)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                style={{ marginTop: 2, flexShrink: 0 }}>
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
