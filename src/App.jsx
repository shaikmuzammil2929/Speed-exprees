import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import EnquiryModal from './components/EnquiryModal';
import FloatingActions from './components/FloatingActions';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import CategoryPage from './pages/CategoryPage';
import CountriesPage from './pages/CountriesPage';
import CountryPage from './pages/CountryPage';
import ContactPage from './pages/ContactPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const [enquiryState, setEnquiryState] = useState({
    isOpen: false,
    category: '',
    country: '',
  });

  useEffect(() => {
    const alreadyShown = sessionStorage.getItem('smallExpressWelcomePopup');
    if (alreadyShown) return;
    const timer = setTimeout(() => {
      sessionStorage.setItem('smallExpressWelcomePopup', '1');
      setEnquiryState((prev) => ({ ...prev, isOpen: true }));
    }, 3500);
    return () => clearTimeout(timer);
  }, []);

  function openEnquiry(opts = {}) {
    setEnquiryState({
      isOpen: true,
      category: opts.category || '',
      country: opts.country || '',
    });
  }

  function closeEnquiry() {
    setEnquiryState((prev) => ({ ...prev, isOpen: false }));
  }

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Header onOpenEnquiry={openEnquiry} />

      <Routes>
        <Route path="/" element={<HomePage onOpenEnquiry={openEnquiry} />} />
        <Route path="/about" element={<AboutPage onOpenEnquiry={openEnquiry} />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/category/:slug" element={<CategoryPage onOpenEnquiry={openEnquiry} />} />
        <Route path="/services/:slug" element={<CategoryPage onOpenEnquiry={openEnquiry} />} />
        <Route path="/countries" element={<CountriesPage />} />
        <Route path="/countries/:slug" element={<CountryPage onOpenEnquiry={openEnquiry} />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<HomePage onOpenEnquiry={openEnquiry} />} />
      </Routes>

      <Footer />
      <FloatingActions />
      <EnquiryModal
        isOpen={enquiryState.isOpen}
        onClose={closeEnquiry}
        initialCategory={enquiryState.category}
        initialCountry={enquiryState.country}
      />
    </BrowserRouter>
  );
}
