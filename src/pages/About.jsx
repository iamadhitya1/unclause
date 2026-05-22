const products = [
  { name: 'DataPulse', url: 'https://datapulse-rwl.vercel.app/' },
  { name: 'Rewrite OS', url: 'https://rewriteos-rwl.vercel.app/' },
  { name: 'FocusVision', url: 'https://focusvision-rwl.vercel.app/' },
];

export default function About() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-10">
      {/* Rewrite Labs */}
      <section className="bg-slate-900 border border-slate-800 rounded-xl p-8 mb-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-lg bg-indigo-600/20 border border-indigo-600/40 flex items-center justify-center text-xl">
            🔬
          </div>
          <h1 className="text-2xl font-bold text-white">Rewrite Labs</h1>
        </div>
        <p className="text-slate-300 leading-relaxed mb-4">
          Rewrite Labs is an AI-focused product studio building practical,
          intelligent tools for everyday problems. Founded with a belief that
          technology should simplify life — not complicate it — Rewrite Labs
          ships products at the intersection of AI, productivity, and
          accessibility. Unclause is one of many tools built under this vision.
        </p>
        <div className="border-t border-slate-800 pt-5">
          <p className="text-sm font-medium text-slate-400 mb-3">Other products by Rewrite Labs</p>
          <div className="flex flex-wrap gap-3">
            {products.map(({ name, url }) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-indigo-600/50 rounded-lg px-4 py-2 text-sm text-slate-200 font-medium transition-colors"
              >
                {name}
                <span className="text-slate-500 text-xs">↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* M. Adhitya */}
      <section className="bg-slate-900 border border-slate-800 rounded-xl p-8">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-lg bg-indigo-600/20 border border-indigo-600/40 flex items-center justify-center text-xl">
            👤
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">M. Adhitya</h2>
            <p className="text-indigo-400 text-sm">AI Specialist &amp; Tech Scriptwriter</p>
          </div>
        </div>
        <p className="text-slate-300 leading-relaxed mb-4">
          M. Adhitya is an AI Specialist &amp; Tech Scriptwriter and the founder
          of Rewrite Labs. He specializes in RAG systems and autonomous AI
          agents, with hands-on experience in Python, Java, and C++. He is also
          the author of <em className="text-white">The Rewrite</em> — a
          life-improvement manual written for a general audience. Through
          Rewrite Labs, Adhitya builds AI-powered products that are practical,
          accessible, and built for real-world use.
        </p>
        <div className="flex flex-wrap gap-2 mt-4">
          {['RAG Systems', 'Autonomous AI Agents', 'Python', 'Java', 'C++', 'Tech Scriptwriting'].map((tag) => (
            <span
              key={tag}
              className="bg-slate-800 border border-slate-700 text-slate-400 text-xs rounded-full px-3 py-1"
            >
              {tag}
            </span>
          ))}
        </div>
      </section>

      {/* Unclause note */}
      <p className="text-center text-slate-500 text-sm mt-8">
        Unclause is a product of Rewrite Labs · Built by M. Adhitya
      </p>
    </main>
  );
}
