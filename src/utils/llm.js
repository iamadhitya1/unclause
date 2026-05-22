// ── Gemini ──────────────────────────────────────────────────────────────────
async function callGemini(apiKey, model, prompt) {
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.3 },
      }),
    }
  );
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.error?.message || `Gemini API error ${res.status}`);
  }
  const data = await res.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
}

// ── Groq (OpenAI-compatible) ─────────────────────────────────────────────────
async function callGroq(apiKey, model, prompt) {
  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.3,
    }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.error?.message || `Groq API error ${res.status}`);
  }
  const data = await res.json();
  return data.choices?.[0]?.message?.content ?? '';
}

// ── Shared caller ─────────────────────────────────────────────────────────────
function call(provider, apiKey, model, prompt) {
  return provider === 'groq'
    ? callGroq(apiKey, model, prompt)
    : callGemini(apiKey, model, prompt);
}

// ── Exported functions ────────────────────────────────────────────────────────
export function getSummary(provider, apiKey, model, docText) {
  return call(provider, apiKey, model,
    `You are a legal document analyst. Summarize this document in plain English (no jargon) in 3–5 paragraphs covering: purpose, obligations of each party, key terms/conditions, and any important dates or fees.\n\nDocument:\n${docText}`
  );
}

export async function getRisks(provider, apiKey, model, docText) {
  const raw = await call(provider, apiKey, model,
    `You are a legal document analyst. Identify risky, unusual, or one-sided clauses. Respond with ONLY a JSON array, no markdown:\n[{"title":"5-8 word title","explanation":"plain English explanation","level":"HIGH|MEDIUM|LOW"}]\n\nDocument:\n${docText}`
  );
  try {
    const match = raw.match(/\[[\s\S]*\]/);
    return match ? JSON.parse(match[0]) : [];
  } catch {
    return [];
  }
}

export function askQuestion(provider, apiKey, model, docText, question) {
  return call(provider, apiKey, model,
    `You are a legal document analyst. Answer the question below in plain English based only on this document.\n\nDocument:\n${docText}\n\nQuestion: ${question}`
  );
}
