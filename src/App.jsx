import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { SignedIn, SignedOut, RedirectToSignIn } from '@clerk/clerk-react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import AppPage from './pages/AppPage';
import HowToUse from './pages/HowToUse';
import About from './pages/About';
import Legal from './pages/Legal';

function ProtectedRoute({ children }) {
  return (
    <>
      <SignedIn>{children}</SignedIn>
      <SignedOut><RedirectToSignIn /></SignedOut>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen" style={{ background: 'var(--uc-bg)', color: 'var(--uc-text)' }}>
        <Navbar />
        <Routes>
          <Route path="/"           element={<Home />} />
          <Route path="/app"        element={<ProtectedRoute><AppPage /></ProtectedRoute>} />
          <Route path="/how-to-use" element={<HowToUse />} />
          <Route path="/about"      element={<About />} />
          <Route path="/legal"      element={<Legal />} />
        </Routes>

        {/* Footer */}
        <footer style={{
          borderTop: '1px solid var(--uc-border)',
          background: 'rgba(11,11,13,0.95)',
          padding: '1.5rem 1rem',
          textAlign: 'center',
        }}>
          <p style={{ fontSize: '0.75rem', color: 'var(--uc-muted)', lineHeight: 1.8 }}>
            © {new Date().getFullYear()} Rewrite Labs · Built by{' '}
            <a href="https://rewritelabs.vercel.app/" target="_blank" rel="noopener noreferrer"
              style={{ color: 'var(--uc-gold)', textDecoration: 'none' }}>M Adhitya</a>
            {' '}·{' '}
            <Link to="/legal" style={{ color: 'var(--uc-muted)', textDecoration: 'none' }}>
              Privacy · Terms · Refund Policy
            </Link>
            {' '}·{' '}
            <a href="mailto:rewritelabshq@gmail.com?subject=Unclause%20Support" style={{ color: 'var(--uc-muted)', textDecoration: 'none' }}>
              Contact
            </a>
          </p>
        </footer>

      </div>
    </BrowserRouter>
  );
}
