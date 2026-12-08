# ⚖️ Unclause

**AI-powered legal document analyzer — plain English summaries, risky clause detection, and document Q&A.**

Built by [M. Adhitya](https://iamadhitya.vercel.app) — AI Specialist & builder at Rewrite Labs personal studio.

🔗 **Live:** [unclause-rwl.vercel.app](https://unclause-rwl.vercel.app/)

---

## 🧠 What It Does

Legal documents are deliberately complex. Unclause fixes that. Upload any contract, terms of service, NDA, or legal agreement — Unclause reads it, summarises it in plain English, flags clauses that could hurt you, and answers your specific questions about it.

Documents are parsed in your browser. The extracted text is processed by our server-side AI — no document is ever stored, no data is retained.

---

## ✨ Features

### 📄 Plain English Summary
What the document is, what each party must do, key conditions, dates, and fees — explained like a human, not a lawyer.

### ⚠️ Risky Clause Detection
Automatically scans for unusual, one-sided, or potentially harmful clauses. Each flagged clause is rated:

| Risk Level | Meaning |
|---|---|
| 🔴 **HIGH** | Speak to a lawyer before signing |
| 🟡 **MEDIUM** | Understand this before agreeing |
| 🟢 **LOW** | Minor or standard, but worth noting |

### 💬 Document Q&A
Chat directly with your document. Ask anything in plain English — "Can I cancel at any time?", "What are the late fees?", "Who owns the IP?" — and get direct answers.

---

## 💳 Free vs Pro

| Feature | Free | Pro |
|---|---|---|
| Document summary | ✅ Full | ✅ Full |
| Risky clause detection | First 2 clauses | All clauses |
| Document Q&A | 2 questions per doc | Unlimited |
| Copy summary to clipboard | ❌ | ✅ |

**Pro pricing:**
- ₹199 / month
- ₹1,499 / year (save 37%)

Payments handled securely by Razorpay. Cancel anytime.

---

## 🔐 Authentication

Sign in with Google or email via Clerk. Your session persists across visits. The `/app` route is protected — all other pages are public.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + Vite |
| Styling | Tailwind CSS |
| Routing | React Router DOM |
| Authentication | Clerk |
| Payments | Razorpay (subscriptions) |
| AI / LLM | Groq API (LLaMA 3.3 70B) — server-side |
| PDF Parsing | PDF.js (browser-side) |
| DOCX Parsing | Mammoth.js (browser-side) |
| Hosting | Vercel |

---

## 📁 Project Structure

```
unclause/
├── api/
│   ├── analyze.js                  # Server-side Groq LLM calls
│   ├── create-subscription.js      # Razorpay subscription creation
│   ├── verify-payment.js           # HMAC-SHA256 payment verification
│   └── verify-subscription.js      # Active subscription check
├── scripts/
│   └── build-vercel.mjs            # Custom deploy script
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── PricingModal.jsx        # Razorpay checkout + plan toggle
│   ├── hooks/
│   │   └── usePro.js               # Pro status + subscription verification
│   ├── pages/
│   │   ├── AppPage.jsx             # Main app: upload, analyse, results
│   │   ├── Home.jsx                # Landing page
│   │   ├── HowToUse.jsx
│   │   └── About.jsx
│   └── main.jsx                    # ClerkProvider wraps the app
├── vercel.json
└── package.json
```

---

## 🚀 Local Development

### Prerequisites
- Node.js ≥ 18
- A Clerk publishable key
- A Groq API key
- Razorpay Key ID + Secret

### Setup

```bash
git clone https://github.com/iamadhitya1/unclause.git
cd unclause
npm install
```

Create a `.env.local` file:
```env
VITE_CLERK_PUBLISHABLE_KEY=pk_live_xxxxx
VITE_RAZORPAY_KEY_ID=rzp_live_xxxxx
RAZORPAY_KEY_ID=rzp_live_xxxxx
RAZORPAY_KEY_SECRET=your_secret
GROQ_API_KEY=gsk_xxxxx
```

```bash
npm run dev
```

---

## 👨‍💻 Author

**[M. Adhitya](https://iamadhitya.vercel.app)** — builder at [Rewrite Labs](https://rewritelabs.vercel.app) personal studio, final-year B.Tech Computer Engineering student. Builds AI products and open source libraries.

🌐 [iamadhitya.vercel.app](https://iamadhitya.vercel.app) · [LinkedIn](https://www.linkedin.com/in/iamadhitya/) · [GitHub](https://github.com/iamadhitya1)

### Other products by Rewrite Labs
- [Lectura.AI](https://lectura-rwl.vercel.app/) — Academic second brain
- [FocusVision](https://focusvision-rwl.vercel.app/) — Focus & productivity tracker
- [DataPulse](https://datapulse-rwl.vercel.app/) — Data analysis tool
- [Rewrite OS](https://rewriteos-rwl.vercel.app/) — AI writing assistant
- [Tonefix](https://tonefix-rwl.vercel.app/) — Tone & style editor

---

## Set up on a new laptop

Install [Git](https://git-scm.com) and [Node.js 22](https://nodejs.org). Then:

```powershell
git clone https://github.com/iamadhitya1/unclause.git unclause
```

```powershell
cd unclause
```

```powershell
npm ci
```

### Keys

Create `.env.local` in the project folder. Never commit it. Add the same values in the Vercel
project under Settings, Environment Variables.

| Name | Where to get it |
|---|---|
| `VITE_CLERK_PUBLISHABLE_KEY` | Clerk dashboard, API keys |
| `GROQ_API_KEY` | console.groq.com, API keys |
| `RAZORPAY_KEY_ID` | Razorpay dashboard, API keys |
| `RAZORPAY_KEY_SECRET` | Razorpay dashboard, API keys (server only) |

### Run, test and deploy

```powershell
npm run dev
```

```powershell
npm test
```

`npm run dev` serves the frontend only. The functions in `api/` run on Vercel (or with `npx vercel dev`).

Deploy. Link the project once. The build script then writes a separate deploy folder:

```powershell
npx vercel link --project unclause
```

```powershell
npm run build:vercel
```

```powershell
cd ../unclause-deploy
```

```powershell
npx vercel --prod
```

## Licence

All rights reserved. See [LICENSE](LICENSE).
