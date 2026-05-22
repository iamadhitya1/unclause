# ⚖️ Unclause

**AI-powered legal document analyzer — plain English summaries, risky clause detection, and document Q&A. Runs 100% in your browser.**

Built by [M. Adhitya](https://rewrite-labs.netlify.app) — AI Specialist & Founder of Rewrite Labs.

---

## 🧠 What It Does

Legal documents are deliberately complex. Unclause fixes that. Upload any contract, terms of service, NDA, or legal agreement — Unclause reads it, summarizes it in plain English, flags clauses that could hurt you, and answers your specific questions about it.

Everything runs in your browser. No servers, no storage, no tracking. You bring your own free AI API key — nothing is uploaded anywhere except the extracted text going to the AI provider you choose.

---

## ✨ Features

### 📄 Plain English Summary
Gets straight to the point: what the document is, what each party must do, key conditions, dates, and fees — explained like a human, not a lawyer.

### ⚠️ Risky Clause Detection
Automatically scans for unusual, one-sided, or potentially harmful clauses. Each flagged clause is rated:

| Risk Level | Meaning |
|---|---|
| 🔴 **HIGH** | Speak to a lawyer before signing |
| 🟡 **MEDIUM** | Understand this before agreeing |
| 🟢 **LOW** | Minor or standard, but worth noting |

### 💬 Document Q&A
Chat directly with your document. Ask anything in plain English — "Can I cancel at any time?", "What are the late fees?", "Who owns the intellectual property?" — and get direct answers based on the document content.

### 🤖 Dual AI Provider Support
| Provider | Models | Cost |
|---|---|---|
| **Groq** | LLaMA 3.3 70B, LLaMA 3.1 8B, Gemma 2 9B | Free — no billing needed |
| **Google Gemini** | Gemini 2.0 Flash, Gemini 2.0 Flash Lite | Free tier — no credit card |

### 🔒 Total Privacy
- Documents are parsed entirely in your browser using PDF.js and Mammoth.js
- Only the extracted plain text is sent to your chosen AI API — and only when you click "Analyze"
- Your API key lives in JavaScript memory only — never stored in cookies or localStorage
- No backend server, no database, no analytics
- Closing the tab removes all data permanently

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 |
| Build Tool | Vite |
| Styling | Tailwind CSS v4 |
| Routing | React Router DOM |
| PDF Parsing | pdfjs-dist (PDF.js) |
| DOCX Parsing | Mammoth.js |
| AI — Gemini | Google Generative Language API |
| AI — Groq | Groq OpenAI-compatible API |

---

## 📁 Project Structure

```
unclause/
├── src/
│   ├── main.jsx                    # App entry point
│   ├── index.css                   # Global styles (Tailwind v4)
│   ├── App.jsx                     # Router setup — 4 routes
│   ├── assets/
│   │   └── hero.png                # Hero image
│   ├── components/
│   │   └── Navbar.jsx              # Sticky top navigation bar
│   ├── pages/
│   │   ├── Home.jsx                # Landing page (hero + features + CTA)
│   │   ├── AppPage.jsx             # Main app: upload, analyze, results
│   │   ├── HowToUse.jsx            # Step-by-step usage guide
│   │   └── About.jsx               # Rewrite Labs & M. Adhitya bio
│   └── utils/
│       ├── llm.js                  # Gemini & Groq API callers + prompts
│       └── parseDoc.js             # PDF and DOCX text extraction + truncation
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── package.json
├── vite.config.js
├── eslint.config.js
└── .gitignore
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18
- A free API key from [Groq](https://console.groq.com/keys) or [Google AI Studio](https://aistudio.google.com/app/apikey)

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/unclause.git
cd unclause

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

Output goes to the `dist/` folder — deploy to Vercel, Netlify, or any static host.

---

## 🔑 How to Get a Free API Key

**Option A — Groq (recommended, completely free):**
1. Go to [console.groq.com/keys](https://console.groq.com/keys)
2. Sign in and click **Create API key**
3. Copy the key (starts with `gsk_`)

**Option B — Google Gemini:**
1. Go to [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)
2. Sign in with a Google account and click **Create API key**
3. Copy the key (starts with `AIza`)

Paste the key into the app — it is stored in memory only and cleared when you close the tab.

---

## 🔄 How It Works

1. **Upload** — Drop a PDF or DOCX file. PDF.js or Mammoth.js extracts the raw text entirely in your browser. Documents over 120,000 characters are automatically trimmed to fit within the AI context window.
2. **Analyze** — Click "Analyze Document". The extracted text is sent (over HTTPS) to your chosen AI provider along with carefully crafted legal analysis prompts.
3. **Review** — Three tabs appear: **Summary** (plain English overview), **Risky Clauses** (flagged items with severity), and **Ask a Question** (live Q&A chat).

---

## 🗺️ Roadmap

- [ ] Support for more file types (TXT, HTML)
- [ ] Clause-by-clause annotation view
- [ ] Side-by-side comparison of two documents
- [ ] Export summary as PDF
- [ ] Dark/light theme toggle

---

## 👨‍💻 Author

**M. Adhitya** — AI Specialist, Tech Scriptwriter, and Founder of Rewrite Labs.  
Specializes in RAG systems and autonomous AI agents. Author of *The Rewrite*.

🌐 [rewrite-labs.netlify.app](https://rewrite-labs.netlify.app)

### Other products by Rewrite Labs
- [DataPulse](https://datapulse-rwl.vercel.app/)
- [Rewrite OS](https://rewriteos-rwl.vercel.app/)
- [FocusVision](https://focusvision-rwl.vercel.app/)

---

## 📄 License

This project is private. All rights reserved — © 2026 Rewrite Labs.
