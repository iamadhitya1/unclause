import { useState, useRef } from 'react';
import { extractTextFromPDF, extractTextFromDOCX, truncateText } from '../utils/parseDoc';
import { getSummary, getRisks, askQuestion } from '../utils/llm';

const PROVIDERS = {
  groq: {
    label: 'Groq',
    badge: 'Free · No billing needed',
    placeholder: 'gsk_...',
    link: 'https://console.groq.com/keys',
    linkText: 'Get free Groq key →',
    models: [
      { value: 'llama-3.3-70b-versatile', label: 'LLaMA 3.3 70B' },
      { value: 'llama-3.1-8b-instant', label: 'LLaMA 3.1 8B (fastest)' },
      { value: 'gemma2-9b-it', label: 'Gemma 2 9B' },
    ],
  },
  gemini: {
    label: 'Google Gemini',
    badge: 'Requires free-tier access',
    placeholder: 'AIza...',
    link: 'https://aistudio.google.com/app/apikey',
    linkText: 'Get Gemini key →',
    models: [
      { value: 'gemini-2.0-flash', label: 'Gemini 2.0 Flash' },
      { value: 'gemini-2.0-flash-lite', label: 'Gemini 2.0 Flash Lite' },
    ],
  },
};

const RISK_COLORS = {
  HIGH: 'bg-red-950/60 border-red-700/60 text-red-300',
  MEDIUM: 'bg-amber-950/60 border-amber-700/60 text-amber-300',
  LOW: 'bg-green-950/60 border-green-700/60 text-green-300',
};
const RISK_BADGE = {
  HIGH: 'bg-red-600 text-white',
  MEDIUM: 'bg-amber-500 text-black',
  LOW: 'bg-green-600 text-white',
};

export default function AppPage() {
  const [provider, setProvider] = useState('groq');
  const [apiKey, setApiKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [model, setModel] = useState(PROVIDERS.groq.models[0].value);
  const [docText, setDocText] = useState('');
  const [fileName, setFileName] = useState('');
  const [parsing, setParsing] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [summary, setSummary] = useState('');
  const [risks, setRisks] = useState(null);
  const [activeTab, setActiveTab] = useState('summary');
  const [qaMessages, setQaMessages] = useState([]);
  const [qaInput, setQaInput] = useState('');
  const [qaLoading, setQaLoading] = useState(false);
  const [error, setError] = useState('');
  const fileRef = useRef();

  function switchProvider(p) {
    setProvider(p);
    setModel(PROVIDERS[p].models[0].value);
    setApiKey('');
    setError('');
  }

  async function handleFile(file) {
    if (!file) return;
    const ext = file.name.split('.').pop().toLowerCase();
    if (!['pdf', 'docx'].includes(ext)) { setError('Only PDF and DOCX files are supported.'); return; }
    setError(''); setParsing(true); setDocText(''); setSummary(''); setRisks(null);
    setQaMessages([]); setFileName(file.name);
    try {
      const buffer = await file.arrayBuffer();
      const text = ext === 'pdf' ? await extractTextFromPDF(buffer) : await extractTextFromDOCX(buffer);
      if (!text.trim()) throw new Error('Could not extract text from this file.');
      setDocText(truncateText(text));
    } catch (e) {
      setError(e.message || 'Failed to parse the document.'); setFileName('');
    } finally { setParsing(false); }
  }

  async function analyze() {
    if (!apiKey.trim()) { setError('Please enter your API key.'); return; }
    if (!docText) { setError('Please upload a document first.'); return; }
    setError(''); setAnalyzing(true); setSummary(''); setRisks(null); setQaMessages([]);
    try {
      const [sum, rsk] = await Promise.all([
        getSummary(provider, apiKey, model, docText),
        getRisks(provider, apiKey, model, docText),
      ]);
      setSummary(sum); setRisks(rsk); setActiveTab('summary');
    } catch (e) {
      setError(e.message || 'API error. Check your key and try again.');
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
      const answer = await askQuestion(provider, apiKey, model, docText, q);
      setQaMessages((prev) => [...prev, { role: 'assistant', content: answer }]);
    } catch (e) {
      setQaMessages((prev) => [...prev, { role: 'assistant', content: `Error: ${e.message}` }]);
    } finally { setQaLoading(false); }
  }

  const cfg = PROVIDERS[provider];
  const hasResults = summary || risks !== null;

  return (
    <main className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-white mb-2">Analyze a Document</h1>
      <p className="text-slate-400 mb-8 text-sm">Everything runs in your browser — nothing is stored.</p>

      {/* Step 1: Provider + Key + Model */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 mb-4">
        <p className="text-sm font-medium text-slate-300 mb-3">
          <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-indigo-600 text-white text-xs font-bold mr-2">1</span>
          Choose AI Provider &amp; API Key
        </p>

        {/* Provider toggle */}
        <div className="flex gap-2 mb-4">
          {Object.entries(PROVIDERS).map(([key, p]) => (
            <button
              key={key}
              onClick={() => switchProvider(key)}
              className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-colors border ${
                provider === key
                  ? 'bg-indigo-600 border-indigo-500 text-white'
                  : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-white'
              }`}
            >
              {p.label}
              <span className={`block text-xs mt-0.5 font-normal ${provider === key ? 'text-indigo-200' : 'text-slate-500'}`}>
                {p.badge}
              </span>
            </button>
          ))}
        </div>

        {/* API Key */}
        <div className="flex gap-2 mb-3">
          <input
            type={showKey ? 'text' : 'password'}
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder={cfg.placeholder}
            className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-4 py-2.5 text-slate-100 text-sm placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
          />
          <button
            type="button"
            onClick={() => setShowKey((v) => !v)}
            className="px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-lg text-slate-400 text-sm hover:text-white transition-colors"
          >
            {showKey ? 'Hide' : 'Show'}
          </button>
        </div>

        {/* Model */}
        <select
          value={model}
          onChange={(e) => setModel(e.target.value)}
          className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2.5 text-slate-100 text-sm focus:outline-none focus:border-indigo-500 transition-colors mb-2"
        >
          {cfg.models.map((m) => (
            <option key={m.value} value={m.value}>{m.label}</option>
          ))}
        </select>

        <p className="text-xs text-slate-500">
          Key stored in memory only — cleared when tab closes.{' '}
          <a href={cfg.link} target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:text-indigo-300">
            {cfg.linkText}
          </a>
        </p>
      </div>

      {/* Step 2: Upload */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 mb-4">
        <label className="block text-sm font-medium text-slate-300 mb-3">
          <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-indigo-600 text-white text-xs font-bold mr-2">2</span>
          Upload Document
        </label>
        <div
          onDrop={(e) => { e.preventDefault(); handleFile(e.dataTransfer.files[0]); }}
          onDragOver={(e) => e.preventDefault()}
          onClick={() => fileRef.current?.click()}
          className="border-2 border-dashed border-slate-700 hover:border-indigo-600 rounded-xl p-10 text-center cursor-pointer transition-colors group"
        >
          <input ref={fileRef} type="file" accept=".pdf,.docx" className="hidden"
            onChange={(e) => handleFile(e.target.files[0])} />
          {parsing ? (
            <div className="flex items-center justify-center gap-2 text-slate-400"><Spinner /> Parsing…</div>
          ) : fileName ? (
            <div>
              <p className="text-green-400 font-medium">✓ {fileName}</p>
              <p className="text-slate-500 text-sm mt-1">Click to change</p>
            </div>
          ) : (
            <div>
              <p className="text-4xl mb-3">📄</p>
              <p className="text-slate-300 font-medium group-hover:text-white transition-colors">Drop a file or click to browse</p>
              <p className="text-slate-500 text-sm mt-1">PDF or DOCX</p>
            </div>
          )}
        </div>
      </div>

      {/* Step 3: Analyze */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 mb-6">
        <p className="text-sm font-medium text-slate-300 mb-3">
          <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-indigo-600 text-white text-xs font-bold mr-2">3</span>
          Analyze
        </p>
        <button
          onClick={analyze}
          disabled={analyzing || parsing || !docText || !apiKey.trim()}
          className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700 disabled:text-slate-500 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          {analyzing ? <><Spinner /> Analyzing…</> : 'Analyze Document'}
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-950/60 border border-red-800/60 rounded-xl p-4 mb-6 text-red-300 text-sm leading-relaxed">
          {error}
        </div>
      )}

      {/* Results */}
      {hasResults && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
          <div className="flex border-b border-slate-800">
            {[
              { id: 'summary', label: 'Summary' },
              { id: 'risks', label: `Risky Clauses${risks?.length ? ` (${risks.length})` : ''}` },
              { id: 'qa', label: 'Ask a Question' },
            ].map(({ id, label }) => (
              <button key={id} onClick={() => setActiveTab(id)}
                className={`px-5 py-3.5 text-sm font-medium transition-colors ${
                  activeTab === id ? 'text-indigo-400 border-b-2 border-indigo-500' : 'text-slate-400 hover:text-slate-200'
                }`}>
                {label}
              </button>
            ))}
          </div>

          <div className="p-6">
            {activeTab === 'summary' && (
              <div className="text-slate-300 text-sm leading-relaxed whitespace-pre-wrap">
                {summary || <span className="text-slate-500">No summary available.</span>}
              </div>
            )}

            {activeTab === 'risks' && (
              <div className="space-y-3">
                {!risks || risks.length === 0
                  ? <p className="text-slate-400 text-sm">No significant risky clauses detected.</p>
                  : risks.map((risk, i) => (
                    <div key={i} className={`border rounded-xl p-4 ${RISK_COLORS[risk.level] ?? RISK_COLORS.LOW}`}>
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <p className="font-semibold text-sm">{risk.title}</p>
                        <span className={`shrink-0 text-xs font-bold px-2 py-0.5 rounded-full ${RISK_BADGE[risk.level] ?? RISK_BADGE.LOW}`}>
                          {risk.level}
                        </span>
                      </div>
                      <p className="text-sm opacity-90 leading-relaxed">{risk.explanation}</p>
                    </div>
                  ))
                }
              </div>
            )}

            {activeTab === 'qa' && (
              <div>
                {qaMessages.length === 0 && (
                  <p className="text-slate-500 text-sm mb-4">
                    Ask anything — e.g. &quot;Can I cancel at any time?&quot; or &quot;What are the penalties?&quot;
                  </p>
                )}
                <div className="space-y-3 mb-4 max-h-80 overflow-y-auto">
                  {qaMessages.map((msg, i) => (
                    <div key={i} className={`rounded-xl px-4 py-3 text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-indigo-600/20 border border-indigo-600/30 text-slate-200 ml-8'
                        : 'bg-slate-800 border border-slate-700 text-slate-300 mr-8'
                    }`}>
                      <p className="text-xs font-semibold mb-1 opacity-60">{msg.role === 'user' ? 'You' : 'Unclause'}</p>
                      <p className="whitespace-pre-wrap">{msg.content}</p>
                    </div>
                  ))}
                  {qaLoading && (
                    <div className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-slate-400 text-sm flex items-center gap-2 mr-8">
                      <Spinner /> Thinking…
                    </div>
                  )}
                </div>
                <form onSubmit={sendQuestion} className="flex gap-2">
                  <input type="text" value={qaInput} onChange={(e) => setQaInput(e.target.value)}
                    placeholder="Ask a question about this document…"
                    className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-4 py-2.5 text-slate-100 text-sm placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                  />
                  <button type="submit" disabled={!qaInput.trim() || qaLoading}
                    className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700 disabled:text-slate-500 disabled:cursor-not-allowed text-white text-sm font-medium rounded-lg transition-colors">
                    Ask
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}

function Spinner() {
  return (
    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
    </svg>
  );
}
