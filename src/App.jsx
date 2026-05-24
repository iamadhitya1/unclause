import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import AppPage from './pages/AppPage';
import HowToUse from './pages/HowToUse';
import About from './pages/About';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen" style={{ background: 'var(--uc-bg)', color: 'var(--uc-text)' }}>
        <Navbar />
        <Routes>
          <Route path="/"          element={<Home />} />
          <Route path="/app"       element={<AppPage />} />
          <Route path="/how-to-use" element={<HowToUse />} />
          <Route path="/about"     element={<About />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
