import { useState, useRef } from 'react';
import { extractTextFromPDF, extractTextFromDOCX, truncateText } from '../utils/parseDoc';
import { usePro } from '../hooks/usePro';
import PricingModal from '../components/PricingModal';

const RISK_STYLE = {
  HIGH:   { bg: 'rgba(220,38,38,0.08)',  border: 'rgba(220,38,38,0.35)',  color: '#fca5a5' },
  MEDIUM: { bg: 'rgba(217,119,6,0.08)',  border: 'rgba(217,119,6,0.35)',  color: '#fcd34d' },
  LOW:    { bg: 'rgba(22,163,74,0.08)',   border: 'rgba(22,163,74,0.35)',   color: '#86efac' },
};
const RISK_BADGE_STYLE = {
  HIGH:   { background: '#dc2626', color: '#fff' },
  MEDIUM: { background: '#d97706', color: '#000' },
  LOW:    { background: '#16a34a', color: '#fff' },
};

export default function AppPage() {
  const { isPro, activatePro } = usePro();
  const [showPricing, setShowPricing] = useState(false);
  const [docText, setDocText] = useState('');
  const [fileName, setFileName] = useState('');
  const [parsing, setParsing] = useState(false);
  const [ocrProgress, setOcrProgress] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [summary, setSummary] = useState('');
  const [risks, setRisks] = useState(null);
  const [activeTab, setActiveTab] = useState('summary');
  const [qaMessages, setQaMessages] = useState([]);
  const [qaInput, setQaInput] = useState('');
  const [qaLoading, setQaLoading] = useState(false);
  const [error, setError] = useState('');
  const fileRef = useRef();

  async function handleFile(file) {
    if (!file) return;
    const ext = file.name.split('.').pop().toLowerCase();
    if (!['pdf', 'docx'].includes(ext)) { setError('Only PDF and DOCX files are supported.'); return; }
    setError(''); setParsing(true); setOcrProgress(''); setDocText(''); setSummary(''); setRisks(null);
    setQaMessages([]); setFileName(file.name);
    try {
      const buffer = await file.arrayBuffer();
      const text = ext === 'pdf'
        ? await extractTextFromPDF(buffer, setOcrProgress)
        : await extractTextFromDOCX(buffer);
      if (!text.trim()) throw new Error('Could not extract text from this file. It may be a protected or corrupted PDF.');
      setDocText(truncateText(text));
    } catch (e) {
      setError(e.message || 'Failed to parse the document.'); setFileName('');
    } finally { setParsing(false); setOcrProgress(''); }
  }

  async function analyze() {
    if (!docText) { setError('Please upload a document first.'); return; }
    setError(''); setAnalyzing(true); setSummary(''); setRisks(null); setQaMessages([]);
    try {
      const [sumRes, rskRes] = await Promise.all([
        fetch('/api/analyze', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'summary', docText }) }),
        fetch('/api/analyze', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'risks', docText }) }),
      ]);
      const [sumData, rskData] = await Promise.all([sumRes.json(), rskRes.json()]);
      if (sumData.error) throw new Error(sumData.error);
      if (rskData.error) throw new Error(rskData.error);
      setSummary(sumData.text);
      try { const m = rskData.text.match(/\[[\s\S]*\]/); setRisks(m ? JSON.parse(m[0]) : []); } catch { setRisks([]); }
      setActiveTab('summary');
    } catch (e) {
      setError(e.message || 'Analysis failed. Please try again.');
    } finally { setAnalyzing(false); }
  }

  async function sendQuestion(e) {
    e.preventDefault();
    const q = qaInput.trim();
    if (!q || qaLoading) return;
    setQaInput('');
    setQaMessages((prev) => [...prev, { role: 'user', content: q }]);
    setQaLoading(true);
    try {
      const r = await fetch('/api/analyze', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'question', docText, question: q }) });
      const data = await r.json();
      if (data.error) throw new Error(data.error);
      setQaMessages((prev) => [...prev, { role: 'assistant', content: data.text }]);
    } catch (e) {
      setQaMessages((prev) => [...prev, { role: 'assistant', content: `Error: ${e.message}` }]);
    } finally { setQaLoading(false); }
  }

  const hasResults = summary || risks !== null;
  const visibleRisks = isPro ? (risks || []) : (risks || []).slice(0, 2);
  const hiddenCount = isPro ? 0 : Math.max(0, (risks?.length || 0) - 2);
  const userQaCount = qaMessages.filter(m => m.role === 'user').length;
  const qaBlocked = !isPro && userQaCount >= 2;

  const card = {
    background: 'var(--uc-surface)',
    border: '1px solid var(--uc-border)',
    borderRadius: 16,
    padding: '1.5rem',
    marginBottom: '1rem',
  };

  const inputStyle = {
    background: 'var(--uc-surface2)',
    border: '1px solid var(--uc-border-hi)',
    borderRadius: 10,
    padding: '10px 14px',
    color: 'var(--uc-text)',
    fontSize: '0.875rem',
    outline: 'none',
    width: '100%',
    boxSizing: 'border-box',
  };

  return (
    <main style={{ maxWidth: 720, margin: '0 auto', padding: '2.5rem 1rem 4rem' }}>
      <h1 style={{ fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--uc-text)', marginBottom: '0.4rem' }}>
        Analyze a Document
      </h1>
      <p style={{ color: 'var(--uc-muted)', fontSize: '0.875rem', marginBottom: '2rem' }}>
        Upload a document and get an instant plain-English breakdown.
      </p>

      {/* Step 1: Upload */}
      <div style={card}>
        <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--uc-text)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: 8 }}>
          <StepBadge n={1} /> Upload Document
        </p>
        <div
          onDrop={(e) => { e.preventDefault(); handleFile(e.dataTransfer.files[0]); }}
          onDragOver={(e) => e.preventDefault()}
          onClick={() => fileRef.current?.click()}
          style={{
            border: '2px dashed var(--uc-border-hi)',
            borderRadius: 14, padding: '3rem 2rem',
            textAlign: 'center', cursor: 'pointer',
            transition: 'border-color 0.2s',
          }}
          onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--uc-gold-20)'}
          onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--uc-border-hi)'}
        >
          <input ref={fileRef} type="file" accept=".pdf,.docx" style={{ display: 'none' }}
            onChange={(e) => handleFile(e.target.files[0])} />
          {parsing ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, color: 'var(--uc-muted)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Spinner /> <span style={{ fontSize: '0.875rem' }}>{ocrProgress || 'Parsing…'}</span>
              </div>
              {ocrProgress && <p style={{ fontSize: '0.78rem', color: 'var(--uc-muted)' }}>Scanned PDF detected — OCR may take a moment</p>}
            </div>
          ) : fileName ? (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, color: '#86efac', fontWeight: 600, fontSize: '0.875rem', marginBottom: 6 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                {fileName}
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--uc-muted)' }}>Click to change</p>
            </div>
          ) : (
            <div>
              <div style={{
                width: 48, height: 48, borderRadius: 12,
                background: 'var(--uc-gold-10)', border: '1px solid var(--uc-gold-20)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 1rem',
              }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
                  stroke="var(--uc-gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <polyline points="14 2 14 8 20 8"/>
                  <line x1="16" y1="13" x2="8" y2="13"/>
                  <line x1="16" y1="17" x2="8" y2="17"/>
                  <polyline points="10 9 9 9 8 9"/>
                </svg>
              </div>
              <p style={{ color: 'var(--uc-text)', fontWeight: 600, fontSize: '0.875rem', marginBottom: 4 }}>
                Drop a file or click to browse
              </p>
              <p style={{ color: 'var(--uc-muted)', fontSize: '0.8rem' }}>PDF or DOCX</p>
            </div>
          )}
        </div>
      </div>

      {/* Step 2: Analyze */}
      <div style={card}>
        <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--uc-text)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: 8 }}>
          <StepBadge n={2} /> Analyze
        </p>
        <button
          onClick={analyze}
          disabled={analyzing || parsing || !docText}
          style={{
            width: '100%', padding: '12px',
            borderRadius: 10, border: 'none',
            background: (analyzing || parsing || !docText)
              ? 'var(--uc-surface2)' : 'var(--uc-gold)',
            color: (analyzing || parsing || !docText)
              ? 'var(--uc-muted)' : '#0b0b0d',
            fontWeight: 700, fontSize: '0.9rem',
            cursor: (analyzing || parsing || !docText) ? 'not-allowed' : 'pointer',
            transition: 'all 0.15s',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          }}
        >
          {analyzing ? <><Spinner /> Analyzing…</> : 'Analyze Document'}
        </button>
      </div>

      {/* Error */}
      {error && (
        <div style={{
          background: 'rgba(220,38,38,0.08)', border: '1px solid rgba(220,38,38,0.3)',
          borderRadius: 12, padding: '1rem', marginBottom: '1.5rem',
          color: '#fca5a5', fontSize: '0.875rem', lineHeight: 1.6,
        }}>
          {error}
        </div>
      )}

      {/* Results */}
      {hasResults && (
        <div style={{
          background: 'var(--uc-surface)',
          border: '1px solid var(--uc-border)',
          borderRadius: 16, overflow: 'hidden',
        }}>
          {/* Tabs */}
          <div style={{ display: 'flex', borderBottom: '1px solid var(--uc-border)' }}>
            {[
              { id: 'summary', label: 'Summary' },
              { id: 'risks', label: `Risky Clauses${risks?.length ? ` (${risks.length})` : ''}` },
              { id: 'qa', label: 'Ask a Question' },
            ].map(({ id, label }) => (
              <button key={id} onClick={() => setActiveTab(id)}
                style={{
                  padding: '14px 20px', fontSize: '0.875rem', fontWeight: 500,
                  background: 'none', border: 'none', cursor: 'pointer',
                  transition: 'all 0.15s',
                  color: activeTab === id ? 'var(--uc-gold)' : 'var(--uc-muted)',
                  borderBottom: activeTab === id ? '2px solid var(--uc-gold)' : '2px solid transparent',
                  marginBottom: -1,
                }}>
                {label}
              </button>
            ))}
          </div>

          <div style={{ padding: '1.5rem' }}>
            {activeTab === 'summary' && (
              <div>
                <div style={{ color: 'var(--uc-text)', fontSize: '0.875rem', lineHeight: 1.8, whiteSpace: 'pre-wrap' }}>
                  {summary || <span style={{ color: 'var(--uc-muted)' }}>No summary available.</span>}
                </div>
                {isPro && summary && (
                  <button
                    onClick={() => navigator.clipboard.writeText(summary)}
                    style={{
                      marginTop: '1rem', padding: '7px 14px', borderRadius: 8, border: '1px solid var(--uc-border)',
                      background: 'var(--uc-surface2)', color: 'var(--uc-muted)', fontSize: '0.78rem',
                      cursor: 'pointer', transition: 'color 0.15s',
                    }}
                    onMouseEnter={e => e.currentTarget.style.color = 'var(--uc-text)'}
                    onMouseLeave={e => e.currentTarget.style.color = 'var(--uc-muted)'}
                  >
                    Copy Summary
                  </button>
                )}
              </div>
            )}

            {activeTab === 'risks' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {!risks || risks.length === 0
                  ? <p style={{ color: 'var(--uc-muted)', fontSize: '0.875rem' }}>No significant risky clauses detected.</p>
                  : visibleRisks.map((risk, i) => {
                    const rs = RISK_STYLE[risk.level] ?? RISK_STYLE.LOW;
                    const rb = RISK_BADGE_STYLE[risk.level] ?? RISK_BADGE_STYLE.LOW;
                    return (
                      <div key={i} style={{
                        background: rs.bg, border: `1px solid ${rs.border}`,
                        borderRadius: 12, padding: '1rem',
                        color: rs.color,
                      }}>
                        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, marginBottom: 8 }}>
                          <p style={{ fontWeight: 600, fontSize: '0.875rem', margin: 0 }}>{risk.title}</p>
                          <span style={{
                            ...rb, flexShrink: 0,
                            fontSize: '0.72rem', fontWeight: 700,
                            padding: '2px 8px', borderRadius: 99,
                          }}>
                            {risk.level}
                          </span>
                        </div>
                        <p style={{ fontSize: '0.875rem', opacity: 0.9, lineHeight: 1.6, margin: 0 }}>{risk.explanation}</p>
                      </div>
                    );
                  })
                }
                {hiddenCount > 0 && (
                  <div
                    onClick={() => setShowPricing(true)}
                    style={{
                      borderRadius: 12, padding: '1.2rem',
                      background: 'var(--uc-gold-10)', border: '1px dashed var(--uc-gold-20)',
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      cursor: 'pointer', transition: 'border-color 0.15s',
                    }}
                  >
                    <div>
                      <p style={{ fontWeight: 700, fontSize: '0.875rem', color: 'var(--uc-gold)', margin: 0 }}>
                        🔒 {hiddenCount} more risky clause{hiddenCount > 1 ? 's' : ''} hidden
                      </p>
                      <p style={{ fontSize: '0.78rem', color: 'var(--uc-muted)', margin: '4px 0 0' }}>
                        Upgrade to Pro to see every flagged clause
                      </p>
                    </div>
                    <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--uc-gold)', whiteSpace: 'nowrap' }}>
                      Upgrade →
                    </span>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'qa' && (
              <div>
                {qaMessages.length === 0 && (
                  <p style={{ color: 'var(--uc-muted)', fontSize: '0.875rem', marginBottom: '1rem' }}>
                    Ask anything — e.g. &quot;Can I cancel at any time?&quot; or &quot;What are the penalties?&quot;
                  </p>
                )}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: '1rem', maxHeight: 320, overflowY: 'auto' }}>
                  {qaMessages.map((msg, i) => (
                    <div key={i} style={{
                      borderRadius: 12, padding: '12px 16px', fontSize: '0.875rem', lineHeight: 1.6,
                      background: msg.role === 'user' ? 'var(--uc-gold-10)' : 'var(--uc-surface2)',
                      border: msg.role === 'user' ? '1px solid var(--uc-gold-20)' : '1px solid var(--uc-border)',
                      color: 'var(--uc-text)',
                      marginLeft: msg.role === 'user' ? '2rem' : 0,
                      marginRight: msg.role === 'user' ? 0 : '2rem',
                    }}>
                      <p style={{ fontSize: '0.72rem', fontWeight: 600, opacity: 0.6, marginBottom: 4, color: msg.role === 'user' ? 'var(--uc-gold)' : 'var(--uc-muted)' }}>
                        {msg.role === 'user' ? 'You' : 'Unclause'}
                      </p>
                      <p style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{msg.content}</p>
                    </div>
                  ))}
                  {qaLoading && (
                    <div style={{
                      borderRadius: 12, padding: '12px 16px', fontSize: '0.875rem',
                      background: 'var(--uc-surface2)', border: '1px solid var(--uc-border)',
                      color: 'var(--uc-muted)', display: 'flex', alignItems: 'center', gap: 8,
                      marginRight: '2rem',
                    }}>
                      <Spinner /> Thinking…
                    </div>
                  )}
                </div>
                {qaBlocked ? (
                  <div
                    onClick={() => setShowPricing(true)}
                    style={{
                      borderRadius: 10, padding: '1rem',
                      background: 'var(--uc-gold-10)', border: '1px dashed var(--uc-gold-20)',
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      cursor: 'pointer',
                    }}
                  >
                    <div>
                      <p style={{ fontWeight: 700, fontSize: '0.875rem', color: 'var(--uc-gold)', margin: 0 }}>
                        🔒 Free limit reached
                      </p>
                      <p style={{ fontSize: '0.78rem', color: 'var(--uc-muted)', margin: '4px 0 0' }}>
                        Upgrade to Pro for unlimited questions
                      </p>
                    </div>
                    <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--uc-gold)', whiteSpace: 'nowrap' }}>
                      Upgrade →
                    </span>
                  </div>
                ) : (
                  <form onSubmit={sendQuestion} style={{ display: 'flex', gap: 8 }}>
                    <input type="text" value={qaInput} onChange={(e) => setQaInput(e.target.value)}
                      placeholder="Ask a question about this document…"
                      style={{ ...inputStyle, flex: 1 }}
                    />
                    <button type="submit" disabled={!qaInput.trim() || qaLoading}
                      style={{
                        padding: '10px 18px', borderRadius: 10, border: 'none',
                        background: (!qaInput.trim() || qaLoading) ? 'var(--uc-surface2)' : 'var(--uc-gold)',
                        color: (!qaInput.trim() || qaLoading) ? 'var(--uc-muted)' : '#0b0b0d',
                        fontSize: '0.875rem', fontWeight: 600,
                        cursor: (!qaInput.trim() || qaLoading) ? 'not-allowed' : 'pointer',
                        transition: 'all 0.15s', whiteSpace: 'nowrap',
                      }}>
                      Ask
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      )}
      {showPricing && (
        <PricingModal
          onClose={() => setShowPricing(false)}
          onUpgrade={(subId) => { activatePro(subId); setShowPricing(false); }}
        />
      )}
    </main>
  );
}

function StepBadge({ n }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      width: 20, height: 20, borderRadius: '50%',
      background: 'var(--uc-gold-10)', border: '1px solid var(--uc-gold-20)',
      color: 'var(--uc-gold)', fontSize: '0.72rem', fontWeight: 700, flexShrink: 0,
    }}>
      {n}
    </span>
  );
}

function Spinner() {
  return (
    <svg className="spin" style={{ width: 16, height: 16, flexShrink: 0 }} viewBox="0 0 24 24" fill="none">
      <circle style={{ opacity: 0.25 }} cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path style={{ opacity: 0.75 }} fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
    </svg>
  );
}
