import { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { AuthModal } from './components/layout/AuthModal';
import { CookieConsent } from './components/privacy/CookieConsent';
import { HomePage } from './pages/HomePage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

export function App() {
  const [authMode, setAuthMode] = useState<'login' | 'signup' | null>(null);
  const [currentUser, setCurrentUser] = useState<{ username: string } | null>(null);
  const [cookieModalOpen, setCookieModalOpen] = useState(false);

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-[#07050f] bg-cyber-grid text-slate-100">
        <Header
          onOpenAuth={(mode) => setAuthMode(mode)}
          currentUser={currentUser}
          onLogout={() => setCurrentUser(null)}
        />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>

        <Footer onOpenCookieSettings={() => setCookieModalOpen(true)} />

        <AuthModal
          mode={authMode}
          onClose={() => setAuthMode(null)}
          onSwitchMode={(mode) => setAuthMode(mode)}
          onSuccess={(username) => {
            setCurrentUser({ username });
            setAuthMode(null);
          }}
        />

        <CookieConsent
          forceOpenModal={cookieModalOpen}
          onCloseModal={() => setCookieModalOpen(false)}
        />
      </div>
    </BrowserRouter>
  );
}

export default App;
