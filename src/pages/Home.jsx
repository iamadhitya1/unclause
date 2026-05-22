import { Link } from 'react-router-dom';

const features = [
  {
    icon: '📄',
    title: 'Plain English Summary',
    desc: 'Understand any legal document in minutes — no law degree required.',
  },
  {
    icon: '⚠️',
    title: 'Risky Clause Detection',
    desc: 'Automatically flags unusual, one-sided, or potentially harmful clauses.',
  },
  {
    icon: '💬',
    title: 'Ask Anything',
    desc: 'Chat with your document — ask specific questions and get direct answers.',
  },
  {
    icon: '🔒',
    title: 'Total Privacy',
    desc: 'Nothing leaves your browser. No servers, no storage, no tracking.',
  },
];

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="max-w-5xl mx-auto px-4 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 bg-indigo-950/60 border border-indigo-800/50 rounded-full px-4 py-1.5 text-sm text-indigo-300 mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse"></span>
          Powered by Google Gemini
        </div>
        <h1 className="text-5xl md:text-6xl font-bold text-white tracking-tight leading-tight mb-6">
          Legal documents,{' '}
          <span className="text-indigo-400">finally explained</span>
        </h1>
        <p className="text-lg text-slate-400 max-w-xl mx-auto mb-10 leading-relaxed">
          Upload any contract, terms of service, or legal agreement. Unclause
          breaks it down into plain English, flags risky clauses, and answers
          your questions — all in your browser.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link
            to="/app"
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-lg transition-colors"
          >
            Analyze a Document
          </Link>
          <Link
            to="/how-to-use"
            className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium rounded-lg transition-colors"
          >
            How it Works
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-4 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map(({ icon, title, desc }) => (
            <div
              key={title}
              className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-slate-700 transition-colors"
            >
              <div className="text-2xl mb-3">{icon}</div>
              <h3 className="text-white font-semibold mb-2">{title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Privacy Banner */}
      <section className="border-t border-slate-800">
        <div className="max-w-5xl mx-auto px-4 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-white font-semibold mb-1">Built with privacy first</p>
            <p className="text-slate-400 text-sm">
              Documents are parsed entirely in your browser. No data is ever sent
              to our servers — because we don&apos;t have any.
            </p>
          </div>
          <Link
            to="/app"
            className="shrink-0 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-lg text-sm transition-colors"
          >
            Get Started →
          </Link>
        </div>
      </section>
    </main>
  );
}
