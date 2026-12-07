import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingWidgets } from './components/FloatingWidgets';
import { HomePage } from './pages/HomePage';
import { PackagesPage } from './pages/PackagesPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';

const SEO_BY_ROUTE: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'BHATKANTI TOURS NAGPUR | Your Journey, Our Passion!',
    description:
      'Discover Pachmarhi, Himachal Pradesh, Kashmir, and Konkan with Bhatkanti Tours Nagpur. Customized holiday, family, couple, and group tour packages.',
  },
  '/packages': {
    title: 'Tour Packages | BHATKANTI TOURS NAGPUR',
    description:
      'Explore 16 curated tour packages across Pachmarhi, Himachal Pradesh, Kashmir, and Konkan. View sample itineraries and request a custom quote.',
  },
  '/contact': {
    title: 'Contact & Travel Enquiry | BHATKANTI TOURS NAGPUR',
    description:
      'Plan your dream holiday with Bhatkanti Tours Nagpur. Submit a tour enquiry or chat on WhatsApp +91 9021463880.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | BHATKANTI TOURS NAGPUR',
    description: 'Privacy policy for Bhatkanti Tours Nagpur website and enquiry services.',
  },
  '/terms': {
    title: 'Terms & Conditions | BHATKANTI TOURS NAGPUR',
    description: 'Booking and itinerary confirmation terms for Bhatkanti Tours Nagpur.',
  },
};

function RouteMetaAndScroll() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const seo = SEO_BY_ROUTE[pathname] || SEO_BY_ROUTE['/'];
    document.title = seo.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', seo.description);
    }

    if (hash) {
      const id = hash.replace('#', '');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [pathname, hash]);

  return null;
}

export function App() {
  return (
    <BrowserRouter>
      <RouteMetaAndScroll />
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/packages" element={<PackagesPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy-policy" element={<LegalPage mode="privacy" />} />
            <Route path="/terms" element={<LegalPage mode="terms" />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
        <FloatingWidgets />
      </div>
    </BrowserRouter>
  );
}

export default App;
