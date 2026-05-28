const PROMPTS = {
  summary: (doc) =>
    `You are a legal document analyst. Summarize this document in plain English (no jargon) in 3–5 paragraphs covering: purpose, obligations of each party, key terms/conditions, and any important dates or fees.\n\nDocument:\n${doc}`,
  risks: (doc) =>
    `You are a legal document analyst. Identify risky, unusual, or one-sided clauses. Respond with ONLY a JSON array, no markdown:\n[{"title":"5-8 word title","explanation":"plain English explanation","level":"HIGH|MEDIUM|LOW"}]\n\nDocument:\n${doc}`,
  question: (doc, q) =>
    `You are a legal document analyst. Answer the question below in plain English based only on this document.\n\nDocument:\n${doc}\n\nQuestion: ${q}`,
};

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();

  const { action, docText, question } = req.body;
  if (!docText || !PROMPTS[action]) return res.status(400).json({ error: 'Invalid request' });

  const prompt = action === 'question'
    ? PROMPTS.question(docText, question)
    : PROMPTS[action](docText);

  try {
    const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.3,
      }),
    });
    const data = await r.json();
    if (!r.ok) throw new Error(data.error?.message || 'Groq API error');
    res.json({ text: data.choices?.[0]?.message?.content ?? '' });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
