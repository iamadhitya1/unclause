const steps = [
  {
    num: 1,
    title: 'Get a free Gemini API key',
    body: [
      'Go to Google AI Studio at aistudio.google.com/app/apikey.',
      'Sign in with your Google account.',
      'Click "Create API key" and copy it.',
      'The free tier is generous — no credit card needed for most documents.',
    ],
    note: null,
  },
  {
    num: 2,
    title: 'Enter your API key in the App',
    body: [
      'Navigate to the App page and paste your key into the "Gemini API Key" field.',
      'Your key is stored only in memory — it disappears when you close or refresh the tab.',
      'It is never sent to any server other than Google\'s Gemini API.',
    ],
    note: null,
  },
  {
    num: 3,
    title: 'Upload your document',
    body: [
      'Click the upload area (or drag and drop) to select your file.',
      'Supported formats: PDF (.pdf) and Word documents (.docx).',
      'The file is parsed entirely in your browser — it never leaves your device.',
      'Very large documents are automatically trimmed to fit within the AI context window.',
    ],
    note: null,
  },
  {
    num: 4,
    title: 'Read the Summary and Risky Clauses',
    body: [
      'Click "Analyze Document" to send the extracted text to Gemini.',
      'The Summary tab shows a plain English overview of the document.',
      'The Risky Clauses tab highlights concerning sections, each rated HIGH / MEDIUM / LOW.',
      'HIGH = you should speak to a lawyer before signing.',
      'MEDIUM = worth understanding before agreeing.',
      'LOW = minor or fairly standard but worth noting.',
    ],
    note: null,
  },
  {
    num: 5,
    title: 'Use the Q&A section',
    body: [
      'Switch to the "Ask a Question" tab.',
      'Type any question about the document in plain English.',
      'Examples: "Can I cancel this contract?", "What are the late fees?", "Who owns the intellectual property?"',
      'Unclause answers using the full document as context.',
    ],
    note: null,
  },
];

export default function HowToUse() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-white mb-2">How to Use Unclause</h1>
      <p className="text-slate-400 mb-10 text-sm leading-relaxed">
        Follow these steps to go from a confusing legal document to a clear
        understanding in under two minutes.
      </p>

      <div className="space-y-6">
        {steps.map(({ num, title, body, note }) => (
          <div key={num} className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-8 rounded-full bg-indigo-600 text-white text-sm font-bold flex items-center justify-center shrink-0">
                {num}
              </span>
              <h2 className="text-white font-semibold text-lg">{title}</h2>
            </div>
            <ul className="space-y-2">
              {body.map((line, i) => (
                <li key={i} className="flex gap-2 text-slate-400 text-sm leading-relaxed">
                  <span className="text-indigo-500 mt-0.5">›</span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            {note && (
              <p className="mt-3 text-xs text-amber-400 bg-amber-950/40 border border-amber-800/40 rounded-lg px-3 py-2">
                {note}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Privacy note */}
      <div className="mt-8 bg-indigo-950/40 border border-indigo-800/40 rounded-xl p-6">
        <h2 className="text-white font-semibold mb-3 flex items-center gap-2">
          <span>🔒</span> Your privacy is protected
        </h2>
        <ul className="space-y-2">
          {[
            'Documents are parsed entirely in your browser using PDF.js and Mammoth.js.',
            'Only the extracted plain text is sent to Google\'s Gemini API — and only when you click "Analyze".',
            'Your API key is stored in JavaScript memory only — never in cookies or localStorage.',
            'Unclause has no backend server, no database, and no analytics.',
            'Closing the tab removes all data permanently.',
          ].map((line, i) => (
            <li key={i} className="flex gap-2 text-indigo-200/80 text-sm leading-relaxed">
              <span className="text-indigo-400 mt-0.5">✓</span>
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
