import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { SignedIn, SignedOut, RedirectToSignIn } from '@clerk/clerk-react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import AppPage from './pages/AppPage';
import HowToUse from './pages/HowToUse';
import About from './pages/About';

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
        </Routes>
      </div>
    </BrowserRouter>
  );
}
