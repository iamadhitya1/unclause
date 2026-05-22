const BASE = 'https://generativelanguage.googleapis.com/v1beta/models';

async function callGemini(apiKey, model, prompt) {
  const res = await fetch(`${BASE}/${model}:generateContent?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.3 },
    }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.error?.message || `API error ${res.status}`);
  }
  const data = await res.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
}

export async function getSummary(apiKey, model, docText) {
  const prompt = `You are a legal document analyst. Read the following document and write a plain English summary that anyone can understand — no legal jargon.

Write 3–5 paragraphs covering:
1. What this document is and its purpose
2. The main obligations and rights of each party
3. Key terms, conditions, or limitations
4. Any important dates, fees, or deadlines

Document:
${docText}`;
  return callGemini(apiKey, model, prompt);
}

export async function getRisks(apiKey, model, docText) {
  const prompt = `You are a legal document analyst. Identify risky, unusual, or one-sided clauses in the following document.

For each risky clause, return a JSON object. Respond with ONLY a JSON array — no markdown, no explanation, just the array.

Format:
[{"title":"Short title (5-8 words)","explanation":"Plain English explanation of why this is risky or unusual.","level":"HIGH|MEDIUM|LOW"}]

Document:
${docText}`;
  const raw = await callGemini(apiKey, model, prompt);
  try {
    const match = raw.match(/\[[\s\S]*\]/);
    return match ? JSON.parse(match[0]) : [];
  } catch {
    return [];
  }
}

export async function askQuestion(apiKey, model, docText, question) {
  const prompt = `You are a legal document analyst. Based on the document below, answer the user's question in plain, simple English. Be concise and direct.

Document:
${docText}

User question: ${question}`;
  return callGemini(apiKey, model, prompt);
}
