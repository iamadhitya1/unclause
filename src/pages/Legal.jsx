const S = {
  page:     { minHeight: '100vh', background: 'var(--uc-bg)', color: 'var(--uc-text)', paddingBottom: '5rem' },
  inner:    { maxWidth: 720, margin: '0 auto', padding: '3rem 1.5rem' },
  hero:     { marginBottom: '2.5rem', paddingBottom: '2rem', borderBottom: '1px solid var(--uc-border)' },
  h1:       { fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--uc-text)', marginBottom: '0.4rem' },
  subtitle: { color: 'var(--uc-muted)', fontSize: '0.82rem' },
  section:  { marginBottom: '3rem' },
  h2:       { fontSize: '1.15rem', fontWeight: 700, color: 'var(--uc-gold)', marginBottom: '1rem',
               paddingBottom: '0.5rem', borderBottom: '1px solid var(--uc-gold-20)' },
  h3:       { fontSize: '0.9rem', fontWeight: 700, color: 'var(--uc-text)', marginTop: '1.25rem', marginBottom: '0.4rem' },
  p:        { fontSize: '0.875rem', color: 'var(--uc-muted)', lineHeight: 1.75, marginBottom: '0.75rem' },
  ul:       { fontSize: '0.875rem', color: 'var(--uc-muted)', lineHeight: 1.75, paddingLeft: '1.25rem', marginBottom: '0.75rem' },
  a:        { color: 'var(--uc-gold)', textDecoration: 'none' },
  bold:     { color: 'var(--uc-text)', fontWeight: 600 },
};

export default function Legal() {
  return (
    <div style={S.page}>
      <div style={S.inner}>

        {/* Header */}
        <div style={S.hero}>
          <h1 style={S.h1}>Legal Information</h1>
          <p style={S.subtitle}>
            Unclause · by Rewrite Labs · Effective June 1, 2026
          </p>
        </div>

        {/* Privacy Policy */}
        <div style={S.section}>
          <h2 style={S.h2}>Privacy Policy</h2>
          <p style={S.p}>Unclause ("we", "us") is a product of Rewrite Labs. This policy explains what personal data we collect and how we use it.</p>

          <h3 style={S.h3}>What we collect</h3>
          <ul style={S.ul}>
            <li><span style={S.bold}>Account data</span> — your email address and display name, collected via Clerk (our authentication provider) when you sign in.</li>
            <li><span style={S.bold}>Payment data</span> — processed entirely by Razorpay. We never see or store your card or bank details.</li>
            <li><span style={S.bold}>Usage data</span> — your usage activity (clause analyses, formats used) stored in your browser's local storage. This data never leaves your device and is not transmitted to our servers.</li>
          </ul>

          <h3 style={S.h3}>How we use it</h3>
          <ul style={S.ul}>
            <li>To authenticate you and provide access to your account.</li>
            <li>To process Pro subscription payments and verify your plan status.</li>
            <li>We do not sell, rent, or share your personal data with any third party for advertising or marketing.</li>
          </ul>

          <h3 style={S.h3}>Third-party services</h3>
          <ul style={S.ul}>
            <li><span style={S.bold}>Clerk</span> (authentication) — <a href="https://clerk.com/legal/privacy" target="_blank" rel="noopener noreferrer" style={S.a}>clerk.com/legal/privacy</a></li>
            <li><span style={S.bold}>Razorpay</span> (payments) — <a href="https://razorpay.com/privacy/" target="_blank" rel="noopener noreferrer" style={S.a}>razorpay.com/privacy</a></li>
          </ul>

          <h3 style={S.h3}>Data retention & deletion</h3>
          <p style={S.p}>Account data is retained as long as your account is active. To request deletion of your account and associated data, email <span style={S.bold}>rewritelabshq@gmail.com</span>. We will process the request within 7 business days.</p>

          <h3 style={S.h3}>Cookies</h3>
          <p style={S.p}>We use only essential session cookies set by Clerk for authentication. We do not use tracking or advertising cookies.</p>
        </div>

        {/* Terms & Conditions */}
        <div style={S.section}>
          <h2 style={S.h2}>Terms & Conditions</h2>
          <p style={S.p}>By accessing or using Unclause, you agree to be bound by these Terms. If you do not agree, do not use the service.</p>

          <h3 style={S.h3}>Eligibility</h3>
          <p style={S.p}>You must be at least 18 years old to use Unclause. By using the service, you confirm you meet this requirement.</p>

          <h3 style={S.h3}>Account responsibility</h3>
          <p style={S.p}>You are responsible for maintaining the security of your account credentials and for all activity under your account.</p>

          <h3 style={S.h3}>Subscriptions & billing</h3>
          <ul style={S.ul}>
            <li>Pro subscriptions are billed monthly (₹199) or yearly (₹1,499) via Razorpay and auto-renew until cancelled.</li>
            <li>You may cancel at any time; Pro access continues until the end of the current billing period.</li>
            <li>Prices are in Indian Rupees (INR) and are inclusive of applicable taxes.</li>
            <li><span style={S.bold}>Grandfathered pricing:</span> Your subscription price is locked in permanently. Future price increases only apply to new subscriptions — your rate will never change as long as your subscription stays active.</li>
          </ul>

          <h3 style={S.h3}>Acceptable use</h3>
          <p style={S.p}>You agree not to use Unclause for any unlawful purpose, to infringe upon intellectual property rights, to attempt to reverse-engineer the service, or to disrupt other users' access. Violations may result in immediate account suspension.</p>

          <h3 style={S.h3}>Disclaimer</h3>
          <p style={S.p}>Unclause provides AI-generated plain-English explanations of legal clauses for informational purposes only. This is <span style={S.bold}>not legal advice</span>. Always consult a qualified legal professional before making decisions based on contract language.</p>

          <h3 style={S.h3}>Limitation of liability</h3>
          <p style={S.p}>Rewrite Labs shall not be liable for any indirect, incidental, or consequential damages arising from your use of Unclause. Our total liability is limited to the amount you paid us in the 30 days prior to the claim.</p>

          <h3 style={S.h3}>Changes to terms</h3>
          <p style={S.p}>We may update these terms at any time by posting the revised version here. Continued use of the service after changes constitutes acceptance.</p>
        </div>

        {/* Refund Policy */}
        <div style={S.section}>
          <h2 style={S.h2}>Refund & Cancellation Policy</h2>

          <h3 style={S.h3}>7-day money-back guarantee</h3>
          <p style={S.p}>If you are not satisfied with your Pro subscription, you may request a <span style={S.bold}>full refund within 7 days</span> of your first payment. No questions asked.</p>

          <h3 style={S.h3}>How to request a refund</h3>
          <p style={S.p}>Email <a href="mailto:rewritelabshq@gmail.com" style={S.a}><span style={S.bold}>rewritelabshq@gmail.com</span></a> with the subject line "Refund Request" and include:</p>
          <ul style={S.ul}>
            <li>Your registered email address</li>
            <li>Date of payment</li>
            <li>Reason (optional, but helps us improve)</li>
          </ul>
          <p style={S.p}>Approved refunds are credited to the original payment method within <span style={S.bold}>5–7 working days</span> via Razorpay.</p>

          <h3 style={S.h3}>Cancellations</h3>
          <p style={S.p}>Cancelling your subscription stops future billing immediately. You retain access to Pro features until the end of your current paid period. Cancellation alone does not issue a refund for past charges — please follow the refund process above if needed.</p>

          <h3 style={S.h3}>Renewal charges</h3>
          <p style={S.p}>For subscriptions that auto-renewed, a refund may be requested within 7 days of the renewal charge. After 7 days, renewal charges are non-refundable.</p>
        </div>

        {/* Contact */}
        <div style={S.section}>
          <h2 style={S.h2}>Contact Us</h2>
          <p style={S.p}>For any questions, support requests, or refund claims:</p>
          <ul style={S.ul}>
            <li><span style={S.bold}>Email:</span> <a href="mailto:rewritelabshq@gmail.com" style={S.a}>rewritelabshq@gmail.com</a></li>
            <li><span style={S.bold}>Product:</span> Unclause by Rewrite Labs</li>
            <li><span style={S.bold}>Response time:</span> within 2 business days</li>
          </ul>
          <p style={{ ...S.p, marginTop: '1.5rem', fontSize: '0.78rem', opacity: 0.6 }}>
            Rewrite Labs is an independent indie studio based in India, building focused tools for productivity and everyday legal clarity.
          </p>
        </div>

      </div>
    </div>
  );
}
